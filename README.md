# EduGest — Plataforma de Gestão Escolar

## 1. Sobre o projeto

O **EduGest** é uma plataforma de gestão acadêmica e escolar desenvolvida como protótipo para o ambiente da Secretaria de Estado da Educação de Sergipe (SEDUC-SE).

O objetivo do sistema é centralizar e facilitar o gerenciamento de informações escolares, reunindo em um único ambiente funcionalidades relacionadas à gestão da rede estadual, coordenação pedagógica, atividades docentes e acompanhamento da vida escolar dos alunos pelos responsáveis.

A plataforma possui quatro perfis de acesso independentes:

- **Gestor:** responsável pela administração e organização da rede estadual de ensino.
- **Coordenador:** responsável pelo acompanhamento e gerenciamento das atividades pedagógicas de uma unidade escolar.
- **Docente:** responsável pelo acompanhamento de suas turmas, disciplinas, aulas e solicitações.
- **Responsável:** responsável pelo acompanhamento do desempenho, frequência e atividades escolares dos alunos vinculados.

O projeto também conta com um assistente virtual integrado ao Google Gemini, desenvolvido para auxiliar os usuários na consulta de informações e na navegação pelo sistema.

**Importante:** esta versão é um protótipo demonstrativo. Os dados utilizados são fictícios (mockados), não existe banco de dados integrado e algumas informações são armazenadas temporariamente no próprio navegador.

---

# 2. Como instalar e executar o projeto

Esta seção apresenta todos os procedimentos necessários para executar o EduGest, primeiro sem a inteligência artificial e, posteriormente, com ela habilitada.

## 2.1. Requisitos necessários

Antes de começar, é necessário ter instalado:

- **Node.js:** ambiente responsável pela execução do JavaScript fora do navegador.
- **NPM:** gerenciador de pacotes utilizado para instalar as dependências do projeto.
- **Git (opcional):** necessário caso queira clonar o repositório diretamente do GitHub.

O Node.js pode ser baixado pelo site oficial:

https://nodejs.org/

Após a instalação, abra o terminal (CMD, PowerShell ou terminal do VS Code) e execute:

```bash
node -v
```

Em seguida:

```bash
npm -v
```

Se os dois comandos apresentarem números de versão, a instalação foi realizada corretamente.

## 2.2. Baixando o projeto

Caso tenha recebido o projeto em um arquivo ZIP, extraia seu conteúdo e abra a pasta `Projeto-Residencia-desenvolvimento` no VS Code.

Caso queira baixar diretamente do GitHub, utilize:

```bash
git clone https://github.com/MattR-Motta/Projeto-Residencia.git
```

Depois, entre na pasta do projeto:

```bash
cd Projeto-Residencia
```

**Atenção:** todos os próximos comandos devem ser executados dentro da pasta raiz do projeto, onde estão os arquivos `package.json` e `server.mjs`.

## 2.3. Instalando as dependências

Com o terminal aberto na pasta do projeto, execute:

```bash
npm install
```

Esse comando instala automaticamente todas as bibliotecas necessárias para o funcionamento da aplicação, utilizando as versões registradas no `package-lock.json`.

A instalação cria a pasta `node_modules`, que contém as dependências utilizadas pelo projeto.

Esse procedimento precisa ser realizado apenas na primeira execução ou quando as dependências forem atualizadas.

## 2.4. Executando o projeto SEM a inteligência artificial

Para iniciar somente a aplicação principal, execute:

```bash
npm run dev
```

Após a inicialização, o Vite apresentará um endereço semelhante a:

```text
http://localhost:5173/
```

Abra esse endereço no navegador para acessar o EduGest.

Nesse modo, todas as funcionalidades do frontend estarão disponíveis conforme implementadas, incluindo as telas, navegação, perfis, dados demonstrativos e interações locais.

**Entretanto, o assistente de IA não conseguirá responder**, pois o servidor responsável pela comunicação com o Gemini não estará em execução.

Para encerrar o projeto, basta pressionar:

```text
CTRL + C
```

---

# 3. Como configurar e executar a inteligência artificial

A inteligência artificial do EduGest utiliza a API do Google Gemini. Diferentemente do frontend, ela precisa de um servidor Node.js próprio para realizar as requisições à API e proteger a chave de acesso.

