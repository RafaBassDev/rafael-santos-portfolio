# Rafael Santos | Designer â†’ Developer

PortfÃ³lio pessoal desenvolvido em React e TypeScript,
integrando minha experiÃªncia profissional em design
grÃ¡fico e direÃ§Ã£o de arte Ã  minha formaÃ§Ã£o em
desenvolvimento de sistemas.

O projeto foi originalmente concebido na disciplina
de Design de ExperiÃªncia e PrototipaÃ§Ã£o (UX/UI)
e posteriormente transformado em uma aplicaÃ§Ã£o
funcional na disciplina de Desenvolvimento de
Interfaces e DinÃ¢micas Reativas.

## Sobre o projeto

A proposta consiste em apresentar minha trajetÃ³ria
profissional, competÃªncias, projetos acadÃªmicos e
experimentos em desenvolvimento, por meio de uma
interface responsiva, minimalista e funcional.

O projeto integra os conhecimentos adquiridos
durante o primeiro perÃ­odo do curso de AnÃ¡lise
e Desenvolvimento de Sistemas da Universidade CEUMA.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS 4
- React Router DOM
- Context API
- GitHub REST API
- CSS3
- ESLint
- Git e GitHub
- Figma Make

## Funcionalidades

- NavegaÃ§Ã£o no formato Single Page Application (SPA).
- Rotas estÃ¡ticas e dinÃ¢micas.
- Layout compartilhado entre pÃ¡ginas.
- Componentes reutilizÃ¡veis.
- Design System com variantes.
- IntegraÃ§Ã£o com a API pÃºblica do GitHub.
- Listagem dinÃ¢mica de repositÃ³rios.
- FormulÃ¡rio de busca de repositÃ³rios.
- Tratamento de estados de carregamento, sucesso,
  erro e resultados nÃ£o encontrados.
- ValidaÃ§Ã£o de formulÃ¡rios.
- AlternÃ¢ncia entre Light Mode e Dark Mode.
- PersistÃªncia do tema atravÃ©s do localStorage.
- Interface responsiva para desktop e dispositivos mÃ³veis.

## PÃ¡ginas e rotas

| PÃ¡gina | Rota |
|---|---|
| Home | / |
| About | /about |
| Projects | /projects |
| Detalhes do ARARA | /projects/arara |

A pÃ¡gina de detalhes utiliza uma rota dinÃ¢mica
atravÃ©s do parÃ¢metro :id e do hook useParams.

## Identidade visual

O projeto preserva a identidade visual desenvolvida
originalmente no Figma Make, utilizando uma linguagem
editorial, minimalista e contemporÃ¢nea.

### Tipografia

- Space Grotesk: tÃ­tulos.
- Inter: textos.
- IBM Plex Mono: informaÃ§Ãµes complementares.

### Paleta de cores

| Elemento | Light Mode | Dark Mode |
|---|---|---|
| Background | #F4F2EE | #171717 |
| Texto principal | #171717 | #F4F2EE |
| Texto secundÃ¡rio | #6F6B65 | #A6A19B |
| Bordas | #D7D3CC | #383633 |
| Accent | #7567D9 | #9D97F0 |

## Estrutura do projeto

    src/
    â”œâ”€â”€ components/
    â”‚   â”œâ”€â”€ Alert.tsx
    â”‚   â”œâ”€â”€ Badge.tsx
    â”‚   â”œâ”€â”€ Button.tsx
    â”‚   â”œâ”€â”€ Card.tsx
    â”‚   â”œâ”€â”€ Footer.tsx
    â”‚   â”œâ”€â”€ GitHubRepositories.tsx
    â”‚   â”œâ”€â”€ Header.tsx
    â”‚   â”œâ”€â”€ Input.tsx
    â”‚   â”œâ”€â”€ Layout.tsx
    â”‚   â”œâ”€â”€ Lista.tsx
    â”‚   â”œâ”€â”€ RepositoryCard.tsx
    â”‚   â””â”€â”€ ThemeToggle.tsx
    â”œâ”€â”€ contexts/
    â”‚   â”œâ”€â”€ ThemeContext.ts
    â”‚   â””â”€â”€ ThemeProvider.tsx
    â”œâ”€â”€ hooks/
    â”‚   â”œâ”€â”€ useRepositories.ts
    â”‚   â””â”€â”€ useTheme.ts
    â”œâ”€â”€ imports/
    â”œâ”€â”€ pages/
    â”‚   â”œâ”€â”€ About.tsx
    â”‚   â”œâ”€â”€ AraraDetail.tsx
    â”‚   â”œâ”€â”€ Home.tsx
    â”‚   â””â”€â”€ Projects.tsx
    â”œâ”€â”€ services/
    â”‚   â””â”€â”€ api.ts
    â”œâ”€â”€ App.tsx
    â”œâ”€â”€ index.css
    â””â”€â”€ main.tsx

