// Regras da seleção automática. Tudo o que é julgamento fica aqui, à vista, para poder ser contestado e ajustado.

// Quantos apps cada frente leva, e o máximo por categoria (garante amplitude).
export const QUOTAS = {
  A: { total: 100, perGenre: 8 },
  B: { total: 70, perGenre: 6 },
  C: { total: 80, perGenre: 8 },
};

// Categorias com menos prioridade na spec: levam no máximo 3 apps por frente.
export const LOW_PRIORITY_GENRES = ['Weather', 'Social Networking', 'News'];
export const LOW_PRIORITY_MAX = 3;

// Empresas gigantes, fora do escopo (spec, "As quatro frentes"). Comparadas com o nome do desenvolvedor.
export const GIANTS = /^(google|meta platforms|instagram|whatsapp|facebook|microsoft|apple|amzn|amazon|bytedance|tiktok|netflix|spotify|disney|x corp|openai|anthropic|adobe|uber tech|linkedin|snap|pinterest|reddit|telegram|discord|wechat|tencent|paypal|samsung|sony|playstation|valve|roblox|canva|intuit|match group|tinder|bumble|mercadolibre|shopee|nintendo|duolingo|zoom|dropbox|yahoo|twitch|garmin|fitbit|strava|perplexity|deepseek|x\.?ai\b|life360|duckduckgo|duck duck go|ancestry|grammarly)/i;

// O app é a fachada de um serviço, aparelho, catálogo ou rede. Quem reclama, reclama do serviço,
// e um desenvolvedor sozinho não compete com isso. Vale a primeira regra que casar.
// where 'name' = nome e desenvolvedor; 'text' = também o início da descrição. A descrição engana
// (um app de orçamento cita "banco"), então 'text' só é usado dentro de categorias definidas em genres.
// Atenção: \b do JavaScript não entende acentos, por isso "ao vivo" e afins usam espaços.
export const EXCLUSIONS = [
  { reason: 'notícias', genres: ['News'] },
  { reason: 'governo', where: 'name', re: /gov\.?br|servicos e informacoes do brasil|prefeitura|minist[ée]rio|companhia de tecnologia|conselho federal|colegio notarial|caixa econ[ôo]mica|serpro|dataprev|\b(city|state|department) of\b/i },
  { reason: 'banco ou crédito', where: 'name', re: /\bbanco\b|\bbank\b|bradesco|ita[úu]\b|santander|nubank|picpay|serasa|experian|credit (score|sesame|union)|build credit|cart[ãa]o (de cr[ée]dito|magalu)|empr[ée]stimo|loans?\b|cash advance|crypto|cripto|bitcoin|webull|uphold|revolut|\bsling money|asaas|\bspc\b|norton (360|vpn|identity)|mcafee|kaspersky|avast|malwarebytes|\baura\b/i },
  { reason: 'banco ou crédito', where: 'text', genres: ['Finance'], re: /member fdic|empr[ée]stimo pessoal|abra sua conta|conta digital|invest in stocks|trade stocks|brokerage account/i },
  { reason: 'plano de saúde ou clínica', where: 'name', re: /sa[úu]de s\.?a|hapvida|unimed|\bamil\b|laborat[óo]rio|benefici[áa]rio|weightwatchers|\bww\b/i },
  { reason: 'transporte, viagem ou locadora', where: 'name', re: /airlines|linhas a[ée]reas|aluguel de carros|[ôo]nibus|bilhete|moovit|cittamobi|\btransit\b|localiza\b|turbi\b/i },
  { reason: 'varejo, restaurante ou marketplace', where: 'name', re: /supermercado|atacad|farm[áa]cia|drogari|steakhouse|coffee meets|walmart|marketplace|offerup|carfax|\bnatura\b|getninjas|vagas de emprego|infojobs|udemy|patreon/i },
  { reason: 'telefonia, internet ou VPN', where: 'name', re: /at&t|verizon|t-mobile|xfinity|comcast|\bvivo:|\beero\b|textnow|second phone|2nd (phone|line|number)|n[úu]mero (virtual|de telefone|para wa)|burner|2number|\bvpn\b/i },
  { reason: 'aparelho conectado', where: 'name', re: /\bsmart ?watch|c[âa]mera de seguran|security camera|home security|home monitor|baby monitor|smart home|\bwyze|eufy|tapo\b|kasa\b|sonos|cricut|frameo|hatch sleep|hume health|backbone|owlet|米家|intelbras|veryfit|pulsetto|alexa|camtro|find air/i },
  { reason: 'aparelho conectado', where: 'text', genres: ['Lifestyle', 'Health & Fitness', 'Utilities', 'Photo & Video', 'Sports', 'Entertainment'], re: /security camera|c[âa]meras? de segurança|smart home|works with your .{0,20}(watch|ring|scale|band)|smart ?band|wi-?fi camera/i },
  { reason: 'streaming, transmissão ou mídia', where: 'name', re: /streaming|stream tv|live tv|live sports|tv shows|filmes|dramas?\b|dramabox|reelshort|r[áa]dio\b|radio\b|podcast|ao vivo|jornal|starz|hallmark|zeus network|looke|kwai|tidal|audiomack|deezer|nugs|hbo|pluto tv|globoplay|premiere|combate|peloton|fox one|\bvix\b|hidive|shahid|cowboy\+|soundcloud/i },
  { reason: 'streaming, transmissão ou mídia', where: 'text', genres: ['Entertainment', 'Music', 'Sports'], re: /watch live|live games|stream (live|thousands|movies|hit)|assista (a|ao|aos|às) |filmes e s[ée]ries|original series|live audio|breaking news/i },
  { reason: 'liga ou clube', where: 'name', re: /\b(mlb|nfl|nba|nhl|ufc|espn|f1|premier league)\b|sccp|flamengo|palmeiras/i },
  { reason: 'catálogo de livros, histórias ou quadrinhos', where: 'name', re: /novel|manga|mang[áa]|webtoon|comics|quadrinho|audiobook|audiolivro|\be-?books?\b|hist[óo]rias (interativas|ganham)|playable anime|create your story|wattpad|readmio|galatea|小说|读书/i },
  { reason: 'catálogo de livros, histórias ou quadrinhos', where: 'text', genres: ['Book'], re: /webnovel|web novel|romance|manga|mang[áa]|comics|million (of )?(books|stories)|milh[õo]es de (livros|hist)/i },
  { reason: 'namoro ou rede social', where: 'name', re: /dating|namoro|encontros|paquera|singles|hook ?up|\bchat now|bate-papo|fa[çc]a amigos|rednote|amigos de viagem/i },
  { reason: 'namoro ou rede social', where: 'text', genres: ['Social Networking', 'Lifestyle', 'Entertainment'], re: /dating|namoro|singles|hook ?up|meet new people|new friends|conhe[cç]a (novas )?pessoas|novas amizades|novos amigos|voice chat|live ?stream|video chat|relacionamento s[ée]rio/i },
  { reason: 'aposta', where: 'text', genres: ['Sports', 'Entertainment', 'Finance', 'Social Networking'], re: /sportsbook|casino|cassino|sports betting|\bbets?\b|apostas?\b|poker|lottery|loteria|prediction market|fantasy (football|sports)/i },
  { reason: 'IA genérica de chat, imagem ou vídeo', where: 'name', re: /chat ?bot|\bai chat|chat ai|chat (de |com )?ia\b|chaton|ai (image|photo|video|art|music|song|movie|character|girlfriend)|(foto|v[íi]deo|imagem|m[úu]sica)s?( com| de|:)? ia\b|ia (v[íi]deo|foto|imagem|art)|gerador de|manus ai|genspark|suno|runway|character ai/i },
  { reason: 'IA genérica de chat, imagem ou vídeo', where: 'text', genres: ['Photo & Video', 'Graphics & Design', 'Entertainment', 'Music'], re: /text to (image|video)|ai (image|video|music|song) generator|gerador de (imagens|v[íi]deos?|m[úu]sicas?) (com|por|de) ia|ai characters|personagens de ia/i },
];

