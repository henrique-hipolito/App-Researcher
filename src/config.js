import { fileURLToPath } from 'node:url';

// Escopo da coleta. Amplie aos poucos.
export const COUNTRIES = ['us', 'br'];

// Ids confirmados no feed em 15/12/2026. Ficam de fora: Jogos (6014), Para desenvolvedores (6026)
// e as obsoletas ou sem lista própria (6021, 6022, 6025, 6061).
export const GENRES = {
  6000: 'Negócios',
  6002: 'Utilidades',
  6003: 'Viagem',
  6004: 'Esportes',
  6006: 'Referência',
  6007: 'Produtividade',
  6008: 'Foto e vídeo',
  6010: 'Navegação',
  6011: 'Música',
  6012: 'Estilo de vida',
  6013: 'Saúde e fitness',
  6015: 'Finanças',
  6016: 'Entretenimento',
  6017: 'Educação',
  6018: 'Livros',
  6020: 'Medicina',
  6023: 'Comida e bebida',
  6024: 'Compras',
  6027: 'Design gráfico',
  // Menor prioridade na análise.
  6001: 'Tempo',
  6005: 'Redes sociais',
  6009: 'Notícias',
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