## Design System

Os componentes reutilizÃ¡veis foram desenvolvidos
com o objetivo de manter a consistÃªncia visual
e facilitar a manutenÃ§Ã£o da aplicaÃ§Ã£o.

| Componente | Responsabilidade |
|---|---|
| Button | BotÃµes com variantes primary e secondary |
| Badge | IdentificaÃ§Ã£o de categorias e tecnologias |
| Input | Campos com estados padrÃ£o e de erro |
| Alert | Feedback de sucesso, erro e aviso |
| Card | ApresentaÃ§Ã£o de projetos |
| Lista | RenderizaÃ§Ã£o dinÃ¢mica de listas |
| RepositoryCard | ApresentaÃ§Ã£o de repositÃ³rios |
| ThemeToggle | AlternÃ¢ncia de tema |

## IntegraÃ§Ã£o com API externa

A aplicaÃ§Ã£o utiliza a API REST pÃºblica do GitHub
para consultar os repositÃ³rios da conta RafaBassDev.

Endpoints utilizados:

    GET /users/RafaBassDev/repos
    GET /repos/RafaBassDev/{repository}

A comunicaÃ§Ã£o com a API estÃ¡ centralizada
no arquivo services/api.ts.

O hook useRepositories Ã© responsÃ¡vel pelo
gerenciamento dos dados, requisiÃ§Ãµes e estados
de loading, success, error e empty.

NÃ£o sÃ£o necessÃ¡rias credenciais de autenticaÃ§Ã£o
para as consultas pÃºblicas utilizadas pelo projeto.
As requisiÃ§Ãµes estÃ£o sujeitas aos limites da API.

---

## ReflexÃµes acadÃªmicas

### EntregÃ¡vel 1 â€” Fundamentos de React

#### ProgramaÃ§Ã£o imperativa e declarativa

Na programaÃ§Ã£o imperativa, descrevemos diretamente
as etapas necessÃ¡rias para modificar a interface,
manipulando elementos e propriedades do DOM.

Na programaÃ§Ã£o declarativa, utilizada pelo React,
descrevemos como a interface deve se apresentar
com base nos dados e estados disponÃ­veis.

Durante o desenvolvimento do portfÃ³lio, percebi
que a abordagem declarativa facilita a organizaÃ§Ã£o
do cÃ³digo e reduz a necessidade de manipulaÃ§Ã£o
manual dos elementos da interface.

#### Virtual DOM

O Virtual DOM representa a estrutura da interface
em memÃ³ria, permitindo ao React comparar versÃµes
da interface e identificar as alteraÃ§Ãµes necessÃ¡rias.

Esse mecanismo auxilia na atualizaÃ§Ã£o eficiente
do DOM real, tornando a construÃ§Ã£o de aplicaÃ§Ãµes
interativas mais organizada e previsÃ­vel.

A componentizaÃ§Ã£o tambÃ©m permitiu reutilizar
estruturas como Header, Footer, Card e Lista,
evitando duplicaÃ§Ãµes desnecessÃ¡rias.

### EntregÃ¡vel 2 â€” Tailwind CSS e Design System

#### Tailwind CSS versus CSS convencional

O Tailwind CSS permite construir interfaces
atravÃ©s de classes utilitÃ¡rias, facilitando
a aplicaÃ§Ã£o de espaÃ§amentos, cores, tipografia
e regras de responsividade.

Entre suas vantagens, destaco a agilidade no
desenvolvimento e a consistÃªncia visual entre
diferentes componentes.

Como desvantagens, considero a curva inicial
de aprendizado e a possibilidade de acumular
muitas classes diretamente no JSX.

O CSS convencional oferece maior separaÃ§Ã£o
entre estrutura e apresentaÃ§Ã£o, mas pode exigir
mais organizaÃ§Ã£o para evitar conflitos e
repetiÃ§Ãµes de estilos em aplicaÃ§Ãµes maiores.

Neste projeto, combinei as duas abordagens,
preservando a identidade visual original e
desenvolvendo componentes reutilizÃ¡veis com Tailwind.

Foi utilizada a versÃ£o 4 do Tailwind CSS, com
configuraÃ§Ã£o complementar atravÃ©s do arquivo
tailwind.config.cjs e da diretiva @config.

### EntregÃ¡vel 5 â€” React Router e SPA

#### AplicaÃ§Ãµes tradicionais versus SPA

Em aplicaÃ§Ãµes web tradicionais, a navegaÃ§Ã£o
entre pÃ¡ginas normalmente envolve novas
requisiÃ§Ãµes de documentos HTML ao servidor.

Em uma Single Page Application, a interface
Ã© atualizada dinamicamente sem a necessidade
de recarregar completamente o documento.