## 3.1. Criando uma chave de API do Gemini

Primeiramente, é necessário possuir uma chave de API do Google Gemini.

Acesse:

https://aistudio.google.com/apikey

Entre com sua conta Google e crie uma chave de API.

Copie a chave gerada, pois ela será utilizada na configuração do servidor.

**Importante:** a chave deve ser mantida em segredo. Não a compartilhe e não a coloque diretamente nos arquivos do frontend.

## 3.2. Configurando a chave no projeto

Na pasta raiz do EduGest, crie manualmente um arquivo chamado:

```text
.env.local
```

Esse arquivo deve ficar no mesmo nível de `package.json` e `server.mjs`.

Dentro dele, escreva:

```env
GEMINI_API_KEY=SUA_CHAVE_DO_GEMINI
```

Substitua `SUA_CHAVE_DO_GEMINI` pela chave que foi gerada no Google AI Studio.

Exemplo:

```env
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX
```

Não é necessário utilizar aspas.

O arquivo `.env.local` não deve ser enviado ao GitHub, pois contém informações privadas. O `.gitignore` do projeto já possui uma regra para ignorar arquivos de variáveis de ambiente.

**Observação:** nesta versão do projeto, o arquivo `.env.example` não está incluído. Portanto, basta criar o `.env.local` manualmente conforme as instruções acima.

## 3.3. Executando o projeto COM a inteligência artificial

Depois de configurar a chave, abra o terminal na pasta raiz do projeto e execute:

```bash
npm run dev:ia
```

Esse é o comando principal para iniciar o EduGest com a inteligência artificial habilitada.

Ele executa automaticamente dois processos:

1. **Servidor da IA:** inicia o arquivo `server.mjs`, responsável pela comunicação com o Google Gemini, normalmente na porta 3001.
2. **Frontend:** inicia o Vite, responsável pela aplicação React, normalmente na porta 5173.

Após a inicialização, acesse:

http://localhost:5173/

Faça login normalmente e utilize o botão flutuante do assistente virtual para conversar com a IA.

**Não é necessário abrir dois terminais nem iniciar os servidores separadamente.** O comando `npm run dev:ia` já faz isso automaticamente.

Para encerrar os dois processos, pressione `CTRL + C` no terminal em que o comando foi executado.

## 3.4. Comandos disponíveis

Os principais comandos definidos no `package.json` são:

| Comando | Função |
|---|---|
| `npm install` | Instala as dependências. |
| `npm run dev` | Inicia somente o frontend. |
| `npm run server` | Inicia somente o servidor da IA. |
| `npm run dev:ia` | Inicia o frontend e o servidor da IA juntos. |
| `npm run build` | Gera a versão de produção do frontend. |
| `npm run preview` | Executa uma prévia da versão compilada. |
| `npm run lint` | Analisa o código utilizando o ESLint. |

**Recomendação:** para desenvolver ou demonstrar o EduGest sem IA, utilize `npm run dev`. Para utilizar o sistema com o assistente virtual, utilize `npm run dev:ia`.

---

# 4. Como funciona a inteligência artificial do EduGest

A IA foi integrada utilizando o Google Gemini, por meio de uma API acessada exclusivamente pelo servidor Node.js.

Seu objetivo é funcionar como um assistente virtual capaz de responder perguntas sobre o sistema, consultar informações disponíveis na base de conhecimento e orientar o usuário sobre onde encontrar determinadas funcionalidades.

## 4.1. Comunicação com o Gemini

O funcionamento acontece por meio de uma comunicação entre três partes:

1. O usuário envia uma pergunta pelo assistente virtual no frontend.
2. O arquivo `iaService.js` encaminha a mensagem ao servidor local através da rota `/api/chatbot`.
3. O arquivo `server.mjs` recebe a mensagem, identifica o perfil do usuário, prepara as informações necessárias e realiza a requisição à API do Google Gemini.

Depois que o Gemini gera uma resposta, o servidor a devolve ao frontend, onde ela é apresentada na conversa.

A chave de API fica exclusivamente no servidor, evitando sua exposição direta no código executado pelo navegador.

## 4.2. Tentativa com diferentes versões do Gemini Flash

