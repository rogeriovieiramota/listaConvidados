import { conexaoBanco } from './conexaoBanco.js';
export function criarTabelaConvidados() { conexaoBanco.exec(`CREATE TABLE IF NOT EXISTS convidados (ID INTEGER PRIMARY KEY AUTOINCREMENT, NOME TEXT NOT NULL, DOCUMENTOCPF TEXT, TIPODOCUMENTO TEXT, DATAHORACONFIRMACAO TEXT, EMAIL TEXT);`); }
