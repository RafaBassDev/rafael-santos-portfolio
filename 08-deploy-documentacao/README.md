
# Rafael Santos | Designer → Developer

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

> Transformando experiência em design em novas possibilidades na tecnologia.

Portfólio profissional desenvolvido em React e TypeScript,
integrando minha experiência em design gráfico e direção
de arte à minha formação em desenvolvimento de sistemas.

Projeto final da disciplina de Desenvolvimento de
Interfaces e Dinâmicas Reativas, do curso de Análise
e Desenvolvimento de Sistemas da Universidade CEUMA.

## Acesse o portfólio

**[Visualizar aplicação online](https://rafael-santos-portfolio-eta.vercel.app/)**

**[Acessar código-fonte no GitHub](https://github.com/RafaBassDev/rafael-santos-portfolio)**

## Sobre o projeto

O projeto foi originalmente concebido no Figma Make,
durante a disciplina de Design de Experiência e
Prototipação, e posteriormente transformado em uma
aplicação web funcional.

A proposta é apresentar minha trajetória profissional,
competências, projetos acadêmicos e experiências em
tecnologia através de uma interface minimalista,
responsiva e interativa.

O portfólio representa a integração entre design,
experiência do usuário e desenvolvimento front-end.

## Screenshots

### Desktop — Light Mode

![Portfólio desktop no tema claro](./docs/desktop-light.png)

### Desktop — Dark Mode

![Portfólio desktop no tema escuro](./docs/desktop-dark.png)

### Mobile — Interface responsiva

<img src="./docs/mobile-light.jpeg" alt="Portfólio mobile" width="320">

### Integração com a API do GitHub

![Consulta de repositórios do GitHub](./docs/github-api.png)

## Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| React | Construção de interfaces e componentes |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS 4 | Estilização e responsividade |
| React Router DOM | Navegação e rotas dinâmicas |
| Context API | Gerenciamento global do tema |
| GitHub REST API | Consumo de dados externos |
| CSS3 | Estilização complementar |
| ESLint | Análise estática do código |
| Git e GitHub | Controle de versão |
| Vercel | Hospedagem e deploy |
| Figma Make | Concepção e prototipação |

## Funcionalidades

- Interface responsiva para desktop e mobile.
- Navegação no formato Single Page Application.
- Rotas estáticas e dinâmicas.
- Layout compartilhado entre páginas.
- Componentes reutilizáveis.
- Design System com variantes.
- Integração com a API pública do GitHub.
- Listagem dinâmica de repositórios.
- Busca pelo nome exato do repositório.
- Tratamento de carregamento, sucesso e erros.
- Tratamento de resultados não encontrados.
- Validação de campos de formulário.
- Alternância entre Light Mode e Dark Mode.
- Persistência do tema com localStorage.
- Links para redes profissionais.
- Publicação em ambiente de produção.

## Arquitetura do projeto

    08-deploy-documentacao/
    ├── docs/
    │   ├── desktop-light.png
    │   ├── desktop-dark.png
    │   ├── mobile-light.jpeg
    │   └── github-api.png
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── hooks/
    │   ├── imports/
    │   ├── pages/
    │   ├── services/
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── eslint.config.mjs
    ├── tailwind.config.cjs
    ├── tsconfig.json
    ├── vite.config.ts
    ├── vercel.json
    ├── package.json
    ├── package-lock.json
    └── README.md

A arquitetura foi organizada de forma modular,
com separação de responsabilidades.

| Diretório | Responsabilidade |
|---|---|
| components | Componentes reutilizáveis |
| pages | Páginas da aplicação |
| services | Comunicação com APIs externas |
| contexts | Compartilhamento global de estados |
| hooks | Lógicas e comportamentos reutilizáveis |
| imports | Recursos gráficos e imagens |
| docs | Documentação visual |

Essa organização facilita a manutenção,
a reutilização e a evolução da aplicação.

## Navegação e rotas

| Página | Rota |
|---|---|
| Home | / |
| About | /about |
| Projects | /projects |
| Detalhes do ARARA | /projects/arara |

A navegação foi implementada com React Router,
utilizando BrowserRouter, Routes, Route, NavLink,
Outlet e useParams.

O layout compartilhado permite reutilizar o
cabeçalho e o rodapé entre as diferentes páginas.

A rota dinâmica projects/:id permite identificar
o projeto acessado através de parâmetros da URL.

## Integração com a API do GitHub

A aplicação utiliza a API REST pública do GitHub
para consultar os repositórios da conta RafaBassDev.

### Endpoints utilizados

    GET /users/RafaBassDev/repos
    GET /repos/RafaBassDev/{repository}

As requisições são realizadas utilizando fetch,
async/await e tratamento de exceções com try/catch.

A lógica de comunicação está centralizada no
arquivo services/api.ts, enquanto o hook
useRepositories organiza o gerenciamento dos dados.

### Estados da interface

- Loading: requisição em andamento.
- Success: dados carregados com sucesso.
- Error: falha durante a requisição.
- Empty: ausência de resultados.

A busca atual utiliza o nome exato do repositório.

As consultas públicas não exigem autenticação,
mas estão sujeitas aos limites de requisições
da API do GitHub.

## Gerenciamento global do tema

A alternância entre os temas claro e escuro foi
implementada através da Context API do React.

O ThemeProvider disponibiliza o estado do tema
aos componentes que precisam acessá-lo.

O hook useTheme facilita a utilização do contexto.

A preferência do visitante é armazenada no
localStorage, permitindo sua recuperação após
a atualização ou fechamento da página.

## Identidade visual

O projeto utiliza uma linguagem editorial,
minimalista e contemporânea.

### Tipografia

- Space Grotesk: títulos.
- Inter: textos.
- IBM Plex Mono: informações complementares.

### Paleta de cores

| Elemento | Light Mode | Dark Mode |
|---|---|---|
| Background | #F4F2EE | #171717 |
| Texto principal | #171717 | #F4F2EE |
| Texto secundário | #6F6B65 | #A6A19B |
| Bordas | #D7D3CC | #383633 |
| Accent | #7567D9 | #9D97F0 |

## Como executar localmente

### Pré-requisitos

- Node.js compatível com a versão do Vite.
- npm.
- Git.

### 1. Clonar o repositório

    git clone https://github.com/RafaBassDev/rafael-santos-portfolio.git

### 2. Acessar a pasta do projeto

    cd rafael-santos-portfolio/08-deploy-documentacao

### 3. Instalar as dependências

    npm ci

### 4. Iniciar o servidor de desenvolvimento

    npm run dev

Acesse o endereço informado pelo Vite no terminal.

Normalmente:

    http://localhost:5173/

Não é necessário configurar variáveis de ambiente
para executar as funcionalidades atuais.

## Qualidade e validação técnica

### ESLint

Verificação estática do código:

    npm run lint

### TypeScript

Verificação de tipagem:

    npx tsc --noEmit

### Build de produção

Geração dos arquivos otimizados:

    npm run build

Os arquivos de produção são gerados na pasta dist.

### Preview

Visualização local do build:

    npm run preview

## Deploy em produção

A aplicação foi publicada na plataforma Vercel,
utilizando integração direta com o GitHub.

| Configuração | Valor |
|---|---|
| Plataforma | Vercel |
| Framework | Vite |
| Branch | main |
| Root Directory | 07-portfolio |
| Build Command | npm run build |
| Output Directory | dist |

A pasta 08-deploy-documentacao contém uma cópia
da implementação final para avaliação acadêmica.

A versão pública permanece vinculada à pasta
07-portfolio, preservando o endereço de produção.

### Configuração das rotas SPA

Para permitir o acesso direto às rotas internas
e a atualização dessas páginas em produção,
foi criado o arquivo vercel.json:

    {
      "rewrites": [
        {
          "source": "/(.*)",
          "destination": "/index.html"
        }
      ]
    }

Essa configuração permite que o React Router
interprete as rotas internas da aplicação.

## Testes funcionais

Durante o desenvolvimento e a publicação,
foram considerados os seguintes cenários:

- Carregamento da página inicial.
- Navegação entre páginas.
- Acesso aos detalhes do projeto ARARA.
- Acesso direto às rotas internas.
- Atualização de páginas internas.
- Carregamento dos repositórios do GitHub.
- Busca de repositórios existentes.
- Busca de repositórios inexistentes.
- Validação de campos vazios.
- Limpeza da busca.
- Alternância entre temas.
- Persistência da preferência visual.
- Responsividade em desktop e mobile.
- Funcionamento dos links de contato.

## Melhorias futuras

O portfólio foi desenvolvido como uma aplicação
que continuará evoluindo ao longo da minha
trajetória profissional.

Entre as próximas melhorias previstas estão:

- Busca de repositórios por palavras-chave.
- Pesquisa por nome, descrição e linguagem.
- Filtros por tecnologias.
- Ordenação dos repositórios.
- Redução de requisições através de filtragem local.
- Inclusão de novos projetos e estudos de caso.
- Seção de certificações profissionais.
- Aprimoramento da acessibilidade.
- Implementação de testes automatizados.
- Otimização contínua de desempenho.

---

## Reflexão acadêmica — Entregável 08

### A importância da documentação

A documentação é uma etapa fundamental no
desenvolvimento de software, pois permite que
outras pessoas compreendam a estrutura, as
funcionalidades e os objetivos de uma aplicação.

Um README bem elaborado facilita a instalação,
a execução e a manutenção do projeto, reduzindo
a dependência de explicações individuais do autor.

Também contribui para a colaboração entre
desenvolvedores e para a continuidade de projetos
ao longo do tempo.

### A importância do deploy

A publicação em ambiente de produção representa
uma etapa essencial do ciclo de desenvolvimento.

Durante o desenvolvimento local, a aplicação
funciona em um ambiente controlado. O deploy
permite disponibilizá-la para usuários reais,
possibilitando novos testes e validações.

A integração entre GitHub e Vercel também permite
automatizar a publicação de futuras alterações
realizadas no código-fonte.

### Qualidade e boas práticas

A utilização de ferramentas como ESLint e
TypeScript contribui para identificar problemas
durante o desenvolvimento.

A validação do build de produção permite
verificar se a aplicação está preparada
para publicação.

A organização modular do código, a reutilização
de componentes e o tratamento de erros também
contribuem para a qualidade e a manutenção
do software.

### A perspectiva de um recrutador

Um portfólio disponível publicamente permite
demonstrar competências técnicas através de
projetos reais e funcionais.

Além da interface visual, um recrutador pode
avaliar a organização do código, a arquitetura,
as tecnologias utilizadas, a documentação e
a capacidade de solucionar problemas.

A combinação entre um projeto publicado e um
repositório bem documentado demonstra atenção
à experiência do usuário e às boas práticas
de desenvolvimento.

### Considerações finais

Ao longo da disciplina, foi possível transformar
um protótipo visual em uma aplicação funcional,
aplicando conceitos de componentização,
gerenciamento de estado, efeitos colaterais,
navegação, consumo de APIs e publicação.

Minha experiência profissional em design
contribuiu diretamente para a concepção da
interface e para as decisões relacionadas
à identidade visual e à experiência do usuário.

O aprendizado em desenvolvimento permitiu
transformar essas decisões em funcionalidades
reais, ampliando minha atuação profissional.

Mais do que concluir uma atividade acadêmica,
este projeto representa uma ferramenta que
pretendo continuar utilizando e aprimorando
ao longo da minha formação em tecnologia.

---

## Autor

**Rafael Santos**

Designer Gráfico | Diretor de Arte | Estudante de ADS

Universidade CEUMA — 2026

### Contatos

- [LinkedIn](https://www.linkedin.com/in/rafael-santos-b9a79623)
- [GitHub](https://github.com/RafaBassDev)
- [Behance](https://www.behance.net/santosrafael)
- [E-mail](mailto:rafabass.dev@gmail.com)
- [Portfólio](https://rafael-santos-portfolio-eta.vercel.app/)

---

Designer → Developer.

Design e desenvolvimento como áreas complementares.