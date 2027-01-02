<img src="img/cabecalho-editor.svg" width="100%" alt="Pedro Martins, desenvolvedor full stack em Brasília, DF. Frentes: web, mobile, integrações, automação e infraestrutura. Mais de 850 commits, mais de 450 arquivos de teste e mais de 30 registros semanais.">

Trabalho em repositórios privados, então este perfil funciona como um diário técnico: toda sexta entra aqui o que foi entregue na semana, descrito sem expor dados nem regras internas da empresa.

## Stack

<img src="img/stack-imports.svg" width="100%" alt="Stack. Interface: JavaScript, HTML5, CSS3, Flutter e Dart. Servidor: Node.js e Express. Dados: PostgreSQL e Redis. Automação: Python, Selenium e Puppeteer. Entrega: testes automatizados, Docker, Git e GitHub Actions.">

## Frentes de trabalho

| Frente | O que entrega |
|:--|:--|
| **Sistema de gestão de crédito** | Plataforma web usada pela equipe no dia a dia: consulta de clientes, preenchimento e acompanhamento de propostas, dashboards e controle de acesso por setor. Banco versionado por migrations, com testes de API e de navegador.<br>`Node.js` `Express` `PostgreSQL` `Redis` `JavaScript` |
| **Integrações com parceiros** | Simulação, envio e acompanhamento de propostas por API em vários parceiros, com filas em segundo plano, novas tentativas e bloqueio de envio em dobro.<br>`Node.js` `Express` `Redis` `API REST` |
| **Automação de portais** | Agente instalado nas máquinas da equipe que preenche propostas em portais sem API. Recebe tarefas do sistema, devolve o resultado e é distribuído como executável versionado.<br>`Python` `Selenium` `Puppeteer` |
| **App mobile** | Aplicativo para a operação no celular, com login por token, acesso rápido por biometria, chat em tempo real e API própria no back-end.<br>`Flutter` `Dart` `API REST` |
| **Infraestrutura e deploy** | Publicação com um comando, serviços que voltam sozinhos após queda, acesso externo por túnel seguro e verificação automática a cada envio de código.<br>`PowerShell` `Docker` `GitHub Actions` |

## Registro de atividades

### 25/12/2026 a 01/01/2027

Linguagens da semana: JavaScript · PowerShell · CSS · HTML

**Notificações push direto no aparelho, sem intermediário**  
O app passou a enviar notificações direto pelo serviço oficial do sistema do aparelho, sem serviço intermediário, com registro do aparelho no login, remoção no logout e credenciais lidas do cofre. Migração do banco e testes cobrem o envio por canal.  
`Node.js` `Express` `PostgreSQL` `Testes automatizados`

**Assistente virtual e painel do atendente no app**  
O app ganhou assistente virtual configurável pelo administrador, painel com indicadores para o atendente e pontuação de interesse de cada cliente na lista. O atendente pode iniciar a conversa, e o cliente abre o chat sem precisar de simulação.  
`Node.js` `Express` `PostgreSQL` `API REST` `Testes automatizados`

**APIs de consulta com contratos e links de assinatura**  
As APIs para parceiros passaram a devolver todos os contratos recentes do cliente visíveis a quem consulta, do mais novo ao mais antigo, com os links de formalização de cada um. A API de contratos também traz o link de assinatura mais recente, documentado na referência de API.  
`Node.js` `Express` `API REST` `JavaScript` `Testes automatizados`

**Backup do banco com rotação segura**  
Script que salva uma cópia de cada banco por execução, confere o arquivo antes de dar o nome final, só apaga os antigos depois do novo pronto e recusa começar sem espaço em disco. Testes protegem a escolha do que apagar, e a restauração ficou documentada.  
`Node.js` `PostgreSQL` `Testes automatizados`

**Digitação e revisão de regras com menos erros**  
O código do banco de origem ficou editável na portabilidade e o envio é barrado quando está vazio, e um aviso indevido saiu da busca de cliente. O histórico de mudanças das regras passou a mostrar só as linhas que entraram e saíram.  
`JavaScript` `CSS` `Puppeteer` `Testes automatizados`

