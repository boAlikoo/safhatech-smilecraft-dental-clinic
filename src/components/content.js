// Small content helpers shared by the SMILECRAFT components (presentation only).

// Collects numbered locale keys (e.g. faq1Q/faq1A, faq2Q/faq2A ...) so editors can add or
// remove entries in en.json and ar.json without touching components. Numbering must be continuous.
export function numbered(t, make) {
  const items = [];
  for (let n = 1; t[make(n)[0]]; n += 1) items.push(make(n).map((key) => t[key]));
  return items;
}

// Short area label for compact places such as the hero tag: the last two parts of
// business.address (e.g. "Mar Mikhael, Beirut"), so the location is only edited in business.json.
export function areaLabel(business, lang) {
  return business.address[lang].split(/\s*[,،]\s*/).slice(-2).join(lang === 'ar' ? '، ' : ', ');
}
