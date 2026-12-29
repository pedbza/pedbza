// Confere o texto escrito pelo agente e coloca a semana no README.
// Se qualquer regra falhar, não altera nada e sai com erro. O motivo vai para o
// arquivo reprovacao.txt, ao lado do texto, para o agente corrigir na tentativa
// seguinte. No log vai só o nome da regra, nunca o texto reprovado: os logs
// deste repositório são públicos.
//
// Uso: node montar.mjs <atividade.json> <semana.md> <README.md> [estado.json]
// Variável opcional: TERMOS_PROIBIDOS (secret, termos separados por vírgula ou linha)
// Saídas do passo: mudou=true quando há algo para publicar, e titulo (do commit)

import { readFileSync, writeFileSync, appendFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [arqAtividade, arqSemana, arqReadme, arqEstadoInformado] = process.argv.slice(2);
const arqEstado = arqEstadoInformado || fileURLToPath(new URL('./estado.json', import.meta.url));
const arqMotivo = join(dirname(arqSemana), 'reprovacao.txt');

const SEMANAS_VISIVEIS = 2;
const CABECALHO = '## Registro de atividades';
const MAX_ITENS = 8;
const TITULO_MIN = 3;
const TITULO_MAX = 80;
const DESCRICAO_MIN = 20;
const DESCRICAO_MAX = 400;
const TAGS = new Set([
  'Node.js', 'Express', 'PostgreSQL', 'OpenAPI', 'JavaScript', 'TypeScript', 'HTML', 'CSS',
  'Chart.js', 'Python', 'Selenium', 'Puppeteer', 'SQL', 'Dart', 'Flutter', 'PowerShell',
  'API REST', 'Testes automatizados', 'Redis', 'Docker', 'GitHub Actions', 'C#',
]);

function saida(chave, valor) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${chave}=${valor}\n`);
}

// `regra` aparece no log público: só nome da regra, número do item e tamanhos.
// `detalhe` pode citar o trecho reprovado e fica só no arquivo lido pelo agente.
function falhar(regra, detalhe = '') {
  console.error(`Texto reprovado na conferência: ${regra}. Nada foi publicado.`);
  writeFileSync(arqMotivo, `Motivo da reprovação: ${regra}.\n${detalhe ? `${detalhe}\n` : ''}`);
  process.exit(1);
}

function semAcento(t) {
  return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

const dataBR = (iso) => new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric',
}).format(new Date(iso));

// Guarda até onde o registro já foi feito, para a próxima rodada continuar daqui.
function gravarEstado(ate) {
  writeFileSync(arqEstado, `${JSON.stringify({ registradoAte: ate }, null, 2)}\n`);
}

const atividade = JSON.parse(readFileSync(arqAtividade, 'utf8'));
const readme = readFileSync(arqReadme, 'utf8').replace(/\r\n/g, '\n');
rmSync(arqMotivo, { force: true });

// Espaço no fim das linhas e linhas em branco a mais são detalhe de escrita:
// a conferência ignora e a montagem recoloca no padrão.
const semana = readFileSync(arqSemana, 'utf8')
  .replace(/\r\n/g, '\n')
  .split('\n').map((l) => l.replace(/\s+$/, '')).join('\n')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

const inicio = dataBR(atividade.periodo.desde);
const fim = dataBR(atividade.periodo.ate);

if (!semana || semana === 'VAZIO') {
  console.log('Nada para registrar neste período.');
  gravarEstado(atividade.periodo.ate);
  saida('mudou', 'true');
  saida('titulo', `Registro semanal: nada a publicar de ${inicio} a ${fim}`);
  process.exit(0);
}

// 1. Formato: blocos de título, descrição e tags.
const blocos = semana.split(/\n\n/);
if (blocos.length < 1 || blocos.length > MAX_ITENS) {
  falhar(`${blocos.length} itens (o limite é ${MAX_ITENS})`);
}
const itens = blocos.map((bloco, i) => {
  const n = `item ${i + 1}`;
  const linhas = bloco.split('\n');
  if (linhas.length !== 3) {
    falhar(`${n}: ${linhas.length} linha(s), o formato é título, descrição e tags, uma linha cada`);
  }
  const [titulo, descricao, tags] = linhas;
  const m = titulo.match(/^\*\*([^*`]+)\*\*$/);
  if (!m) falhar(`${n}: título fora do formato`, 'O título é uma linha só, entre ** e **, sem crase.');
  if (m[1].length < TITULO_MIN || m[1].length > TITULO_MAX) {
    falhar(`${n}: título com ${m[1].length} caracteres (o limite é ${TITULO_MAX})`);
  }
  if (descricao.length < DESCRICAO_MIN || descricao.length > DESCRICAO_MAX) {
    falhar(
      `${n}: descrição com ${descricao.length} caracteres (o limite é ${DESCRICAO_MAX})`,
      'Reescreva a descrição mais curta, mantendo o que a entrega faz e o principal ganho.',
    );
  }
  const simbolo = descricao.match(/[*`#<>[\]]/);
  if (simbolo) {
    falhar(`${n}: descrição com símbolo de formatação`, `Símbolo encontrado: ${simbolo[0]} (a descrição é texto corrido).`);
  }
  if (!/^(`[^`]+`)( `[^`]+`)*$/.test(tags)) {
    falhar(`${n}: linha de tags fora do formato`, 'As tags vão entre crases, separadas por um espaço.');
  }
  for (const t of tags.match(/`([^`]+)`/g).map((x) => x.slice(1, -1))) {
    if (!TAGS.has(t)) falhar(`${n}: tag fora da lista permitida`, `Tag encontrada: ${t}`);
  }
  return `${titulo}  \n${descricao}  \n${tags}`;
});