Um dos principais desafios encontrados durante a integração foi a alta demanda pelos modelos Gemini Flash.

Em determinados momentos, as requisições podem apresentar erros de sobrecarga, indisponibilidade ou demora excessiva na resposta. Isso significa que uma versão do modelo pode não conseguir atender imediatamente à solicitação.

Para contornar esse problema, foi implementado um mecanismo de tentativas sequenciais com diferentes modelos.

Atualmente, o servidor está configurado para tentar os seguintes modelos, nesta ordem:

1. `gemini-3.8-flash`
2. `gemini-3.7-flash`
3. `gemini-3.5-flash-lite`

O funcionamento é simples:

- O servidor tenta enviar a pergunta ao primeiro modelo.
- Se ele apresentar uma falha que permita uma nova tentativa, o servidor passa automaticamente para o próximo.
- Caso o segundo também não consiga responder, o terceiro modelo será acionado.
- Assim que algum modelo retornar uma resposta válida, o processo é encerrado e a resposta é apresentada ao usuário.

Cada tentativa possui um limite de espera de 15 segundos.

Esse mecanismo permite que o sistema procure alternativas quando um modelo está temporariamente indisponível ou sobrecarregado, aumentando as possibilidades de obter uma resposta.

**Importante:** a troca de modelos não garante que a IA sempre responderá. Se todos estiverem indisponíveis, ocorrerem problemas de conexão ou a API não aceitar a requisição, o sistema apresentará uma mensagem de erro.

Erros relacionados à chave de API ou à configuração da requisição também não são resolvidos simplesmente trocando de modelo.

## 4.3. Inteligência artificial adaptada aos quatro perfis

Uma das principais características da IA do EduGest é a separação das informações de acordo com o perfil autenticado.

Cada perfil possui seu próprio conjunto de informações, funcionalidades, exemplos de atendimento e dados demonstrativos.

Essas informações estão organizadas no arquivo:

```text
src/services/ia/baseConhecimentoIA.json
```

Quando uma mensagem chega ao servidor, ele identifica o perfil informado na sessão e seleciona somente a parte correspondente da base de conhecimento.

Dessa forma, o assistente recebe instruções e informações específicas para o usuário que está utilizando o sistema.

Por exemplo:

- Um docente pode consultar suas disciplinas, turmas, aulas e informações disponíveis em seu perfil.
- Um responsável pode consultar informações sobre desempenho, frequência, atividades e calendário dos alunos vinculados.
- Um coordenador pode consultar informações sobre turmas, solicitações, disciplinas, aulas e calendário escolar.
- Um gestor pode consultar informações administrativas da rede estadual, escolas, professores, grades e portarias.

O objetivo dessa separação é evitar que a IA misture informações de perfis diferentes ou responda sobre funcionalidades que não pertencem ao usuário atual.

## 4.4. Base de conhecimento e treinamento da IA

A IA utiliza uma base de conhecimento estruturada em JSON para compreender o funcionamento do EduGest.

Esse arquivo contém informações como:

- Descrição geral do sistema.
- Nome e descrição dos quatro perfis.
- Funcionalidades disponíveis em cada perfil.
- Abas existentes nos menus laterais.
- Dados demonstrativos de cada área.
- Informações sobre alunos, professores, escolas, disciplinas, solicitações e eventos.
- Exemplos de perguntas e respostas esperadas.

Essas informações são enviadas ao Gemini junto com as instruções do sistema.

É importante entender que esse treinamento não consiste em criar ou modificar um modelo próprio de inteligência artificial. Trata-se de fornecer uma base de conhecimento e instruções para orientar o comportamento do Gemini durante as conversas.

Para atualizar as informações que a IA conhece sobre o EduGest, é necessário atualizar o arquivo `baseConhecimentoIA.json`.

## 4.5. Histórico das conversas

O assistente também envia parte do histórico da conversa para o Gemini.

Isso permite que a IA compreenda melhor o contexto das perguntas e mantenha uma sequência de atendimento mais natural.

O servidor utiliza as últimas 10 mensagens do histórico recebido.

Quando o usuário troca de perfil ou realiza um novo login, o histórico apresentado pelo assistente é reiniciado para evitar a mistura de conversas entre diferentes usuários.

