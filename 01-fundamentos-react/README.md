# Entregavel 01 | Fundamentos de React

## Objetivo

Aplicar os fundamentos do React, incluindo
componentizacao, propriedades e renderizacao declarativa.

## Tecnologias

- React
- TypeScript
- Vite

## Requisitos implementados

- Projeto React criado com Vite.
- Componentes funcionais App, Header, Footer e Card.
- React Fragment no componente App.
- Comunicacao entre componentes por props.
- Componente Lista recebendo um array de strings.
- Renderizacao de listas com ul, li, map e key.

## Arquivos principais

- src/App.tsx
- src/components/Header.tsx
- src/components/Footer.tsx
- src/components/Card.tsx
- src/components/Lista.tsx

## Reflexao academica

### Programacao imperativa e declarativa

Na abordagem imperativa, descrevemos diretamente
as etapas necessarias para modificar a interface.

Na abordagem declarativa, descrevemos como a
interface deve ser apresentada com base nos dados
e estados disponiveis.

O React utiliza a abordagem declarativa,
facilitando a organizacao e a manutencao do codigo.

### Virtual DOM

O Virtual DOM representa a estrutura da interface
em memoria, permitindo ao React comparar as
alteracoes e atualizar o DOM real quando necessario.

A componentizacao tambem possibilita reutilizar
estruturas e reduzir duplicacoes de codigo.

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