**Correções no ponto e na conexão de mensagens**  
O abono de horas passou a cobrir só o que faltou no dia, sem apagar a hora extra, com sugestão de tempo calculada no servidor. O QR Code para conectar o número de mensagens voltou a funcionar, lido da própria página com tempo limite e uma leitura por vez.  
`Node.js` `JavaScript` `HTML` `Puppeteer` `Testes automatizados`

### 18/12/2026 a 25/12/2026

Linguagens da semana: JavaScript · CSS · HTML

**Margem de aumento com digitação em lote**  
Nova tela que traz os clientes da esteira sem repetir nenhum, consulta a margem de aumento reaproveitando consultas recentes e digita contratos em lote com as mesmas travas da digitação normal. Inclui filtros, reenvio com aviso registrado, motivo de cada recusa e relatório em planilha.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `CSS` `Testes automatizados`

**API de digitação de contratos na esteira**  
Sistemas externos podem lançar contratos na esteira pela mesma regra de gravação das telas, com autor e parceiro tirados da autenticação e cada contrato marcado como vindo da API ou da tela. Documentada na referência de API e coberta por testes.  
`Node.js` `Express` `PostgreSQL` `API REST` `JavaScript` `Testes automatizados`

**Decisões do operador preservadas na esteira**  
A atualização automática de status deixou de desfazer contratos pendenciados pelo operacional, com trava na própria gravação para quem pendencia durante a execução. Reprovar passou a valer para todos os usuários, e o modal sempre abre nessa opção para evitar confirmar a ação errada.  
`Node.js` `PostgreSQL` `JavaScript` `Testes automatizados`

**Lote com relatório e links de assinatura**  
O envio em lote ao parceiro não para mais em uma janela por contrato: mostra o motivo real de cada erro, o link de quem passou e gera planilha no fim. No painel de contratos, um botão reúne todas as opções de assinatura, com abrir e copiar.  
`JavaScript` `CSS` `Puppeteer` `Testes automatizados`

**Painel único de tarefas em segundo plano**  
Lotes, disparos, consultas, exportações e atualizações aparecem numa lista só, com abas por origem, contadores de finalizados e falhas, busca e atualização automática.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `CSS`

**Segredos no cofre e documentos pessoais sem cache**  
Mais credenciais de parceiros e chaves de webhooks passaram a vir do cofre, lidas na hora para valer mesmo quando carregadas depois da inicialização. Documentos de RH deixaram de ficar em cache no navegador e abrem em nova aba sem serem barrados pelo bloqueador de pop-up.  
`Node.js` `Express` `JavaScript` `Testes automatizados`

<details>
<summary>Ver semanas anteriores</summary>

### 11/12/2026 a 18/12/2026

Linguagens da semana: JavaScript · CSS · HTML · SQL

**API para integração com outro sistema interno**  
Nova API com autenticação própria que entrega resultados de consulta, contratos e telefones em formatos de resposta padronizados, documentada na referência de API e coberta por testes com dados simulados.  
`Node.js` `Express` `API REST` `OpenAPI` `JavaScript` `Testes automatizados`

**Regras de elegibilidade em todo o fluxo da proposta**  
Consulta e preenchimento passaram a barrar contratos fora dos critérios do parceiro com uma regra única, conferida de novo no envio para a esteira. As telas também ganharam busca direta do cliente e testes de navegador cobrindo os bloqueios.  
`JavaScript` `HTML` `CSS` `Node.js` `Puppeteer` `Testes automatizados`

**Site institucional com painel de administração**  
Site novo com catálogo de produtos, painel para cadastrar itens e back-end próprio com sessões, limite de tentativas, cabeçalhos de segurança, auditoria e roteiro de deploy documentado.  
`Node.js` `Express` `PostgreSQL` `SQL` `JavaScript` `HTML` `CSS`

**Links de formalização guardados junto à proposta**  
Os links de assinatura devolvidos pelos parceiros passaram a ser gravados de forma estruturada em todas as integrações, com migração do banco, correção de telefones antigos e testes.  
`Node.js` `Express` `PostgreSQL` `Testes automatizados`