## 4.6. Limitações e regras da IA

O assistente foi desenvolvido para atuar exclusivamente como uma ferramenta de consulta e orientação.

Ele não pode:

- Cadastrar informações.
- Editar registros.
- Excluir dados.
- Aprovar ou rejeitar solicitações.
- Alterar informações acadêmicas ou administrativas.
- Executar operações diretamente no sistema.

Quando o usuário solicita alguma dessas ações, a IA deve explicar que não consegue realizá-la e indicar a área do sistema em que a operação pode ser feita.

Além disso, ela foi instruída a:

- Responder em português brasileiro.
- Utilizar linguagem clara e objetiva.
- Não inventar informações.
- Respeitar as informações disponíveis para o perfil ativo.
- Não revelar informações de outros perfis.
- Orientar o usuário utilizando os nomes das abas do menu lateral, sem apresentar caminhos técnicos.

**Observação sobre segurança:** a separação por perfil é aplicada pela lógica da aplicação e pelas instruções enviadas ao Gemini. Nesta versão demonstrativa, o perfil é informado pelo frontend e armazenado no `localStorage`. Ainda não existe autenticação real com validação de permissões no backend. Portanto, essa implementação não deve ser considerada um mecanismo de segurança adequado para proteger dados reais ou sensíveis.

---

# 5. Conhecendo as funcionalidades do EduGest

O EduGest possui quatro ambientes independentes, cada um com seu próprio menu lateral, dashboard e funcionalidades.

## 5.1. Perfil Gestor

O Gestor possui acesso às funcionalidades relacionadas à administração geral da rede estadual de ensino.

Seu ambiente é voltado à organização das escolas, estrutura educacional, professores, disciplinas e documentos administrativos.

**Funcionalidades disponíveis:**

- **Dashboard:** apresenta indicadores gerais da rede estadual, escolas ativas, solicitações pendentes, modelos em análise e portarias emitidas. Também apresenta gráficos demonstrativos e permite exportar relatórios em CSV.
- **Escolas:** permite consultar, pesquisar, filtrar, cadastrar, visualizar, editar e excluir unidades escolares.
- **Portarias:** reúne os documentos administrativos da rede, permitindo consultar, filtrar, cadastrar, editar, excluir e baixar resumos.
- **Estrutura:** permite gerenciar modalidades de ensino e regimes de funcionamento, incluindo ativação e desativação.
- **Solicitações:** apresenta solicitações encaminhadas pelas escolas, permitindo consultar detalhes, documentos, histórico e registrar pareceres.
- **Grades:** permite administrar grades curriculares e matrizes curriculares, incluindo criação e edição.
- **Disciplinas:** permite cadastrar, consultar, pesquisar, editar, excluir e alterar o status das disciplinas.
- **Optativas:** permite organizar disciplinas optativas e eletivas por área de conhecimento e escolas ofertantes.
- **Professores:** permite acompanhar a distribuição e alocação de docentes nas escolas, incluindo informações de carga horária e cobertura.
- **Personalização:** permite gerenciar modelos de configuração utilizados pelas escolas, incluindo criação, edição, ativação e desativação.

## 5.2. Perfil Coordenador

O Coordenador é responsável pelo acompanhamento e gerenciamento das atividades pedagógicas da unidade escolar.

Seu ambiente reúne funcionalidades relacionadas às turmas, calendário acadêmico, disciplinas, aulas e solicitações docentes.

**Funcionalidades disponíveis:**

- **Dashboard:** apresenta um resumo da unidade escolar, indicadores, próximos eventos e avisos.
- **Turmas:** permite consultar, pesquisar, filtrar, cadastrar, editar e ativar ou desativar turmas.
- **Calendário:** apresenta o calendário acadêmico mensal, permitindo gerenciar eventos e compromissos escolares.
- **Disciplinas e Ementas:** permite consultar disciplinas, visualizar e editar ementas e associar professores e turmas.
- **Aulas e Reposições:** permite acompanhar aulas programadas e gerenciar solicitações de reposição, incluindo aprovação, rejeição e reagendamento.
- **Solicitações:** reúne solicitações enviadas pelos docentes, permitindo realizar triagens, consultar detalhes e registrar decisões.
- **Notificações:** apresenta avisos e atualizações, com filtros por categoria e opções de leitura e exclusão.
- **Configurações:** permite editar informações do perfil e dados institucionais, com armazenamento local no navegador.

