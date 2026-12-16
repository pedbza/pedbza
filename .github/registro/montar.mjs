// Confere o texto escrito pelo agente e coloca a semana no README.
// Se qualquer regra falhar, não altera nada e sai com erro (o GitHub avisa por e-mail).
// Nunca imprime o texto reprovado: os logs deste repositório são públicos.
//
// Uso: node montar.mjs <atividade.json> <semana.md> <README.md>
// Variável opcional: TERMOS_PROIBIDOS (secret, termos separados por vírgula ou linha)

import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';

const [arqAtividade, arqSemana, arqReadme] = process.argv.slice(2);
const SEMANAS_VISIVEIS = 2;
const CABECALHO = '## 📅 Registro de atividades';
const TAGS = new Set([
  'Node.js', 'Express', 'PostgreSQL', 'OpenAPI', 'JavaScript', 'TypeScript', 'HTML', 'CSS',
  'Chart.js', 'Python', 'Selenium', 'Puppeteer', 'SQL', 'Dart', 'Flutter', 'PowerShell',
  'API REST', 'Testes automatizados', 'Redis', 'Docker', 'GitHub Actions', 'C#',
]);

function saida(chave, valor) {
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${chave}=${valor}\n`);
}

function falhar(regra) {
  console.error(`Texto reprovado na conferência: ${regra}. Nada foi publicado.`);
  saida('mudou', 'false');
  process.exit(1);
}

function semAcento(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

const dataBR = (iso) => new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric',
}).format(new Date(iso));

const atividade = JSON.parse(readFileSync(arqAtividade, 'utf8'));
const semana = readFileSync(arqSemana, 'utf8').replace(/\r\n/g, '\n').trim();
const readme = readFileSync(arqReadme, 'utf8').replace(/\r\n/g, '\n');

if (!semana || semana === 'VAZIO') {
  console.log('Nada para registrar nesta semana.');
  saida('mudou', 'false');
  process.exit(0);
}

// 1. Formato: blocos de título, descrição e tags.
const itens = semana.split(/\n\s*\n/);
if (itens.length < 1 || itens.length > 8) falhar('quantidade de itens');
for (const item of itens) {
  const linhas = item.split('\n');
  if (linhas.length !== 3) falhar('item fora do formato de três linhas');
  const [titulo, descricao, tags] = linhas;
  if (!/^\*\*[^*`]{3,80}\*\* {2}$/.test(titulo)) falhar('título fora do formato');
  if (!/^[^*`#<>[\]]{20,400} {2}$/.test(descricao)) falhar('descrição fora do formato');
  if (!/^(`[^`]+`)( `[^`]+`)*$/.test(tags)) falhar('linha de tags fora do formato');
  for (const t of tags.match(/`([^`]+)`/g).map((x) => x.slice(1, -1))) {
    if (!TAGS.has(t)) falhar('tag fora da lista permitida');
  }
}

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
for (const [nome, re] of REGRAS) if (re.test(texto)) falhar(nome);

const proibidos = (process.env.TERMOS_PROIBIDOS || '')
  .split(/[,\n]/).map((t) => semAcento(t.trim())).filter(Boolean);
const normal = semAcento(semana);
for (const termo of proibidos) {
  const re = new RegExp(`(^|[^a-z0-9])${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`);
  if (re.test(normal)) falhar('termo da lista de proibidos');
}

// 3. Monta a semana e coloca no README.
const inicio = dataBR(atividade.periodo.desde);
const fim = dataBR(atividade.periodo.ate);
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
  semana,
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
console.log(`Semana registrada com ${itens.length} item(ns).`);
saida('mudou', 'true');
saida('titulo', `Registro de atividades: ${inicio} a ${fim}`);