**Jornada de trabalho com data de vigência**  
Mudar a jornada de um colaborador não altera mais o cálculo dos dias anteriores. As regras de apuração do ponto e o painel de gestão foram revistos junto, com testes.  
`Node.js` `PostgreSQL` `JavaScript` `HTML` `Testes automatizados`

**Carteira de clientes com mais um parceiro**  
A carteira passou a importar e exibir os contratos de mais um parceiro, com novos campos na tela e métricas ajustadas.  
`Node.js` `JavaScript` `HTML` `CSS` `Testes automatizados`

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

### 13/11/2026 a 27/11/2026

**Documentação da API de integração**  
Ajuste na especificação OpenAPI e no guia de uso da API que reúne as consultas para outros sistemas.  
`OpenAPI`

### 06/11/2026 a 13/11/2026

Linguagens da semana: JavaScript · CSS · HTML · Python · PowerShell

**Chamados com correção automática**  
Tela de chamados com triagem por IA e um workflow que analisa o problema, roda os testes e propõe a correção, com uma trava que limita o que pode ser alterado.  
`Node.js` `Express` `PostgreSQL` `GitHub Actions` `JavaScript`

**APIs externas com escopo por parceiro**  
Cada parceiro acessa só os próprios dados e dispara com a própria conta, com limite de tentativas no login e proteção contra requisições forjadas para endereços internos.  
`Node.js` `Express` `API REST`

**Documentação das APIs para parceiros**  
Tela de referência refeita com todas as APIs disponíveis, seus parâmetros e respostas.  
`JavaScript` `HTML` `CSS`

**Produção que sobe sozinha**  
Serviço de produção iniciado por tarefa agendada e deploy que não derruba o ambiente de homologação.  
`PowerShell` `Node.js`

### 30/10/2026 a 06/11/2026

Linguagens da semana: JavaScript · HTML · CSS · Python · Dart · PowerShell

**Ambiente de homologação sem dados reais**  
Banco próprio para testes, sem nenhum dado de cliente, e processos automáticos desligados nesse ambiente.  
`PostgreSQL` `Node.js` `PowerShell`

**Logs estruturados com dados mascarados**  
Logger com identificador por requisição e máscara automática de documentos, telefones e tokens.  
`Node.js` `Testes automatizados`

**Lint, formatação e testes de navegador no CI**  
Padrão de código com lint e formatação automáticos, e telas de preenchimento testadas no navegador a cada envio.  
`GitHub Actions` `Puppeteer` `JavaScript` `Testes automatizados`

**Telas de preenchimento unificadas**  
Simulação e proposta de convênios diferentes passaram a usar o mesmo código, separando o que é comum do que é específico.  
`JavaScript` `HTML` `Testes automatizados`

### 23/10/2026 a 30/10/2026

Linguagens da semana: JavaScript · CSS · HTML · PowerShell

**Novas regras na análise da esteira**  
O assistente que analisa a esteira ganhou regras por parceiro, e a validação do número do contrato passou a ser coberta por testes.  
`Node.js` `JavaScript` `Testes automatizados`

**Dashboards de produção atualizados**  
Ajustes nos indicadores e na leitura dos dados dos dashboards usados pela gestão.  
`JavaScript` `HTML` `CSS`

### 16/10/2026 a 23/10/2026

Linguagens da semana: JavaScript · CSS · HTML

**Integração contínua e branch principal protegida**  
Testes rodando a cada envio e em todo pull request, e bloqueio de envio direto para a branch principal.  
`GitHub Actions` `Node.js` `Testes automatizados`

**Refatoração do servidor**  
Servidor e controllers grandes quebrados em módulos menores, sem mudar o comportamento das rotas.  
`Node.js` `Express`

**Segurança em webhooks e telas**  
Token por integração nos webhooks abertos, ligado primeiro em modo de observação, e escape de dados nas telas de maior risco.  
`Node.js` `Express` `JavaScript`

### 02/10/2026 a 16/10/2026

Linguagens da semana: JavaScript · CSS · HTML · Python