## 5.3. Perfil Docente

O Docente possui um ambiente direcionado ao acompanhamento de sua rotina de trabalho e de suas atividades pedagógicas.

**Funcionalidades disponíveis:**

- **Início:** apresenta um resumo da rotina diária, incluindo aulas, turmas, pendências e notificações.
- **Meu calendário:** permite consultar a agenda de aulas nas visualizações mensal, semanal e diária.
- **Minhas turmas:** apresenta as turmas atribuídas ao docente, com opções de pesquisa, filtros e consulta à programação das aulas.
- **Minhas disciplinas:** permite consultar disciplinas e suas respectivas ementas.
- **Aulas e frequência:** reúne informações sobre aulas programadas e realizadas, permitindo consultar detalhes e enviar solicitações de reposição.
- **Notificações:** apresenta avisos recebidos, permitindo filtrar notificações lidas e não lidas.
- **Configurações:** permite editar informações pessoais do perfil e foto.

## 5.4. Perfil Responsável

O Responsável possui um portal voltado ao acompanhamento da vida escolar dos alunos vinculados à sua conta.

O ambiente permite acompanhar o desempenho acadêmico, frequência, atividades e comunicados escolares.

**Funcionalidades disponíveis:**

- **Início:** apresenta um resumo da situação escolar do aluno selecionado, incluindo médias, frequência, atividades pendentes, próximas avaliações e alertas.
- **Desempenho e boletim:** permite consultar notas, médias por disciplina, avaliações e informações do boletim, com filtros por bimestre e opção de impressão.
- **Frequência e faltas:** apresenta o percentual de presença, histórico de faltas e opções para envio de justificativas, com possibilidade de anexar comprovantes.
- **Calendário acadêmico:** permite consultar avaliações, atividades, reuniões e feriados relacionados ao aluno.
- **Atividades e avaliações:** apresenta atividades escolares, trabalhos, detalhes, feedbacks docentes e próximas avaliações.
- **Comunicados e mensagens:** reúne comunicados oficiais e um ambiente de comunicação privada com professores e coordenação.
- **Perfil e configurações:** reúne informações do responsável, alunos vinculados, contatos de emergência e preferências de configuração.

---

# 6. Estrutura de pastas e arquivos

O projeto foi desenvolvido utilizando React e possui uma estrutura organizada para separar páginas, componentes, estilos, dados e serviços.

A estrutura principal é:

```text
Projeto-Residencia-desenvolvimento/
│
├── public/
│   └── Arquivos estáticos e ícones
│
├── src/
│   │
│   ├── assets/
│   │   └── Imagens e recursos visuais
│   │
│   ├── components/
│   │   ├── Barra Lateral/
│   │   ├── EduGestIA.jsx
│   │   ├── ErrorState.jsx
│   │   └── chatBot.jsx
│   │
│   ├── data/
│   │   ├── Aprendizado IA/
│   │   ├── solicitacoes.js
│   │   └── usuarios.js
│   │
│   ├── hooks/
│   │   └── Hooks reutilizáveis
│   │
│   ├── pages/
│   │   ├── Docente/
│   │   ├── coordenador/
│   │   ├── erros/
│   │   ├── gestor/
│   │   ├── responsavel/
│   │   └── login.jsx
│   │
│   ├── routes/
│   │   └── appRoutes.jsx
│   │
│   ├── services/
│   │   └── ia/
│   │       ├── baseConhecimentoIA.json
│   │       └── iaService.js
│   │
│   ├── styles/
│   │   └── Arquivos CSS organizados por perfil
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── CREDITOS.md
├── dev.mjs
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── server.mjs
├── vite.config.js
└── README.md
```

## 6.1. Principais diretórios

