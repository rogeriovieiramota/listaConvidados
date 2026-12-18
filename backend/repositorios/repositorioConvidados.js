import { conexaoBanco } from '../banco/conexaoBanco.js';
import { convidadosIniciais } from '../dados/convidadosIniciais.js';
export function inserirConvidadosIniciais() { const inserir = conexaoBanco.prepare('INSERT INTO convidados (NOME, DOCUMENTOCPF, TIPODOCUMENTO, DATAHORACONFIRMACAO, EMAIL) VALUES (?, ?, ?, ?, ?)'); for (const convidado of convidadosIniciais) inserir.run(convidado.NOME, convidado.DOCUMENTOCPF, convidado.TIPODOCUMENTO, convidado.DATAHORACONFIRMACAO, convidado.EMAIL); }
export function listarConvidados() { return conexaoBanco.prepare('SELECT ID, NOME, DOCUMENTOCPF, TIPODOCUMENTO, DATAHORACONFIRMACAO, EMAIL FROM convidados ORDER BY ID').all(); }
