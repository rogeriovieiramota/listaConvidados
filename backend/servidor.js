import express from 'express';
import { criarTabelaConvidados } from './banco/criarTabelaConvidados.js';
import { inserirConvidadosIniciais } from './repositorios/repositorioConvidados.js';
import { rotasConvidados } from './rotas/rotasConvidados.js';
criarTabelaConvidados();
inserirConvidadosIniciais();
const aplicacao = express();
aplicacao.use('/api', rotasConvidados);
aplicacao.listen(3001, '127.0.0.1', () => console.log('Backend iniciado na porta 3001'));
