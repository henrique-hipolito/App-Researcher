import { fileURLToPath } from 'node:url';

// Escopo da coleta. Amplie aos poucos.
export const COUNTRIES = ['us', 'br'];

export const GENRES = {
  6015: 'Finanças',
  6013: 'Saúde e fitness',
  6017: 'Educação',
  6007: 'Produtividade',
  6012: 'Estilo de vida',
};

// Feed RSS legado da Apple. Devolve no máximo 100 itens por lista.
export const LISTS = {
  free: 'topfreeapplications',
  paid: 'toppaidapplications',
  grossing: 'topgrossingapplications',
};

export const LIMIT = 100;

// Intervalo entre requisições (ms). A Apple não publica limites; ficamos conservadores.
export const REQUEST_DELAY_MS = Number(process.env.REQUEST_DELAY_MS ?? 1500);

export const DB_PATH = fileURLToPath(new URL('../data/app-researcher.db', import.meta.url));
