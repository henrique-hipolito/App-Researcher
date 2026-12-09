import { REQUEST_DELAY_MS } from './config.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;

// GET JSON com intervalo mínimo entre chamadas e novas tentativas com espera crescente.
export async function getJson(url, { retries = 4 } = {}) {
  for (let attempt = 0; ; attempt++) {
    const wait = last + REQUEST_DELAY_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'app-researcher/0.1' } });
      if (res.ok) return await res.json();
      const retriable = res.status === 429 || res.status >= 500;
      if (!retriable || attempt >= retries) throw new Error(`HTTP ${res.status} em ${url}`);
    } catch (err) {
      if (attempt >= retries) throw err;
    }
    await sleep(2000 * 2 ** attempt);
  }
}

export function rankingUrl(country, list, genreId, limit) {
  return `https://itunes.apple.com/${country}/rss/${list}/limit=${limit}/genre=${genreId}/json`;
}

// Converte um item do feed RSS em um objeto simples.
export function parseRankingEntry(entry, position) {
  return {
    position,
    appId: entry.id.attributes['im:id'],
    name: entry['im:name'].label,
    artist: entry['im:artist']?.label ?? null,
    price: Number(entry['im:price']?.attributes?.amount ?? 0),
    currency: entry['im:price']?.attributes?.currency ?? null,
    category: entry.category?.attributes?.label ?? null,
    releaseDate: entry['im:releaseDate']?.label ?? null,
  };
}