**Relatórios e scripts de manutenção**  
Ajustes nos relatórios e scripts para conferir integrações e completar status antigos de propostas.  
`Node.js` `JavaScript` `Testes automatizados`

### 11/09/2026 a 02/10/2026

Linguagens da semana: HTML · JavaScript · CSS · Python

**Tela de tokens do robô**  
Tela para cadastrar os tokens que o robô usa no portal do parceiro, e interface do agente de automação renovada.  
`Python` `JavaScript` `HTML`

**Roteiro por produto no assistente de análise**  
O assistente que analisa a esteira passou a usar um roteiro para cada produto e a considerar o parceiro escolhido.  
`Node.js` `JavaScript` `Testes automatizados`

### 04/09/2026 a 11/09/2026

Linguagens da semana: JavaScript · CSS · HTML · Python

**Robô em modo oculto com vários navegadores**  
Execução em segundo plano com até cinco navegadores ao mesmo tempo, confirmação de sucesso pela leitura da tela e motivo real da recusa no relatório.  
`Python` `Selenium`

**Nova consulta para outro convênio**  
Consulta integrada a um novo fornecedor de dados, com mensagem de erro clara para o operador.  
`Node.js` `Express` `JavaScript` `HTML`

**Melhor combinação de tabelas**  
A integração passou a escolher o melhor par de tabelas para cada contrato, em vez da primeira disponível.  
`Node.js` `Testes automatizados`

### 28/08/2026 a 04/09/2026

Linguagens da semana: JavaScript · Python · CSS · HTML

**Acompanhamento automático de status**  
Tarefa agendada que consulta o status das propostas no parceiro, com trava contra execução sobreposta e falha rápida em erro de autenticação.  
`Node.js` `PostgreSQL` `Testes automatizados`

**Envio em lote com relatório**  
Envio de várias propostas de uma vez pela API, com acompanhamento em tela e planilha gerada ao final.  
`Node.js` `JavaScript` `CSS` `Testes automatizados`

**Robô que se recupera sozinho de erros**  
Supervisor de tentativas no robô: casos claros são resolvidos por regra e os ambíguos são decididos por IA, com tempo limite.  
`Python` `Selenium` `Node.js` `Testes automatizados`

**Escolha automática de tabela**  
A tabela de cada contrato passou a ser definida no back-end a partir do contrato de origem, sem pergunta na tela.  
`Node.js` `JavaScript`

### 21/08/2026 a 28/08/2026

Linguagens da semana: JavaScript · CSS · HTML

**Cofre de chaves de API**  
Chaves guardadas cifradas no banco, com revelação registrada por usuário e carga automática no início do servidor, no lugar do arquivo de ambiente.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `Testes automatizados`

**Controle de gasto das chaves de IA**  
Rotina que acompanha o gasto diário, revoga a chave e avisa por e-mail quando o limite é ultrapassado.  
`Node.js` `Testes automatizados`

**IA com mais de um fornecedor**  
Os assistentes passaram a escolher o fornecedor de IA pela tela, com troca automática para o próximo quando um cai no meio da conversa.  
`Node.js` `JavaScript` `Testes automatizados`

**Nova integração de propostas via API**  
Integração para mais um convênio reaproveitando o mapeamento e o cliente HTTP de uma já existente, e aba de propostas com cancelar e reenviar.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `Testes automatizados`

**Campanhas com higienização e reenvio**  
Limpeza da lista antes do disparo, histórico de campanhas e reenvio com a mesma configuração.  
`Node.js` `JavaScript` `HTML`

### 14/08/2026 a 21/08/2026

Linguagens da semana: JavaScript · CSS · HTML · Python

**Simulador com leitura de extrato**  
Tela de simulação com cálculo em módulo puro e testado, permissão própria e importação dos contratos a partir do extrato em PDF, sem guardar o arquivo em disco.  
`Node.js` `Express` `JavaScript` `CSS` `Testes automatizados`

**Webhook de aceites nas campanhas de voz**  
Cada campanha pode avisar um sistema externo quando o cliente aceita a oferta durante a ligação.  
`Node.js` `PostgreSQL` `JavaScript`

