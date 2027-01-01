#!/usr/bin/env node
// Controlla il ponte indice italiano ↔ ricerca (src/_data/ponte.js).
// Errore (build ferma): una riga punta a una voce o a un concetto inesistente.
// Avviso: concetti della ricerca senza ponte; abbinamenti Reading↔voce da confermare.
const P = require("../src/_data/ponte.js");
const L = require("../src/_data/claimLayers.js");
const { calcola } = require("../lib/ponte.js");
const { candidati, voci } = calcola();
const keys = new Set(L.CONCEPTS.map(c => c.key));
const err = [];
P.concetti.forEach(r => {
  if (!keys.has(r.en)) err.push(`concetto della ricerca inesistente: "${r.en}"`);
  if (!voci.has(r.it)) err.push(`voce dell'indice inesistente: "${r.it}"`);
  if (!["corrisponde", "vicino"].includes(r.rel)) err.push(`relazione non ammessa per ${r.en} ↔ ${r.it}: "${r.rel}"`);
});
const esiste = new Set(candidati.map(c => c.voce + "|" + c.slug));
P.confermati.concat(P.esclusi).forEach(k => { if (!esiste.has(k)) err.push(`abbinamento che la build non trova più: "${k}"`); });
if (err.length) { console.error("[ponte] ✗ " + err.length + " errori:\n   - " + err.join("\n   - ")); process.exit(1); }
const coperti = new Set(P.concetti.map(r => r.en));
const scoperti = L.CONCEPTS.filter(c => !coperti.has(c.key)).map(c => c.key);
const attesa = candidati.filter(c => c.stato === "da confermare");
const conf = candidati.filter(c => c.stato === "confermato").length;
console.log(`[ponte] ✓ ${P.concetti.length} righe fra concetti, ${conf} Readings confermati, ${P.esclusi.length} esclusi.`);
if (scoperti.length) console.log(`[ponte] ⚠ concetti della ricerca senza ponte (${scoperti.length}): ${scoperti.join(", ")}`);
if (attesa.length) console.log(`[ponte] ⚠ da confermare (${attesa.length}):\n   - ` + attesa.map(c => `${c.voce} ↔ ${c.slug}`).join("\n   - "));
