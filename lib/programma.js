// lib/programma.js — colonna «In the programme» sulle note del Lab
// (21/12/2026), registrato da .eleventy.js. Stesso impianto della colonna
// «Letture pertinenti» dei saggi italiani, ma pesca nel lato ricerca:
// - i claim che la nota usa (usedIn) o da cui nasce (src), poi quelli che
//   condividono i loro concetti;
// - le schede dei Readings che citano quei claim o quei concetti;
// - i concetti inglesi.
// Ripiego per le note senza claim: i concetti il cui nome compare nel testo.
// Soglia: almeno due voci fra claim e Readings, altrimenti niente colonna.
module.exports = function(eleventyConfig) {
  let CP = null, RD = null;
  eleventyConfig.on("eleventy.before", function() { CP = null; RD = null; });
  function dati() {
    if (!CP) {
      CP = require("../src/_data/claimPages.js");
      RD = require("../src/_data/readings.js");
    }
    return { CP: CP, RD: RD };
  }
  function breve(s) {
    let t = String(s || "").split(/(?<=[.!?])\s/)[0];
    if (t.length > 120) t = t.slice(0, 118).replace(/\s+\S*$/, "") + "…";
    return t;
  }
  eleventyConfig.addFilter("inProgramma", function(url, testo) {
    const d = dati(), claims = d.CP.claims, concetti = d.CP.concepts;
    const diretti = claims.filter(function(c) { return c.src === url || (c.usedIn || []).indexOf(url) >= 0; });
    const chiavi = new Set();
    diretti.forEach(function(c) { (c.concepts || []).forEach(function(k) { chiavi.add(k); }); });
    if (!diretti.length) {
      const t = String(testo || "").replace(/<[^>]+>/g, " ").toLowerCase();
      concetti.forEach(function(k) { if (k.en && k.en.length > 4 && t.indexOf(k.en.toLowerCase()) >= 0) chiavi.add(k.key); });
    }
    const vicini = claims.filter(function(c) { return diretti.indexOf(c) < 0; })
      .map(function(c) { return { c: c, s: (c.concepts || []).filter(function(k) { return chiavi.has(k); }).length }; })
      .filter(function(x) { return x.s; })
      .sort(function(a, b) { return b.s - a.s || b.c.w - a.c.w; })
      .map(function(x) { return x.c; });
    const scelti = diretti.concat(vicini).slice(0, 3).map(function(c) { return { n: c.n, url: c.url, gist: breve(c.gist) }; });
    const rd = new Map();
    scelti.forEach(function(c) { const x = d.RD.cardByClaim[c.n]; if (x) rd.set(x.url, x); });
    chiavi.forEach(function(k) { (d.RD.cardsByConcept[k] || []).forEach(function(x) { if (!rd.has(x.url)) rd.set(x.url, x); }); });
    const readings = Array.from(rd.values()).slice(0, 2);
    if (scelti.length + readings.length < 2) return null;
    return {
      claims: scelti,
      readings: readings,
      concepts: concetti.filter(function(k) { return chiavi.has(k.key); }).slice(0, 6).map(function(k) { return { en: k.en, url: k.url }; })
    };
  });
};