### 07/08/2026 a 14/08/2026

Linguagens da semana: JavaScript · CSS · HTML

**Assistente virtual no atendimento por mensagens**  
Assistente com IA que conversa com o cliente, consulta propostas e status, transfere para a fila certa e lê o extrato enviado em PDF.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `Testes automatizados`

**Conversas sem resposta cruzada**  
Fila em série por conversa, mensagens picadas agrupadas em um turno só e guardas que bloqueiam a resposta em caso de dúvida.  
`Node.js` `PostgreSQL` `Testes automatizados`

**Painel de acompanhamento do assistente**  
Conversas, trilha de decisões, liga e desliga por número de atendimento e custo de uso visíveis para a gestão.  
`JavaScript` `HTML` `CSS`

**Atualização da carteira por contrato**  
Botão que compara a carteira com o parceiro, mostra as diferenças e inclui os contratos que faltavam.  
`Node.js` `JavaScript`

### 31/07/2026 a 07/08/2026

Linguagens da semana: JavaScript · CSS · HTML · SQL

**Comissões com pagamento por PIX e recibo**  
Fluxo de comissão com liberação, estorno e pagamento por QR Code PIX gerado no sistema, recibo em PDF e anexo do recibo assinado.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `CSS` `Testes automatizados`

**Caixas de e-mail dentro do sistema**  
Contas conectadas por IMAP e SMTP com senha cifrada, caixa de entrada sincronizada, envio auditado e acesso por setor e por usuário.  
`Node.js` `Express` `PostgreSQL` `JavaScript`

**Kanban de atendimento do site**  
Quadro com cards que nascem na primeira mensagem e se unem pelo cliente, podem ser assumidos e devolvidos, com arrasto e atualização em tempo real.  
`Node.js` `PostgreSQL` `JavaScript` `CSS`

**Painel de visitantes do site**  
Rastreamento do funil de visitas com detecção de robôs, queda por etapa e retenção própria dos dados.  
`Node.js` `PostgreSQL` `JavaScript`

**Dependências vulneráveis corrigidas**  
Correção de vulnerabilidades em dependências e verificação automática para as próximas versões.  
`Node.js`

### 24/07/2026 a 31/07/2026

Linguagens da semana: JavaScript · Python · CSS · HTML

**Chat do site com funil e consentimento**  
Atendimento no site com máquina de estados, trava de consentimento, sessão anônima por cookie e dados do cliente mascarados no histórico.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `Testes automatizados`

**Assistente virtual com IA no chat do site**  
Assistente que chama ferramentas do sistema para responder, com o roteiro como rede de segurança e passagem para um atendente humano.  
`Node.js` `JavaScript`

**Retenção e proteção dos dados do chat**  
Expurgo automático por prazo de retenção, limite de sessões que não pune redes compartilhadas e identificação do cliente sem o documento completo.  
`Node.js` `PostgreSQL`

**Cruzamento de campanhas com atendimentos**  
Nova aba que cruza as respostas das campanhas com as conversas de atendimento, com filtro por responsável.  
`Node.js` `JavaScript` `HTML`

### 17/07/2026 a 24/07/2026

Linguagens da semana: JavaScript · Dart · HTML · CSS

**Fila de exportação em segundo plano**  
Relatórios grandes gerados por uma fila com worker, com download quando ficam prontos, nova tentativa em caso de erro e limpeza automática dos arquivos.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `CSS` `Testes automatizados`

**Regras automáticas na simulação**  
Regras por parceiro aplicadas nos dois modos de simulação, com a escolha feita na linha prevalecendo sobre a automática.  
`JavaScript` `HTML` `CSS`

**Retorno de campanhas mais confiável**  
Casamento do retorno das campanhas de mensagem com o registro certo no banco.  
`Node.js` `PostgreSQL`

**Localização e foto de perfil no app**  
App com permissão de localização e foto de perfil do usuário.  
`Flutter` `Dart`

### 10/07/2026 a 17/07/2026

Linguagens da semana: JavaScript · Dart · Python · HTML

