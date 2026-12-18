import { DatabaseSync } from 'node:sqlite';
export const conexaoBanco = new DatabaseSync(':memory:');