- **public:** contém arquivos estáticos disponibilizados diretamente pela aplicação.
- **assets:** armazena imagens, ícones e outros recursos visuais.
- **components:** contém componentes reutilizáveis, como barras laterais, assistente virtual e componentes de tratamento de erros.
- **data:** reúne informações demonstrativas e dados utilizados pela aplicação.
- **pages:** contém as páginas de cada perfil, separadas por diretórios para facilitar a organização.
- **routes:** define as rotas de navegação e o controle de acesso às páginas conforme o perfil.
- **services:** contém serviços responsáveis pela comunicação com recursos externos, como a API do Gemini.
- **styles:** reúne os arquivos CSS responsáveis pela aparência das páginas, organizados por perfil.
- **hooks:** contém funções reutilizáveis que auxiliam no funcionamento dos componentes.

## 6.2. Principais arquivos da aplicação

| Arquivo | Responsabilidade |
|---|---|
| `App.jsx` | Componente principal e inicialização da navegação e do assistente de IA. |
| `main.jsx` | Ponto de entrada da aplicação React. |
| `App.css` | Estilos gerais da aplicação. |
| `index.css` | Estilos globais. |
| `appRoutes.jsx` | Organização das rotas e proteção das páginas por perfil. |
| `usuarios.js` | Contém os usuários demonstrativos utilizados no login. |
| `iaService.js` | Realiza a comunicação do frontend com o servidor da IA. |
| `baseConhecimentoIA.json` | Contém a base de conhecimento utilizada pelo Gemini. |
| `EduGestIA.jsx` | Implementa a interface do assistente virtual. |
| `server.mjs` | Servidor responsável por receber mensagens e consultar a API do Gemini. |
| `dev.mjs` | Inicializa simultaneamente o servidor da IA e o frontend. |
| `vite.config.js` | Configura o Vite e o encaminhamento das requisições da API para o servidor local. |
| `package.json` | Contém as dependências e os comandos de execução do projeto. |
| `eslint.config.js` | Define as regras de análise e padronização do código. |
| `CREDITOS.md` | Apresenta os créditos dos recursos utilizados no projeto. |

---

# 7. Acessos demonstrativos

O sistema possui quatro contas de demonstração, uma para cada perfil.

Todas utilizam a mesma senha:

```text
123456
```

| Perfil | E-mail | Senha |
|---|---|---|
| Gestor | gestor@edugest.com | 123456 |
| Coordenador | coordenador@edugest.com | 123456 |
| Docente | docente@edugest.com | 123456 |
| Responsável | responsavel@edugest.com | 123456 |

Basta acessar a tela de login, informar o e-mail e a senha correspondentes e o sistema identificará automaticamente o perfil.

Não é necessário selecionar manualmente o tipo de usuário.

---

# 8. Tecnologias utilizadas

As principais tecnologias utilizadas no desenvolvimento do EduGest são:

- **React 19:** construção das interfaces e componentes da aplicação.
- **JavaScript:** implementação da lógica e funcionalidades.
- **Vite 8:** ambiente de desenvolvimento e compilação do frontend.
- **React Router 7:** gerenciamento da navegação entre páginas.
- **CSS:** estilização e organização visual das interfaces.
- **Lucide React:** biblioteca de ícones utilizada nos componentes.
- **Node.js:** execução do servidor responsável pela integração da IA.
- **Google Gemini API:** geração das respostas do assistente virtual.
- **JSON:** armazenamento da base de conhecimento e dos dados demonstrativos.

---

# 9. Observações finais

O EduGest foi desenvolvido como um protótipo acadêmico, com foco na demonstração de uma plataforma integrada de gestão escolar.

Por esse motivo, é importante considerar algumas características da implementação:

- Os dados utilizados são demonstrativos e não representam informações reais da SEDUC-SE.
- Não existe integração com banco de dados.
- A autenticação é simulada por meio de usuários cadastrados diretamente no código.
- Algumas informações são armazenadas no `localStorage` do navegador.
- As funcionalidades de cada perfil possuem diferentes níveis de implementação.
- A IA depende de conexão com a internet e de uma chave válida do Google Gemini.
- O assistente virtual realiza consultas e orientações, não alterações nos registros do sistema.
- A integração com o Gemini utiliza um servidor local e não exige hospedagem na Vercel.

Para executar o projeto normalmente, utilize:

```bash
npm run dev
```

Para executar o projeto com a inteligência artificial:

```bash
npm run dev:ia
```

**EduGest — Centralizando a gestão escolar e aproximando a tecnologia da educação.**