**Login único no app para três perfis**  
Cliente, atendente e administrador entram pelo mesmo login, com primeiro acesso por código enviado por e-mail, SMS ou pela atendente.  
`Flutter` `Dart` `Node.js` `Express` `PostgreSQL` `Testes automatizados`

**Chat em tempo real entre app e sistema web**  
A conversa do cliente no app aparece no chat da equipe, com fotos, indicador de digitação, contagem de não lidas e notificações push.  
`Flutter` `Dart` `Node.js` `PostgreSQL` `JavaScript`

**Status das propostas sem recarregar a tela**  
Eventos do próprio banco de dados avisam o app e o sistema web em tempo real quando uma proposta muda de status.  
`Node.js` `PostgreSQL` `Flutter`

**Área do atendente no app**  
Painel com os indicadores do dia e chat funcional para quem atende pelo celular.  
`Flutter` `Dart` `API REST`

### 03/07/2026 a 10/07/2026

Linguagens da semana: HTML · Dart · JavaScript · Python · CSS

**Início do app mobile**  
Primeira versão do aplicativo, com estrutura em camadas, telas do cliente e dados simulados para desenvolver sem depender da API.  
`Flutter` `Dart` `Testes automatizados`

**Novo parceiro como destino de preenchimento**  
Inclusão de mais um parceiro no seletor de destino e ajustes no robô de outro parceiro.  
`JavaScript` `Python` `Selenium`

### 26/06/2026 a 03/07/2026

Linguagens da semana: JavaScript · HTML · Python · CSS

**Simulação com vários fatores por contrato**  
Cada contrato pode ser simulado com mais de um fator, com regras que podem ser ligadas e desligadas por parceiro.  
`Node.js` `JavaScript` `HTML` `Testes automatizados`

**Robô com cadastro completo do cliente**  
O robô passou a preencher documentos, filiação e endereço, com espera e conferência antes de confirmar.  
`Python` `Selenium`

**SMS integrado aos disparos**  
Envio de SMS ligado ao módulo de disparos e exportação que volta para a tela de origem.  
`Node.js` `JavaScript`

### 19/06/2026 a 26/06/2026

Linguagens da semana: JavaScript · Python · HTML

**Robô de preenchimento com envio em lote**  
Novo robô que preenche a proposta no portal do parceiro a partir dos dados da esteira, com disparo individual ou em lote e login por token.  
`Node.js` `Express` `Python` `Selenium` `JavaScript` `Testes automatizados`

**Preenchimento robusto em portal legado**  
Tratamento de elementos que somem da tela, campos preenchidos por script quando a digitação falha e conferência dos dados bancários.  
`Python` `Selenium`

**Projeto antes do código**  
Desenho e plano de implementação escritos antes do desenvolvimento, com o mapeamento dos dados coberto por testes.  
`Node.js` `Testes automatizados`

### 12/06/2026 a 19/06/2026

Linguagens da semana: JavaScript · HTML · CSS · Python · SQL

**Preenchimento para mais parceiros**  
Novos fluxos de preenchimento por API ou por robô, com bloqueio de proposta duplicada.  
`Node.js` `Express` `PostgreSQL` `Python` `Selenium` `JavaScript`

**Cadastro de órgãos e novo convênio**  
Tela para manter as regras por órgão e inclusão de um novo convênio na consulta.  
`Node.js` `PostgreSQL` `JavaScript` `HTML`

**Lista de bloqueio nos disparos**  
Contatos que pediram para sair deixam de receber as campanhas de mensagem.  
`Node.js` `PostgreSQL`

### 29/05/2026 a 12/06/2026

Linguagens da semana: JavaScript · Python · HTML · CSS

**Importação de extrato em PDF no preenchimento**  
O preenchimento do contrato passou a ler o extrato do cliente em PDF e trazer os contratos sem digitação manual.  
`Node.js` `JavaScript`

**Robô de preenchimento atualizado**  
Robô de um parceiro ajustado ao portal novo, com modo visível para acompanhar a execução.  
`Python` `Selenium`

### 15/05/2026 a 29/05/2026

Linguagens da semana: JavaScript · CSS · HTML

