# Entregavel 02 | Tailwind CSS e Design System

## Objetivo

Construir componentes reutilizaveis e estilizados
com Tailwind CSS, mantendo a consistencia visual.

## Tecnologias

- React
- TypeScript
- Tailwind CSS 4
- Vite

## Requisitos implementados

- Configuracao do Tailwind CSS.
- Definicao dos caminhos de conteudo do projeto.
- Button com variantes primary e secondary.
- Badge com variantes visuais.
- Input com estados default e error.
- Card estilizado com Tailwind CSS.
- Alert com variantes success, error e warning.
- Variantes controladas por props.
- Interface responsiva.

## Arquivos principais

- tailwind.config.cjs
- src/index.css
- src/components/Button.tsx
- src/components/Badge.tsx
- src/components/Input.tsx
- src/components/Card.tsx
- src/components/Alert.tsx

## Reflexao academica

O Tailwind CSS permite estilizar interfaces
atraves de classes utilitarias, proporcionando
agilidade e consistencia visual.

Entre suas vantagens, destacam-se a reutilizacao
de padroes e a facilidade de aplicar responsividade.

Entre as desvantagens, destacam-se a curva de
aprendizado e o acumulo de classes no JSX.

O CSS convencional oferece maior separacao entre
estrutura e apresentacao, mas exige organizacao
para evitar repeticoes e conflitos.

Neste projeto, utilizei ambas as abordagens,
preservando a identidade visual do portfolio.

Foi utilizada a versao 4 do Tailwind CSS, com
configuracao complementar por meio do arquivo
tailwind.config.cjs e da diretiva @config.

## Como executar

No terminal, dentro da pasta deste entregavel:

    npm install
    npm run dev

Acesse o endereco informado pelo Vite.

## Validacao tecnica

    npm run lint
    npx tsc --noEmit
    npm run build

## Observacao

Este entregavel utiliza uma copia da versao integrada
do portfolio, destacando os requisitos academicos
correspondentes a esta atividade.

## Autor

Rafael Santos

Analise e Desenvolvimento de Sistemas - Universidade CEUMA

2026
