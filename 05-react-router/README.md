# Entregavel 05 | React Router e SPA

## Objetivo

Implementar uma Single Page Application com
navegacao entre paginas e rotas dinamicas.

## Tecnologias

- React
- TypeScript
- React Router DOM
- Tailwind CSS
- Vite

## Requisitos implementados

- BrowserRouter, Routes e Route.
- Navegacao interna sem recarregamento completo.
- Quatro paginas com rotas independentes.
- Menu responsivo.
- NavLink com identificacao da rota ativa.
- Layout compartilhado com Outlet.
- Rota dinamica com useParams.
- Exibicao do identificador do projeto.

## Rotas

| Pagina | Endereco |
|---|---|
| Home | / |
| About | /about |
| Projects | /projects |
| Detalhes do ARARA | /projects/arara |

## Arquivos principais

- src/App.tsx
- src/components/Layout.tsx
- src/components/Header.tsx
- src/components/Footer.tsx
- src/pages/

## Reflexao academica

Em aplicacoes web tradicionais, a navegacao
normalmente exige novas requisicoes de documentos
HTML ao servidor.

Em uma SPA, a interface pode ser atualizada
dinamicamente sem recarregar todo o documento.

O React Router facilita a organizacao das rotas
e permite preservar estruturas compartilhadas,
como cabecalho e rodape.

O useParams possibilita capturar parametros
dinamicos presentes na URL, enquanto o NavLink
permite identificar a rota ativa.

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