// Casos que nenhuma regra geral pega bem. Excluídos à mão, com motivo.
export const MANUAL_EXCLUSIONS = {
  // id: motivo. Preencher com parcimônia.
};

// Nichos com muitos clones. Cada um leva no máximo NICHE_MAX apps do lado brasileiro (frente A) e o mesmo do lado
// americano (B e C), para não gastar a amostra com vários apps iguais. A lista saiu da leitura da primeira versão da seleção.
export const NICHE_MAX = 3;
export const NICHES = [
  ['limpeza de fotos', /clean|limp(ar|eza|iador)|organize fotos/i],
  ['controle remoto ou espelhamento de TV', /remote (for|control)|controle remoto|screen mirror|espelhar|tv cast/i],
  ['digitalizador, PDF ou QR', /scanner.*(pdf|doc)|pdf.*scan|camscanner|iscanner|digitalizador|qr code|scaner/i],
  ['bíblia e devocional', /b[íi]bl|devocional|liturgia|glorify|^ora[çc]/i],
  ['decoração com IA', /decor|interior|home (ia|style)/i],
  ['acordo coletivo (EUA)', /settle|claim/i],
  ['cartas colecionáveis', /card scanner|cartas tcg|starsnap|collx|\btcg\b|scanner de cart/i],
  ['calorias', /calori|nutri[çc]|macro/i],
  ['fax', /\bfax/i],
  ['planejador de refeições', /meal plan|planejador de refei|planos e receitas/i],
  ['promoções e estoque', /penny|in-?stock|clearance/i],
  ['rastreio de voos', /flight|voos?\b/i],
  ['clima e radar', /weather|radar|tempo\b|storm/i],
  ['batimento e pressão', /batimento|heart|press[ãa]o arterial|pulsa[çc]/i],
  ['aprender inglês', /ingl[êe]s|english/i],
  ['gastos do veículo', /drivvo|ve[íi]culo|combust[íi]vel/i],
  ['orçamento pessoal', /budget|controle de gastos|finan[çc]as|financeir|or[çc]amento/i],
  ['rastreio de encomendas', /parcel|package|encomenda|pacotes/i],
  ['agenda para autônomos', /agenda/i],
];

// Declaração de assinatura que a Apple exige na descrição, ou menção direta a plano pago.
export const SUBSCRIPTION = /auto-?renew|subscription|assinatura|assinante|renova[çc][ãa]o autom[áa]tica|renovad[ao] automaticamente|plano (premium|pro|anual|mensal)|vers[ãa]o (premium|pro)|\b(premium|pro) (plan|version|membership)|free trial|teste gr[áa]tis/i;
