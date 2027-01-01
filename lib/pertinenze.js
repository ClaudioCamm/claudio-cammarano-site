// lib/pertinenze.js — «Letture pertinenti» su Curated e voci dell'indice, con il
// ponte verso la ricerca (lib/ponte.js). Le regole sono dichiarate nel colophon.
const L = require("../src/_data/claimLayers.js");
const P = require("../src/_data/ponte.js");
const { calcola } = require("./ponte.js");
const ALIAS = require("../src/_data/curatedTagAliases.js");
function argomenti(p) {
  const out = new Set();
  [].concat(p.data.category || []).forEach(t => out.add(String(t).toLowerCase()));
  (p.data.tags || []).forEach(t => { if (t === "curated") return; const c = ALIAS[String(t).toLowerCase()]; if (c) out.add(String(c).toLowerCase()); });
  return out;
}
module.exports = function (cfg) {
  const CO = Object.fromEntries(L.CONCEPTS.map(c => [c.key, c]));
  function conceptsOf(url, idx) { return idx.filter(c => c.articles.some(a => a.url === url)).map(c => c.name); }
  function ricerca(nomi, max) {
    const { candidati, CO } = calcola(), out = [], visti = {};
    P.concetti.forEach(r => { if (nomi.includes(r.it) && !visti[r.en]) { visti[r.en] = 1; const c = CO[r.en];
      out.push({ badge: "Research · EN", en: c.en, q: c.question, url: "/en/claims/" + r.en + "/", rel: r.rel, voce: r.it, n: (c.claims || []).length }); } });
    candidati.filter(c => c.stato === "confermato" && nomi.includes(c.voce)).sort((a, b) => (b.scheda - a.scheda) || (b.anno - a.anno)).forEach(c => {
      if (visti[c.slug]) return; visti[c.slug] = 1;
      out.push({ badge: "Reading · EN", en: c.titolo, url: c.url, rel: c.autore + ", " + c.anno, voce: c.voce, lettura: true, scheda: c.scheda }); });
    return out.slice(0, max || 2);
  }
  cfg.addFilter("pertinenzeCurated", function (url, idx, writings, curated, escludi) {
    const mine = conceptsOf(url, idx), ex = new Set((escludi || []).filter(Boolean));
    const score = u => conceptsOf(u, idx).filter(n => mine.includes(n)).length;
    const saggi = writings.filter(p => !ex.has(p.url)).map(p => ({ p, s: score(p.url) })).filter(x => x.s >= 2)
      .sort((a, b) => b.s - a.s || b.p.date - a.p.date).slice(0, 2).map(x => ({ p: x.p, s: x.s }));
    const cur = curated.filter(p => p.url !== url && !ex.has(p.url)).map(p => ({ p, s: score(p.url) })).filter(x => x.s >= 2)
      .sort((a, b) => b.s - a.s || b.p.date - a.p.date).slice(0, 3).map(x => ({ p: x.p, s: x.s }));
    return { saggi, curated: cur, ricerca: ricerca(mine, 2) };
  });
  cfg.addFilter("pertinenzeConcetto", function (nome, idx, legami, writings, curated) {
    const me = idx.find(c => c.name === nome); if (!me) return {};
    const L2 = (legami || []).map(l => l.name);
    const all = writings.concat(curated);
    const byUrl = Object.fromEntries(all.map(p => [p.url, p]));
    const miei = me.articles.map(a => byUrl[a.url]).filter(Boolean);
    const cominciare = [];
    const saggio = miei.filter(p => p.url.startsWith("/writings/")).sort((a, b) => b.date - a.date)[0];
    if (saggio) cominciare.push({ p: saggio, why: "il saggio più recente" });
    const c1 = miei.filter(p => p.url.startsWith("/curated/")).map(p => ({ p, s: conceptsOf(p.url, idx).filter(n => L2.includes(n)).length }))
      .sort((a, b) => b.s - a.s || b.p.date - a.p.date)[0];
    if (c1) cominciare.push({ p: c1.p, why: c1.s ? "tocca " + c1.s + " dei suoi legami" : "il curated più recente" });
    const mieiUrl = new Set(me.articles.map(a => a.url));
    const freq = {}; miei.forEach(p => argomenti(p).forEach(t => { freq[t] = (freq[t] || 0) + 1; }));
    const arg = new Set(Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 3));
    const vicini = all.filter(p => !mieiUrl.has(p.url)).map(p => { const cs = conceptsOf(p.url, idx).filter(n => L2.includes(n)); const a = [...argomenti(p)].filter(t => arg.has(t)); return { p, cs, a }; })
      .filter(x => x.cs.length >= 2 && x.a.length >= 1 && x.cs.length / Math.max(1, conceptsOf(x.p.url, idx).length) >= 0.3).sort((a, b) => b.cs.length - a.cs.length || b.p.date - a.p.date).slice(0, 3);
    return { cominciare, vicini, ricerca: ricerca([nome], 3) };
  });
};
