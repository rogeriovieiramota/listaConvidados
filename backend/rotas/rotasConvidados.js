import { Router } from 'express';
import { consultarConvidados } from '../controladores/controladorConvidados.js';
export const rotasConvidados = Router();
rotasConvidados.get('/convidados', consultarConvidados);
