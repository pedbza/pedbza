// Coleta os commits da semana em todos os repositórios que a conta enxerga.
// Grava tudo em um arquivo fora do repositório e não imprime nada do conteúdo:
// os logs do Actions deste repositório são públicos.
//
// Uso: node coletar.mjs <saida.json>
// Variáveis: ATIVIDADE_TOKEN (obrigatória), DESDE e ATE (ISO, opcionais), REPO_PERFIL (dono/nome),
// AUTOR (login, opcional: por padrão é o dono do token)
// Saída do passo: pendente=true|false (false quando ainda não fechou uma semana nova)

import { execSync } from 'node:child_process';
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ESTADO = fileURLToPath(new URL('./estado.json', import.meta.url));
const TOKEN = process.env.ATIVIDADE_TOKEN;
const SAIDA = process.argv[2];
const REPO_PERFIL = (process.env.REPO_PERFIL || '').toLowerCase();
const MAX_COMMITS = Number(process.env.MAX_COMMITS) || 400;
const MAX_BRANCHES = 60;

if (!TOKEN) { console.error('Falta o secret ATIVIDADE_TOKEN.'); process.exit(1); }
if (!SAIDA) { console.error('Informe o arquivo de saída.'); process.exit(1); }

async function gh(caminho) {
  const url = caminho.startsWith('http') ? caminho : `https://api.github.com${caminho}`;
  const r = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'registro-semanal',
    },
  });
  if (r.status === 409) return { dados: [], proxima: null }; // repositório vazio
  if (!r.ok) throw new Error(`GitHub respondeu ${r.status}`);
  const link = r.headers.get('link') || '';
  const proxima = (link.match(/<([^>]+)>;\s*rel="next"/) || [])[1] || null;
  return { dados: await r.json(), proxima };
}

async function todasPaginas(caminho, limite = 1000) {
  const itens = [];
  let url = caminho;
  while (url && itens.length < limite) {
    const { dados, proxima } = await gh(url);
    itens.push(...dados);
    url = proxima;
  }
  return itens;
}

