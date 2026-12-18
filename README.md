# listaConvidados

MVP React + Express + SQLite em memória, para Windows 11 e Node.js 22.15.1.

## Como executar

1. Extraia o ZIP.
2. Abra um terminal PowerShell na pasta `listaConvidados/backend` e execute:
   ```powershell
   npm install
   npm run iniciar
   ```
3. Abra outro terminal PowerShell na pasta `listaConvidados/frontend` e execute:
   ```powershell
   npm install
   npm run desenvolver
   ```
4. Abra [a tela local](http://127.0.0.1:5173) no navegador.

O frontend usa a porta 5173 e encaminha `/api` ao backend na porta 3001.

## Dados

Quatro convidados de demonstração são inseridos ao iniciar o backend. Documentos fictícios são armazenados no banco e mascarados na tela. A data e hora são armazenadas como texto ISO local para preservar o horário apresentado. Os dados são perdidos ao encerrar o backend.

## Escopo

Somente listagem, sem cadastro, edição, exclusão ou testes unitários. Cada registro é precedido por uma linha vazia e há uma linha vazia ao final. Em telas pequenas, a tabela possui rolagem horizontal.

## Observação

O módulo `node:sqlite` da versão informada do Node.js ainda é experimental e pode apresentar aviso no terminal.
# listaConvidados