**Correção de falhas de segurança no login**  
Correção de vulnerabilidades de autenticação e de exposição de dados, com regra clara entre liberação por rede e verificação em duas etapas.  
`Node.js` `Express` `JavaScript`

**Simulação enviada direto para o preenchimento**  
A consulta calcula a simulação e leva os dados direto para a tela de preenchimento do contrato.  
`JavaScript` `HTML`

**Leitura de PDF e webhooks de telefone**  
Correção na leitura de documentos em PDF e webhooks gravando os telefones dos clientes nas tabelas certas.  
`Node.js` `Express` `PostgreSQL`

### 01/05/2026 a 15/05/2026

Linguagens da semana: JavaScript · CSS · HTML

**Novo produto de cartão consignado**  
Preenchimento, dashboard e atualização de status para um novo produto, com telas próprias para os correspondentes.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `CSS`

**Cálculo de margem de aumento**  
Nova margem calculada na consulta para mostrar quanto o cliente ainda pode contratar.  
`JavaScript` `HTML`

**Telas de quitação e de telefones**  
Tela de quitação refeita e nova tela para gestão dos telefones dos clientes.  
`JavaScript` `HTML` `CSS`

### 24/04/2026 a 01/05/2026

Linguagens da semana: JavaScript · HTML · CSS · Python

**Disparos organizados por campanha**  
Tela de disparos com foco por campanha, para acompanhar cada ação separadamente.  
`JavaScript` `HTML` `CSS`

**Tela de oportunidades e esteira**  
Nova tela que reúne clientes com potencial de negócio e ajustes de fluxo na esteira de propostas.  
`Node.js` `JavaScript` `HTML`

**Correções no agente de automação**  
Correção de falhas do executável instalado nas máquinas da equipe.  
`Python`

### 17/04/2026 a 24/04/2026

Linguagens da semana: HTML · JavaScript · Python · CSS

**Robôs de preenchimento para novos parceiros**  
O agente instalado nas máquinas ganhou robôs para mais parceiros, interface gráfica nova e proteções no executável.  
`Python` `Selenium`

**Webhooks das campanhas de voz e mensagem**  
Recebimento dos retornos das campanhas de disparo, com tratamento do áudio e gravação do resultado no sistema.  
`Node.js` `Express` `PostgreSQL`

**Análise automática da esteira com IA**  
Assistente que lê a esteira de propostas e aponta o que precisa de atenção.  
`Node.js` `JavaScript`

### 10/04/2026 a 17/04/2026

Linguagens da semana: JavaScript · CSS · HTML · SQL

**Tema escuro nas telas**  
Modo escuro aplicado às telas do sistema, com ajustes de contraste em tabelas, modais e filtros.  
`CSS` `JavaScript` `HTML`

**Chat com conversas em grupo**  
Criação de conversas individuais e em grupo, com funções de tabela e ajustes no visual das mensagens.  
`Node.js` `PostgreSQL` `JavaScript` `CSS`

**Consulta de clientes com lista de bloqueio**  
Consulta ampliada para um novo convênio e cruzada com uma lista de bloqueio antes de seguir para o preenchimento.  
`Node.js` `Express` `PostgreSQL` `JavaScript`

**Servidor do front-end mais estável**  
Ajuste no servidor que entrega as telas para ele não cair junto com outros processos.  
`Node.js`

### 03/04/2026 a 10/04/2026

Linguagens da semana: JavaScript · CSS · HTML · SQL

**Chat interno com arquivos e tabelas**  
Chat da equipe construído do zero, com envio de imagens e arquivos colados e conversão automática de dados colados em tabela.  
`Node.js` `Express` `PostgreSQL` `JavaScript` `HTML` `CSS`

**Esteira de propostas e exportação de relatórios**  
Esteira com visual e filtros novos, envio de planilhas direto para o cliente e exportação do dashboard de aprovação.  
`JavaScript` `HTML` `CSS`

**Controle de acesso por rede**  
Bloqueio do acesso às telas pela rede de origem, para que o sistema só abra nos locais autorizados.  
`Node.js` `Express` `JavaScript`

</details>
