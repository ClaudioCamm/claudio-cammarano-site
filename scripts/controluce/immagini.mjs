// Controluce — immagini delle opere da Wikimedia Commons, con licenza verificata.
//
//   node scripts/controluce/immagini.mjs          scarica quelle mancanti
//   node scripts/controluce/immagini.mjs --tutte  riverifica e riscarica tutto
//
// Per ogni opera con `immagine: { commons: "File:…" }` in src/_data/opere.js:
// chiede a Commons licenza, autore e indirizzo; se la licenza è nell'elenco
// chiuso (pubblico dominio, CC0, CC BY, CC BY-SA) scarica una copia larga
// 1200 px in src/images/controluce/<id>.jpg e scrive i crediti, con la data
// della verifica, in src/_data/controluceImmagini.json. Altrimenti la scarta e
// lo dice: l'opera resta senza immagine. Nessuna eccezione manuale.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const opere = require(path.join(ROOT, "src/_data/opere.js"));
const DATI = path.join(ROOT, "src/_data/controluceImmagini.json");
const DIR = path.join(ROOT, "src/images/controluce");
const TUTTE = process.argv.includes("--tutte");
const UA = "claudiocammarano.com Controluce (claudio@claudiocammarano.com)";

const AMMESSE = [
  /^public domain/i, /^pd\b/i, /^cc0/i,
  /^cc by \d(\.\d)?/i, /^cc by-sa \d(\.\d)?/i
];
const ESCLUSE = /\bnc\b|\bnd\b|non-commercial|noderivs|fair use|non-free/i;

const testo = html => String(html || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

async function info(file) {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  u.search = new URLSearchParams({
    action: "query", format: "json", formatversion: "2",
    titles: file, prop: "imageinfo", iiprop: "url|extmetadata|size", iiurlwidth: "1200"
  });
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error("Commons " + r.status);
  const p = (await r.json()).query.pages[0];
  if (!p || p.missing || !p.imageinfo) throw new Error("file non trovato su Commons");
  return p.imageinfo[0];
}

const dati = fs.existsSync(DATI) ? JSON.parse(fs.readFileSync(DATI, "utf8")) : {};
fs.mkdirSync(DIR, { recursive: true });
const oggi = new Date().toISOString().slice(0, 10);

for (const o of opere) {
  const file = o.immagine && o.immagine.commons;
  if (!file) { delete dati[o.id]; continue; }
  if (dati[o.id] && dati[o.id].commons === file && !TUTTE) continue;
  try {
    const ii = await info(file);
    const m = ii.extmetadata || {};
    const licenza = testo(m.LicenseShortName && m.LicenseShortName.value);
    if (!AMMESSE.some(re => re.test(licenza)) || ESCLUSE.test(licenza)) {
      console.log(`✗ ${o.id}: licenza «${licenza || "assente"}» fuori elenco, scartata`);
      delete dati[o.id];
      continue;
    }
    const r = await fetch(ii.thumburl || ii.url, { headers: { "User-Agent": UA } });
    if (!r.ok) throw new Error("download " + r.status);
    const dest = path.join(DIR, o.id + ".jpg");
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    dati[o.id] = {
      commons: file,
      src: "/images/controluce/" + o.id + ".jpg",
      w: ii.thumbwidth || ii.width, h: ii.thumbheight || ii.height,
      autore: testo(m.Artist && m.Artist.value) || "autore non indicato",
      licenza: licenza,
      licenzaUrl: (m.LicenseUrl && m.LicenseUrl.value) || ii.descriptionurl,
      fonte: ii.descriptionurl,
      verificata: oggi
    };
    console.log(`✓ ${o.id}: ${licenza}, ${dati[o.id].autore}`);
  } catch (e) {
    console.log(`✗ ${o.id}: ${e.message}`);
  }
}

fs.writeFileSync(DATI, JSON.stringify(dati, null, 2) + "\n");
console.log("Crediti in src/_data/controluceImmagini.json");
