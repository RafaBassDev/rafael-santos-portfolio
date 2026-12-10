# Entregavel 06 | Consumo de API Publica

## Objetivo

Consumir dados de uma API externa, utilizando
requisicoes assincronas e gerenciamento de estados.

## API utilizada

GitHub REST API.

A aplicacao consulta os repositorios publicos
da conta RafaBassDev.

## Endpoints

    GET /users/RafaBassDev/repos
    GET /repos/RafaBassDev/{repository}

## Requisitos implementados

- Requisicoes utilizando fetch e async/await.
- Carregamento inicial com useEffect.
- Gerenciamento de estados com useState.
- Formulario de busca de repositorios.
- Estado de carregamento.
- Estado de sucesso.
- Tratamento de erros.
- Tratamento de resultados inexistentes e HTTP 404.
- Renderizacao dinamica de cards.
- Limpeza da busca.
- Validacao de campos vazios.

## Arquivos principais

- src/services/api.ts
- src/hooks/useRepositories.ts
- src/components/GitHubRepositories.tsx
- src/components/RepositoryCard.tsx
- src/pages/Projects.tsx

## Como testar

Acesse a pagina Projects e localize a secao
de repositorios do GitHub.

A busca utiliza o nome exato do repositorio.

As consultas publicas nao exigem autenticacao,
mas estao sujeitas aos limites da API.

## Reflexao academica

O useEffect permite sincronizar componentes
com sistemas externos quando suas dependencias
sao alteradas.

Os eventos respondem diretamente as interacoes
do usuario, como o envio de um formulario.

Neste projeto, o useEffect realiza as consultas,
enquanto os eventos do formulario alteram
o estado que dispara novas buscas.

O try/catch permite tratar falhas assincronas.
A propriedade response.ok verifica se a resposta
HTTP foi bem-sucedida e response.status permite
identificar situacoes especificas, como o erro 404.

Os estados visuais de loading, success, error
e empty proporcionam feedback ao usuario.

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
