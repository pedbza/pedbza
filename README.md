<img src="img/topo.svg" width="100%" alt="Pedro Martins, desenvolvedor full stack em Brasília, Distrito Federal. Mais de 850 commits e mais de 450 arquivos de teste.">

Meu código fica em repositórios privados da empresa. Por isso, registro aqui o que entrego a cada semana, sem expor dados nem regras internas.

## 🛠️ Tecnologias

<img src="img/tecnologias.svg" width="100%" alt="Front-end e app: JavaScript, HTML5, CSS3, Flutter. Back-end e dados: Node.js, Express, PostgreSQL, Redis. Automação (RPA): Python, Selenium, Puppeteer. Infra e qualidade: testes automatizados, Docker, Git, GitHub.">

## 📌 Projetos em destaque

### Sistema de gestão para crédito consignado
Plataforma web usada pela equipe no dia a dia: consulta de clientes, preenchimento e acompanhamento de propostas, dashboards e controle de acesso por setor. Banco versionado por migrations e testes de API e de navegador.  
`Node.js` `Express` `PostgreSQL` `Redis` `JavaScript` `Testes automatizados`

### Agente de automação para portais de parceiros
Programa instalado nas máquinas da equipe que preenche propostas em portais sem API. Recebe tarefas do sistema, devolve o resultado e é distribuído como executável com controle de versão.  
`Python` `Selenium`

### App mobile
Aplicativo para a operação no celular, com login por token, acesso rápido por biometria e API própria no back-end.  
`Flutter` `Dart` `API REST`

### Integrações com parceiros via API
Simulação, envio e acompanhamento de propostas em vários parceiros, com filas em segundo plano, novas tentativas e bloqueio de envio em dobro.  
`Node.js` `Express` `Redis` `API REST`

### Infraestrutura e deploy
Publicação com um comando, serviços que voltam sozinhos após queda, acesso externo por túnel seguro e verificação automática a cada envio de código.  
`PowerShell` `Docker` `GitHub Actions`

---

## 📅 Registro de atividades

### 04/12/2026 a 11/12/2026

Linguagens da semana: JavaScript · HTML · CSS · C# · PowerShell · Python

**Política de crédito aplicada em todo o fluxo**  
Regras de crédito cadastradas em tela própria passaram a valer na consulta, no preenchimento e na liberação da proposta, com bloqueio ou aviso conforme o caso.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `CSS` `Testes automatizados`

**Deploy que chega à tela sem limpar cache**  
Arquivos estáticos servidos em um caminho versionado a cada publicação, para que a equipe receba a versão nova sem recarregamento forçado. O script de deploy também ficou mais seguro ao reiniciar os serviços.  
`Node.js` `JavaScript` `PowerShell`

**Ajustes na consulta e no preenchimento de contratos**  
Contratos sem interesse podem ser retirados direto na consulta, o número do contrato ficou editável e uma escolha pode ser aplicada a todos os contratos de uma vez.  
`JavaScript` `HTML` `CSS` `Testes automatizados`

**Integração com parceiro mais resistente a falhas**  
Reenvio da proposta sem repetir a simulação, leitura do resultado com novas tentativas e erro do parceiro visível na tela.  
`Node.js` `Express` `JavaScript`

**Reorganização de um portal interno**  
Front-end separado em pastas por tipo de arquivo e serviço de back-end ajustado, deixando o projeto mais simples de manter.  
`C#` `HTML` `CSS` `JavaScript`

### 27/11/2026 a 04/12/2026

Linguagens da semana: JavaScript · SQL · PowerShell · CSS · HTML

**Acesso integrado entre dois sistemas internos**  
A equipe entra no segundo sistema a partir do principal, com link de acesso gerado no servidor, vínculo entre os usuários dos dois lados e retorno para a tela de origem.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `Testes automatizados`

**Configuração por ambiente e modos de execução**  
Banco, fila, porta e discos de mídia passaram a ser lidos do ambiente, com um modo só de telas e outro completo com os processos em segundo plano. Um script confere o ambiente antes de subir.  
`Node.js` `Redis` `PowerShell`

**Unificação de dois projetos em um repositório**  
Os dois sistemas passaram a viver no mesmo repositório, com dependências travadas por versão, migrations novas e documentação da operação e da troca.  
`Node.js` `PostgreSQL` `SQL` `GitHub Actions`

<details>
<summary>Ver semanas anteriores</summary>

</details>
