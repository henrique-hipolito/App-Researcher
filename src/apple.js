import { REQUEST_DELAY_MS } from './config.js';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;

// GET JSON com intervalo mínimo entre chamadas e novas tentativas com espera crescente.
export async function getJson(url, { retries = 4, asText = false } = {}) {
  for (let attempt = 0; ; attempt++) {
    const wait = last + REQUEST_DELAY_MS - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'app-researcher/0.1' } });
      if (res.ok) return asText ? await res.text() : await res.json();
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

export const getText = (url) => getJson(url, { asText: true });

export function lookupUrl(ids, country) {
  return `https://itunes.apple.com/lookup?id=${ids.join(',')}&country=${country}`;
}

export function searchUrl(term, country, limit = 25) {
  return `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=${country}&entity=software&limit=${limit}`;
}

export function appPageUrl(appId, country) {
  return `https://apps.apple.com/${country}/app/id${appId}`;
}

// Lê "hasInAppPurchases" do JSON embutido na página pública. null se não encontrar.
export function parseHasIap(html) {
  const m = html.match(/"hasInAppPurchases":(true|false)/);
  return m ? m[1] === 'true' : null;
}

export function parseLookupResult(r) {
  const langs = r.languageCodesISO2A ?? [];
  return {
    appId: String(r.trackId),
    name: r.trackName,
    artist: r.artistName,
    primaryGenre: r.primaryGenreName,
    genres: (r.genres ?? []).join(', '),
    price: r.price ?? null,
    formattedPrice: r.formattedPrice ?? null,
    ratingCount: r.userRatingCount ?? 0,
    avgRating: r.averageUserRating ?? null,
    languages: langs.join(','),
    hasPortuguese: langs.includes('PT'),
    releaseDate: r.releaseDate ?? null,
    versionDate: r.currentVersionReleaseDate ?? null,
    url: r.trackViewUrl ?? null,
    description: r.description ?? null,
  };
}

export function reviewsUrl(appId, country, page) {
  return `https://itunes.apple.com/${country}/rss/customerreviews/page=${page}/id=${appId}/sortby=mostrecent/json`;
}

// O feed traz, às vezes, uma primeira entrada com os dados do app (sem nota). Ela é ignorada.
export function parseReviews(json) {
  return [].concat(json.feed?.entry ?? [])
    .filter((e) => e['im:rating'])
    .map((e) => ({
      reviewId: e.id.label,
      rating: Number(e['im:rating'].label),
      title: e.title?.label ?? null,
      content: e.content?.label ?? null,
      version: e['im:version']?.label ?? null,
      updated: e.updated?.label ?? null,
      voteSum: Number(e['im:voteSum']?.label ?? 0),
      voteCount: Number(e['im:voteCount']?.label ?? 0),
      author: e.author?.name?.label ?? null,
    }));
}
