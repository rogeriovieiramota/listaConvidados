import { listarConvidados } from '../repositorios/repositorioConvidados.js';
export function consultarConvidados(requisicao, resposta) { try { resposta.json(listarConvidados()); } catch (erro) { console.error(erro); resposta.status(500).json({ mensagem: 'Erro ao consultar convidados.' }); } }