O React Router permitiu implementar diferentes
rotas no portfÃ³lio, mantendo uma experiÃªncia
de navegaÃ§Ã£o contÃ­nua.

A utilizaÃ§Ã£o de BrowserRouter, Routes, Route,
NavLink, Outlet e useParams possibilitou uma
estrutura organizada de navegaÃ§Ã£o, incluindo
layouts compartilhados e rotas dinÃ¢micas.

### EntregÃ¡vel 6 â€” Consumo de API PÃºblica

#### useEffect versus eventos

O useEffect Ã© utilizado para sincronizar
o componente com sistemas externos quando
determinadas dependÃªncias sÃ£o alteradas.

Os eventos, por sua vez, sÃ£o utilizados para
responder diretamente Ã s aÃ§Ãµes do usuÃ¡rio,
como cliques e envios de formulÃ¡rios.

Neste projeto, utilizei o useEffect para carregar
os repositÃ³rios do GitHub, enquanto os eventos
do formulÃ¡rio permitem iniciar novas buscas
a partir das interaÃ§Ãµes do visitante.

#### Tratamento de erros

A utilizaÃ§Ã£o de async/await e try/catch
facilitou a organizaÃ§Ã£o das requisiÃ§Ãµes
assÃ­ncronas e o tratamento de possÃ­veis falhas.

A propriedade response.ok permite verificar
se a resposta HTTP foi bem-sucedida, enquanto
response.status possibilita identificar
situaÃ§Ãµes especÃ­ficas, como o erro 404.

TambÃ©m implementei estados visuais de
carregamento, sucesso, erro e ausÃªncia de
resultados, proporcionando maior clareza
e previsibilidade para o usuÃ¡rio.

### EntregÃ¡vel 7 â€” Arquitetura e organizaÃ§Ã£o

#### SeparaÃ§Ã£o de responsabilidades

A organizaÃ§Ã£o do projeto em components,
pages, services, contexts e hooks possibilitou
uma estrutura mais modular e de fÃ¡cil manutenÃ§Ã£o.

Os componentes sÃ£o responsÃ¡veis pela interface,
os serviÃ§os pela comunicaÃ§Ã£o com sistemas
externos e os hooks pelo gerenciamento de
lÃ³gicas reutilizÃ¡veis.

A Context API foi utilizada para disponibilizar
o tema globalmente, evitando a necessidade de
repassar propriedades entre vÃ¡rios componentes.

O localStorage permite preservar a preferÃªncia
visual do visitante mesmo apÃ³s a atualizaÃ§Ã£o
ou fechamento da pÃ¡gina.

Essa arquitetura contribui para a escalabilidade,
a reutilizaÃ§Ã£o de cÃ³digo e a manutenÃ§Ã£o
de aplicaÃ§Ãµes React.

---

## Como executar localmente

### PrÃ©-requisitos

- Node.js
- npm
- Git

### InstalaÃ§Ã£o

Clone o repositÃ³rio:

    git clone https://github.com/RafaBassDev/rafael-santos-portfolio.git

Acesse a pasta do projeto:

    cd rafael-santos-portfolio/07-portfolio

Instale as dependÃªncias:

    npm install

Inicie o servidor de desenvolvimento:

    npm run dev

Acesse o endereÃ§o informado pelo Vite.

## ValidaÃ§Ã£o tÃ©cnica

VerificaÃ§Ã£o com ESLint:

    npm run lint

VerificaÃ§Ã£o de tipagem:

    npx tsc --noEmit

Build de produÃ§Ã£o:

    npm run build

VisualizaÃ§Ã£o do build:

    npm run preview

## Testes realizados

- NavegaÃ§Ã£o entre as pÃ¡ginas.
- AtualizaÃ§Ã£o de rotas.
- NavegaÃ§Ã£o por links ativos.
- Carregamento da API do GitHub.
- Busca de repositÃ³rios existentes e inexistentes.
- ValidaÃ§Ã£o de campos vazios.
- Tratamento de erros.
- AlternÃ¢ncia entre temas.
- PersistÃªncia do tema no localStorage.
- Responsividade em dispositivos mÃ³veis.
- VerificaÃ§Ã£o de cÃ³digo com ESLint.
- VerificaÃ§Ã£o de tipagem com TypeScript.
- Build de produÃ§Ã£o.

## Status do projeto

VersÃ£o parcial funcional, correspondente
aos entregÃ¡veis acadÃªmicos 1, 2, 5, 6 e 7.

A publicaÃ§Ã£o em ambiente de produÃ§Ã£o e a
documentaÃ§Ã£o visual definitiva serÃ£o realizadas
na etapa correspondente ao entregÃ¡vel 8.

## Autor

Rafael Santos

Designer GrÃ¡fico | Diretor de Arte | Estudante de ADS

Universidade CEUMA â€” 2026

GitHub: https://github.com/RafaBassDev
