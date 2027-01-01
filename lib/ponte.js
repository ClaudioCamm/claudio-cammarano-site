// lib/ponte.js — calcola il ponte indice italiano ↔ ricerca a ogni build.
const P = require("../src/_data/ponte.js");
const L = require("../src/_data/claimLayers.js");
const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
let cache = null;
function calcola() {
  if (cache) return cache;
  delete require.cache[require.resolve("../src/_data/readings.js")];
  const R = require("../src/_data/readings.js");
  const CI = require("../src/_data/conceptsIndex.js");
  const voci = Array.isArray(CI) ? CI : Object.values(CI);
  const cards = Object.fromEntries((R.cards || []).map(c => [c.slug, c]));
  const libri = new Map();
  R.groups.forEach(g => Object.keys(g).forEach(k => Array.isArray(g[k]) && g[k].forEach(x => {
    if (x && x.slug && !libri.has(x.slug)) libri.set(x.slug, Object.assign({}, x, { shelf: g.key, shelfEn: g.en }));
  })));
  const candidati = [];
  voci.filter(v => v.type === "persona").forEach(v => {
    const [l, f] = v.name.split(",").map(s => s && s.trim());
    libri.forEach(b => { if ((b.authors || []).slice(0, 3).some(a => norm(a.last) === norm(l) && (!f || !a.first || norm(a.first)[0] === norm(f)[0]))) candidati.push({ voce: v.name, slug: b.slug }); });
  });
  voci.filter(v => v.type === "testo").forEach(v => {
    const n = norm(v.name);
    libri.forEach(b => { const t = norm(b.title), te = norm(b.title_en); if ((t && (t === n || t.startsWith(n + ":") || t.startsWith(n))) || (te && te.startsWith(n))) candidati.push({ voce: v.name, slug: b.slug }); });
  });
  const conf = new Set(P.confermati), escl = new Set(P.esclusi);
  const stato = c => conf.has(c.voce + "|" + c.slug) ? "confermato" : escl.has(c.voce + "|" + c.slug) ? "escluso" : "da confermare";
  candidati.forEach(c => { c.stato = stato(c); const b = libri.get(c.slug), cd = cards[c.slug];
    c.titolo = (cd && cd.display) || b.title; c.autore = (b.authors || []).slice(0, 2).map(a => a.last).join(", ") + ((b.authors || []).length > 2 ? " et al." : "");
    c.anno = b.year; c.url = cd ? "/en/claims/readings/" + c.slug + "/" : "/en/claims/readings/#" + b.shelf; c.scheda = !!cd; });
  const CO = Object.fromEntries(L.CONCEPTS.map(c => [c.key, c]));
  cache = { candidati, CO, voci: new Set(voci.map(v => v.name)) };
  return cache;
}
module.exports = function (cfg) {
  cfg.on("eleventy.before", () => { cache = null; });
  // Per una voce italiana: concetti della ricerca e Readings confermati.
  cfg.addFilter("ponteVoce", function (nome) {
    const { candidati, CO } = calcola();
    const concetti = P.concetti.filter(r => r.it === nome).map(r => ({ tipo: "concetto", rel: r.rel, en: CO[r.en].en, q: CO[r.en].question, n: (CO[r.en].claims || []).length, url: "/en/claims/" + r.en + "/" }));
    const letture = candidati.filter(c => c.voce === nome && c.stato === "confermato");
    return { concetti, letture };
  });
  // Lato inglese: le voci italiane di un concetto della ricerca o di un Reading.
  cfg.addFilter("ponteEn", function (key) {
    const { candidati } = calcola();
    const daConcetto = P.concetti.filter(r => r.en === key).map(r => ({ it: r.it, rel: r.rel }));
    const daLettura = candidati.filter(c => c.slug === key && c.stato === "confermato").map(c => ({ it: c.voce, rel: "author or title" }));
    return daConcetto.concat(daLettura);
  });
};
module.exports.calcola = calcola;
