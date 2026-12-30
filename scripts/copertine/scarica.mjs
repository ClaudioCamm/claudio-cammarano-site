// Scarica le copertine che mancano: Frontespizio (src/_data/copertine.js → src/images/copertine/)
// e copertine di Controluce (immagine.copertina in src/_data/opere.js → src/images/controluce/).
// Uso, dalla cartella del sito:  node scripts/copertine/scarica.mjs   (--tutte per riscaricare)
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const TUTTE = process.argv.includes("--tutte");
const UA = "claudiocammarano.com copertine (https://claudiocammarano.com/colophon/)";
const lavori = [];
const cop = require(path.join(root, "src/_data/copertine.js"));
for (const [nome, c] of Object.entries(cop)) if (c.scarica) lavori.push({ nome, url: c.scarica, dest: path.join(root, "src/images/copertine", c.file) });
for (const o of require(path.join(root, "src/_data/opere.js"))) {
  const c = o.immagine && o.immagine.copertina;
  if (c && c.scarica) lavori.push({ nome: o.id, url: c.scarica, dest: path.join(root, "src/images/controluce", c.file) });
}
for (const l of lavori) {
  if (fs.existsSync(l.dest) && !TUTTE) continue;
  try {
    const r = await fetch(l.url, { headers: { "User-Agent": UA }, redirect: "follow" });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length < 2000) throw new Error("file troppo piccolo (" + buf.length + " byte): forse non è un'immagine");
    fs.mkdirSync(path.dirname(l.dest), { recursive: true });
    fs.writeFileSync(l.dest, buf);
    console.log("✓ " + l.nome + " → " + path.relative(root, l.dest));
  } catch (e) { console.log("✗ " + l.nome + ": " + e.message); }
  await new Promise(r => setTimeout(r, 1500));
}
console.log("Fatto. Aggiungi al commit: git add src/images/copertine src/images/controluce");
