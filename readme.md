# Processo Rápido API Teste

API desenvolvida em processe seletivo para vaga de Desenvolvedor Full Stack Sênior.

## Requisitos

Para desenvolvimento é necessário apenas o nodejs junto com o npm instalado globalmente em seu ambiente.

## Tecnologias Usadas

Tecnologias e frameworks usados no projeto: Node.js, Express.js, Zod, Prisma, MongoDB.

## Instalação

git clone <url-do-repositório>

cd teste-back-processo-rapido

Criar um arquivo .env a partir de uma copia do .env.example e configurar as variáveis de ambiente corretamente, projeto já segue com um exemplo.

As variáveis são: (PORT, DATABASE_URL).

Instalar as dependências
`npm install`

Gerar o prisma client
`npx prisma generate`

## Rodar a aplicação

`npm run dev`

## Contrato de API

Os contratos de API ficam em: `/restClient`.

Pode ser utilizado através do plugin REST Client ou utilizar um programa externo como o Postman.