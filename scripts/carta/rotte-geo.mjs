// Dati geografici fissi delle rotte (catene e serie, 20/12/2026):
// - centri: un punto [lon, lat] per ogni Stato e regione di geoPaesi.json
//   (baricentro del poligono piu' grande: l'Alaska non sposta gli Stati Uniti);
// - europa: i confini per il riquadro ingrandito della carta della catena
//   (Lambert azimutale equivalente centrata su [10, 48], 300x300).
// Si lancia solo quando cambia geoPaesi.json:
//   npm i --no-save d3-geo topojson-client world-atlas
//   node scripts/carta/rotte-geo.mjs
import * as d3 from "d3-geo";
import { feature } from "topojson-client";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const topo = require("world-atlas/countries-110m.json");
const paesi = JSON.parse(fs.readFileSync(new URL("../../src/_data/geoPaesi.json", import.meta.url)));
const feats = Object.fromEntries(feature(topo, topo.objects.countries).features.map(f => [f.id, f]));
// Correzioni a mano: Stati minuscoli assenti dalla 110M e grandi Stati il cui
// baricentro cadrebbe fuori dal territorio abitato che il sito intende.
const FISSI = { "Città del Vaticano": [12.45, 41.9], "Palestina": [35.2, 31.9], "Malta": [14.4, 35.9], "Lussemburgo": [6.13, 49.61],
  "Stati Uniti": [-98, 39], "Russia": [45, 56], "Canada": [-100, 56], "Francia": [2.5, 46.5], "Nuova Zelanda": [172, -41],
  "UE": [10, 49], "Africa subsahariana": [22, 2] };
function centro(f) {
  let g = f.geometry;
  if (g.type === "MultiPolygon") {
    let best = null, a = 0;
    g.coordinates.forEach(p => { const ar = d3.geoArea({ type: "Polygon", coordinates: p }); if (ar > a) { a = ar; best = p; } });
    g = { type: "Polygon", coordinates: best };
  }
  return d3.geoCentroid(g).map(x => +x.toFixed(2));
}
const centri = {};
for (const [nome, iso] of Object.entries(paesi.stati)) centri[nome] = FISSI[nome] || (feats[iso] ? centro(feats[iso]) : null);
for (const nome of Object.keys(paesi.regioni)) centri[nome] = FISSI[nome] || null;
const mancanti = Object.keys(centri).filter(k => !centri[k]);
if (mancanti.length) console.warn("senza centro:", mancanti.join(", "));
// riquadro Europa
const pe = d3.geoAzimuthalEqualArea().rotate([-10, -48]).scale(900).translate([150, 150]).clipExtent([[0, 0], [300, 300]]);
const pathE = d3.geoPath(pe).digits(1);
const europa = {};
for (const [iso, f] of Object.entries(feats)) { const d = pathE(f); if (d) europa[iso] = d; }
fs.writeFileSync(new URL("../../src/_data/rotteGeo.json", import.meta.url), JSON.stringify({
  _nota: "Generato da scripts/carta/rotte-geo.mjs. Non modificare a mano.",
  centri, europa: { centro: [10, 48], scala: 900, lato: 300, paesi: europa }
}));
console.log("centri:", Object.keys(centri).length, "europa:", Object.keys(europa).length);