// 2. Dados que não podem ir para um perfil público.
const texto = semana.replace(/`[^`]+`/g, ' ').replace(/\b(Node|Chart)\.js\b/g, ' ');
const REGRAS = [
  ['menção a ferramenta de IA', /claude|anthropic|copilot|chatgpt|openai|\bgpt\b|gemini/i],
  ['endereço web', /https?:\/\/|www\.|\b[\w-]+\.(com|br|net|org|io|dev|app|gov)\b/i],
  ['e-mail', /[\w.+-]+@[\w-]+\.[\w.]+/],
  ['IP ou porta', /\b\d{1,3}(\.\d{1,3}){3}\b|[a-z]:\d{2,5}\b/i],
  ['sequência longa de números', /\d[\d.\-/]{4,}\d/],
  ['valor em reais', /R\$/],
  ['percentual', /\d\s*%/],
  ['número de PR ou issue', /#\d+/],
  ['nome de arquivo', /\b[\w-]+\.(js|mjs|cjs|ts|py|html|css|sql|json|env|dart|ps1|md|yml|yaml)\b/i],
  ['caminho de pasta', /[\w-]+[/\\][\w-]+[/\\][\w-]+/],
  ['identificador de código', /\b[a-z]+[A-Z][A-Za-z0-9]*\b|\b[a-z0-9]+_[a-z0-9_]+\b/],
  ['texto parecido com chave ou token', /\b[A-Za-z0-9_-]{24,}\b/],
];
for (const [nome, re] of REGRAS) {
  const achado = texto.match(re);
  if (achado) falhar(nome, `Trecho que não pode aparecer: "${achado[0]}". Reescreva sem ele.`);
}

const proibidos = (process.env.TERMOS_PROIBIDOS || '')
  .split(/[,\n]/).map((t) => semAcento(t.trim())).filter(Boolean);
const normal = semAcento(semana);
for (const termo of proibidos) {
  const re = new RegExp(`(^|[^a-z0-9])${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`);
  if (re.test(normal)) {
    falhar('termo da lista de proibidos', `Termo que não pode aparecer: "${termo}". Troque por uma palavra genérica.`);
  }
}

// 3. Monta a semana e coloca no README.
const titulo = `### ${inicio} a ${fim}`;
if (readme.includes(`${titulo}\n`)) {
  console.log('Esta semana já está no README.');
  saida('mudou', 'false');
  process.exit(0);
}

const blocoNovo = [
  titulo,
  '',
  ...(atividade.linguagens.length ? [`Linguagens da semana: ${atividade.linguagens.join(' · ')}`, ''] : []),
  itens.join('\n\n'),
].join('\n');

const posCab = readme.indexOf(CABECALHO);
const posDetalhes = readme.indexOf('<details>', posCab);
const posSumario = readme.indexOf('</summary>', posDetalhes);
if (posCab < 0 || posDetalhes < 0 || posSumario < 0) falhar('README sem a seção de registro esperada');

const antes = readme.slice(0, posCab + CABECALHO.length);
const visiveis = readme.slice(posCab + CABECALHO.length, posDetalhes).trim();
const fimSumario = posSumario + '</summary>'.length;
const abertura = readme.slice(posDetalhes, fimSumario);
const resto = readme.slice(fimSumario).replace(/^\s*\n/, '');

const semanas = [blocoNovo, ...visiveis.split(/\n(?=### )/).map((s) => s.trim()).filter(Boolean)];
const ficam = semanas.slice(0, SEMANAS_VISIVEIS);
const descem = semanas.slice(SEMANAS_VISIVEIS);

const novo = [
  antes,
  '',
  ficam.join('\n\n'),
  '',
  abertura,
  '',
  ...(descem.length ? [descem.join('\n\n'), ''] : []),
  resto,
].join('\n');

// O topo do perfil (cabeçalho, tecnologias, projetos) não pode mudar.
if (novo.slice(0, posCab) !== readme.slice(0, posCab)) falhar('o topo do README mudaria');

writeFileSync(arqReadme, novo);
gravarEstado(atividade.periodo.ate);
console.log(`Semana registrada com ${itens.length} item(ns).`);
saida('mudou', 'true');
saida('titulo', `Registro de atividades: ${inicio} a ${fim}`);