function saida(chave, valor) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${chave}=${valor}\n`);
}

// Início do período: onde o último registro parou. O estado.json guarda a hora
// exata (inclusive de semana sem nada para publicar); o README guarda só o dia,
// lido como 18h de Brasília. Vale o estado, a não ser que o README tenha uma
// semana mais nova escrita à mão. Sem nenhum dos dois: último commit de
// registro; senão, 7 dias atrás.
function inicioDoPeriodo() {
  if (process.env.DESDE) return new Date(process.env.DESDE);
  let diaReadme = null;
  try {
    const readme = readFileSync('README.md', 'utf8');
    const m = readme.match(/^### \d{2}\/\d{2}\/\d{4} a (\d{2})\/(\d{2})\/(\d{4})\s*$/m);
    if (m) diaReadme = `${m[3]}-${m[2]}-${m[1]}`;
  } catch { /* sem README */ }
  try {
    const estado = new Date(JSON.parse(readFileSync(ESTADO, 'utf8')).registradoAte);
    const valido = !Number.isNaN(estado.getTime());
    if (valido && (!diaReadme || estado >= new Date(`${diaReadme}T00:00:00-03:00`))) return estado;
  } catch { /* sem estado */ }
  if (diaReadme) return new Date(`${diaReadme}T18:00:00-03:00`);
  try {
    const iso = execSync(
      'git log -1 --format=%cI --grep="^Registro de atividades:" -- README.md',
      { encoding: 'utf8' },
    ).trim();
    if (iso) return new Date(iso);
  } catch { /* sem histórico local */ }
  return new Date(Date.now() - 7 * 24 * 3600 * 1000);
}

// Fim do período: a primeira sexta às 18h de Brasília (21h UTC) depois do início.
// Assim a semana é sempre de sexta a sexta, mesmo quando o registro roda atrasado
// (no sábado, no domingo ou dias depois). Rodada manual com DESDE vai até agora.
function fimDoPeriodo(inicio) {
  if (process.env.ATE) return new Date(process.env.ATE);
  if (process.env.DESDE) return new Date();
  const fim = new Date(Date.UTC(inicio.getUTCFullYear(), inicio.getUTCMonth(), inicio.getUTCDate(), 21));
  while (fim.getUTCDay() !== 5 || fim <= inicio) fim.setUTCDate(fim.getUTCDate() + 1);
  return fim;
}

const LINGUAGENS = {
  js: 'JavaScript', mjs: 'JavaScript', cjs: 'JavaScript', jsx: 'JavaScript',
  ts: 'TypeScript', tsx: 'TypeScript',
  py: 'Python', html: 'HTML', css: 'CSS', scss: 'CSS',
  sql: 'SQL', dart: 'Dart', ps1: 'PowerShell', sh: 'Shell',
};

function linguagem(arquivo) {
  const ext = (arquivo.split('.').pop() || '').toLowerCase();
  return LINGUAGENS[ext] || null;
}

// Mensagem que não diz o que foi feito ("Atualização", "ajustes", "wip"...).
// Para esses commits o agente recebe um trecho do diff para entender a entrega.
function mensagemGenerica(mensagem) {
  const titulo = semAcento(mensagem.split('\n')[0]).replace(/[^a-z0-9 ]/g, ' ').trim();
  const resto = mensagem.split('\n').slice(1).join(' ').trim();
  if (resto.length > 40) return false;
  return titulo.length < 25 ||
    /^(atualizacao|atualizacoes|update|updates|ajuste|ajustes|correcao|correcoes|fix|wip|teste|testes|alteracao|alteracoes|melhoria|melhorias)\b/.test(titulo);
}

function semAcento(t) {
  return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// Trecho do diff de um arquivo, com limite de tamanho. Fica de fora o que não
// ajuda a entender a entrega (lock, dados de teste, imagens, minificados).
const MAX_TRECHO_ARQUIVO = 2500;
const MAX_TRECHO_TOTAL = Number(process.env.MAX_TRECHO_TOTAL) || 200000;
let trechoUsado = 0;
function trechoDaMudanca(f) {
  if (!f.patch) return {};
  if (/(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml)$|\/fixtures\/|\.min\.|\.(json|svg|map|lock)$/i.test(f.filename)) return {};
  if (trechoUsado >= MAX_TRECHO_TOTAL) return {};
  const trecho = f.patch.length > MAX_TRECHO_ARQUIVO
    ? `${f.patch.slice(0, MAX_TRECHO_ARQUIVO)}\n[... cortado]`
    : f.patch;
  trechoUsado += trecho.length;
  return { trecho };
}

const desde = inicioDoPeriodo();
const ate = fimDoPeriodo(desde);

// Semana ainda aberta: não há o que registrar. As rodadas diárias de
// recuperação caem aqui quando a sexta já foi publicada.
if (ate > new Date()) {
  writeFileSync(SAIDA, JSON.stringify({
    pendente: false,
    periodo: { desde: desde.toISOString(), ate: ate.toISOString() },
    linguagens: [],
    commits: [],
  }, null, 2));
  console.log(`Nenhuma semana fechada para registrar. A atual fecha em ${ate.toISOString()}.`);
  saida('pendente', 'false');
  process.exit(0);
}

const login = process.env.AUTOR || (await gh('/user')).dados.login;

const repos = (await todasPaginas('/user/repos?affiliation=owner,collaborator,organization_member&per_page=100'))
  .filter((r) => r.full_name.toLowerCase() !== REPO_PERFIL)
  .filter((r) => new Date(r.pushed_at) >= desde);

const vistos = new Set();
const commits = [];
const linhasPorLinguagem = {};

for (const repo of repos) {
  if (commits.length >= MAX_COMMITS) break;
  const branches = (await todasPaginas(`/repos/${repo.full_name}/branches?per_page=100`, MAX_BRANCHES))
    .slice(0, MAX_BRANCHES);
  for (const b of branches) {
    const lista = await todasPaginas(
      `/repos/${repo.full_name}/commits?sha=${encodeURIComponent(b.name)}&author=${login}` +
      `&since=${desde.toISOString()}&until=${ate.toISOString()}&per_page=100`,
      MAX_COMMITS,
    );
    for (const c of lista) {
      if (vistos.has(c.sha) || commits.length >= MAX_COMMITS) continue;
      vistos.add(c.sha);
      if ((c.parents || []).length > 1) continue; // merge não é entrega
      if (/^Merge (branch|remote-tracking|pull request)/.test(c.commit.message)) continue;
      const { dados: det } = await gh(`/repos/${repo.full_name}/commits/${c.sha}`);
      const generica = mensagemGenerica(c.commit.message);
      const arquivos = (det.files || []).map((f) => ({
        arquivo: f.filename, situacao: f.status, mais: f.additions, menos: f.deletions,
        ...(generica ? trechoDaMudanca(f) : {}),
      }));
      for (const f of arquivos) {
        const l = linguagem(f.arquivo);
        if (l) linhasPorLinguagem[l] = (linhasPorLinguagem[l] || 0) + f.mais + f.menos;
      }
      commits.push({
        repositorio: repo.name,
        data: c.commit.author.date,
        mensagem: c.commit.message,
        arquivos,
      });
    }
  }
}

commits.sort((a, b) => a.data.localeCompare(b.data));
const linguagens = Object.entries(linhasPorLinguagem)
  .sort((a, b) => b[1] - a[1])
  .map(([nome]) => nome);

writeFileSync(SAIDA, JSON.stringify({
  pendente: true,
  periodo: { desde: desde.toISOString(), ate: ate.toISOString() },
  linguagens,
  commits,
}, null, 2));
saida('pendente', 'true');

// Só contagens no log, nunca nomes nem mensagens.
console.log(`Commits encontrados: ${commits.length} em ${new Set(commits.map((c) => c.repositorio)).size} repositório(s).`);
