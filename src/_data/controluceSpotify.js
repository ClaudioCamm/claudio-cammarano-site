// Controluce · Musica — copertina, etichetta e anno degli album, da Spotify.
//
// Alla build, per ogni opera di tipo "musica" con un indirizzo Spotify in
// src/_data/opere.js, chiede a Spotify i metadati dell'album. Le copertine non
// si copiano nel repo: si mostra quella servita da Spotify, intera, con il suo
// marchio e il link all'album (Design & Branding Guidelines di Spotify).
//
// Servono le chiavi di un'app sviluppatore Spotify (gratuita), come variabili
// d'ambiente, mai nel repo:
//   SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET
// su Netlify: Site configuration → Environment variables; in locale, nel
// terminale prima di `npx @11ty/eleventy`. Senza chiavi, o se Spotify non
// risponde, la build va avanti: i dischi restano senza copertina né link.

const opere = require("./opere.js");

const albumId = u => {
  const m = String(u || "").match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?album\/([A-Za-z0-9]+)/);
  return m ? m[1] : null;
};

async function conTimeout(url, opts, ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try { return await fetch(url, Object.assign({}, opts, { signal: c.signal })); }
  finally { clearTimeout(t); }
}

module.exports = async function () {
  const dischi = opere.filter(o => o.tipo === "musica" && albumId(o.spotify));
  if (!dischi.length) return {};
  const id = process.env.SPOTIFY_CLIENT_ID, sec = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !sec) {
    console.log("[controluce] chiavi Spotify assenti: copertine dei dischi non caricate.");
    return {};
  }
  const out = {};
  try {
    const tr = await conTimeout("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Authorization": "Basic " + Buffer.from(id + ":" + sec).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: "grant_type=client_credentials"
    }, 10000);
    if (!tr.ok) throw new Error("token " + tr.status);
    const { access_token } = await tr.json();
    for (const o of dischi) {
      try {
        const r = await conTimeout("https://api.spotify.com/v1/albums/" + albumId(o.spotify), {
          headers: { "Authorization": "Bearer " + access_token }
        }, 10000);
        if (!r.ok) throw new Error("album " + r.status);
        const a = await r.json();
        // La più piccola fra quelle di almeno 300 px: il blocco la mostra a 96.
        const imgs = (a.images || []).slice().sort((x, y) => x.width - y.width);
        const img = imgs.find(i => i.width >= 300) || imgs[imgs.length - 1];
        out[o.id] = {
          cover: img ? img.url : null,
          etichetta: a.label || null,
          anno: (a.release_date || "").slice(0, 4) || null,
          url: (a.external_urls && a.external_urls.spotify) || o.spotify
        };
      } catch (e) {
        console.log("[controluce] Spotify, " + o.id + ": " + e.message);
      }
    }
  } catch (e) {
    console.log("[controluce] Spotify non raggiungibile (" + e.message + "): dischi senza copertina.");
  }
  return out;
};
