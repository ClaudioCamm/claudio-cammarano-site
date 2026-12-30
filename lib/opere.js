// Controluce — opere accanto alle voci dell'indice (vedi /colophon/#controluce).
//
// Collection "controluce": le opere di src/_data/opere.js, validate e
// arricchite. Il colore non si sceglie: discende dal Tema della voce, che si
// ricava dagli argomenti degli articoli che la citano (lo stesso principio per
// cui in ENTIA il Tema non si assegna). Sui pareggi vale l'ordine dei temi.
//
// Le immagini delle opere vengono da src/_data/controluceImmagini.json, scritto
// da scripts/controluce/immagini.mjs dopo la verifica della licenza.
// Le copertine dei dischi arrivano da Spotify alla build: le legge il template
// da controluceSpotify (src/_data/controluceSpotify.js).
//
// Filtri: opereDi(coll, nome) per la pagina concetto e l'indice,
// controluceColore(nome).
//
// Le opere non entrano in nessun'altra collection. Peso 0 nella Geometria.

const fs = require("fs");
const path = require("path");
const opere = require("../src/_data/opere.js");
const clusters = require("../src/_data/clusters.js");
const conceptsIndex = require("../src/_data/conceptsIndex.js");
const entia = require("../src/_data/entia.js");

// Chiaro per tema: testo sempre in inchiostro (#16130F), contrasto 8,8–12,8:1.
const COLORI = {
  "Epistemologia & AI":       "#B8A6FF",
  "Geopolitica & potere":     "#6FC3F7",
  "Editoria & comunicazione": "#5FDDB0",
  "Italia & istituzioni":     "#FFD23F",
  "Economia & lavoro":        "#FF9A8B"
};
const RIPIEGO = "Epistemologia & AI";

const MODI = { interpretazione: "Interpretazione", uso: "Uso", fonte: "Fonte" };
const TIPI = { opera: "", musica: "Musica", film: "Film", fumetto: "Fumetto" };
const FUNZIONI = {};
entia.funzioni.forEach(f => { FUNZIONI[f.slug] = f.label; });

const temaDiArgomento = {};
Object.keys(clusters).forEach(t => clusters[t].forEach(a => { temaDiArgomento[String(a).toLowerCase()] = t; }));
const ordineTemi = Object.keys(clusters);

const nomiConcetti = new Set(conceptsIndex.map(c => c.name));
const articoliIndice = {};
conceptsIndex.forEach(c => { articoliIndice[c.name] = (c.articles || []).map(a => a.url); });

function leggiImmagini() {
  const p = path.join(__dirname, "../src/_data/controluceImmagini.json");
  try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch (e) { return {}; }
}

let temaVoce = {};

function argomentiDi(item) {
  const d = item.data || {};
  const out = [];
  [d.category, d.tags].forEach(v => {
    if (!v) return;
    (Array.isArray(v) ? v : [v]).forEach(x => out.push(String(x).toLowerCase()));
  });
  return out;
}

function calcolaTema(nome, perUrl, perConcetto) {
  const urls = new Set(articoliIndice[nome] || []);
  (perConcetto[nome] || []).forEach(u => urls.add(u));
  const conta = {};
  urls.forEach(u => {
    const it = perUrl[u];
    if (!it) return;
    const visti = new Set();
    argomentiDi(it).forEach(a => {
      const t = temaDiArgomento[a];
      if (t && !visti.has(t)) { visti.add(t); conta[t] = (conta[t] || 0) + 1; }
    });
  });
  const temi = Object.keys(conta).sort((a, b) => conta[b] - conta[a] || ordineTemi.indexOf(a) - ordineTemi.indexOf(b));
  return temi[0] || null;
}

const lungo = (s, k, err) => { if (s && s.length > 250) err.push(k + " supera i 250 caratteri (" + s.length + ")"); };

function valida(o) {
  const err = [];
  if (!o.id || !o.titolo || !o.autore || !o.edizione) err.push("id, titolo, autore ed edizione sono obbligatori");
  if (!(o.tipo in TIPI)) err.push("tipo sconosciuto: " + o.tipo);
  if (!FUNZIONI[o.funzione]) err.push("funzione ENTIA sconosciuta: " + o.funzione);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o.data || "")) err.push("data dell'assegnazione mancante (AAAA-MM-GG)");
  // succede: comune all'opera, oppure proprio di ciascuna voce (v.succede).
  // Basta uno dei due per ogni voce; se c'è quello della voce, vince.
  const voci0 = Array.isArray(o.voci) ? o.voci : [];
  if (!o.succede && !(voci0.length && voci0.every(v => v.succede))) err.push("succede è obbligatorio (dell'opera o di ogni voce)");
  lungo(o.succede, "succede", err);
  if (!Array.isArray(o.voci) || o.voci.length < 1) err.push("almeno una voce");
  const viste = new Set();
  (o.voci || []).forEach(v => {
    if (!nomiConcetti.has(v.nome)) err.push("concetto inesistente: " + v.nome);
    if (viste.has(v.nome)) err.push("voce ripetuta: " + v.nome + " (una sola modalità per coppia opera-voce)");
    viste.add(v.nome);
    if (!MODI[v.modo]) err.push("modo sconosciuto per " + v.nome + ": " + v.modo);
    if (!v.aggiunge) err.push("aggiunge mancante per " + v.nome);
    lungo(v.succede, "succede (" + v.nome + ")", err);
    lungo(v.aggiunge, "aggiunge (" + v.nome + ")", err);
    lungo(v.dubbio, "dubbio (" + v.nome + ")", err);
  });
  if (o.tipo !== "musica" && !(o.link && o.link.url && o.link.label)) err.push("un'opera, un film o un fumetto vogliono link.url e link.label");
  const st = o.immagine && o.immagine.stampa;
  if (st) {
    if (o.immagine.commons) err.push("immagine: commons oppure stampa, non tutti e due");
    if (!st.file || !st.autore || !st.concessione || !/^\d{4}-\d{2}-\d{2}$/.test(st.data || "") || !/^https:\/\//.test(st.fonte || ""))
      err.push("immagine.stampa vuole file, autore, concessione, data (AAAA-MM-GG) e fonte https");
    if (!["press kit", "permesso"].includes(st.via)) err.push("immagine.stampa.via: \"press kit\" o \"permesso\"");
    else if (!fs.existsSync(path.join(__dirname, "../src/images/controluce", st.file)))
      err.push("immagine.stampa: manca il file src/images/controluce/" + st.file);
  }
  const cp = o.immagine && o.immagine.copertina;
  if (cp) {
    if (o.tipo === "musica") err.push("immagine.copertina non serve per i dischi: la copertina arriva da Spotify");
    if (!cp.file || !cp.edizione || !(cp.fonte && /^https:\/\//.test(cp.fonte.url || "") && cp.fonte.label)) err.push("immagine.copertina vuole file, edizione e fonte { url https, label }");
  }
  if (o.autoreVoci !== undefined) {
    if (!Array.isArray(o.autoreVoci) || !o.autoreVoci.length) err.push("autoreVoci: un elenco di voci");
    else o.autoreVoci.forEach(n => { if (!nomiConcetti.has(n)) err.push("autoreVoci: concetto inesistente: " + n); });
  }
  if (o.video && !(o.video.url && /^https:\/\//.test(o.video.url) && o.video.label)) err.push("video vuole url https e label");
  if (o.tipo === "musica" && o.spotify && !/^https:\/\/open\.spotify\.com\/(intl-[a-z]+\/)?album\/[A-Za-z0-9]+/.test(o.spotify)) err.push("spotify non è l'indirizzo di un album");
  if (err.length) throw new Error("[controluce] " + o.id + ": " + err.join("; "));
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addCollection("controluce", function (api) {
    const perUrl = {};
    const perConcetto = {};
    api.getAll().forEach(it => {
      perUrl[it.url] = it;
      const cs = it.data && it.data.concepts;
      if (Array.isArray(cs)) cs.forEach(n => { (perConcetto[n] = perConcetto[n] || []).push(it.url); });
    });
    const immagini = leggiImmagini();

    const ids = new Set();
    const senzaSpotify = [];
    temaVoce = {};
    const out = opere.map((o, i) => {
      valida(o);
      if (ids.has(o.id)) throw new Error("[controluce] id duplicato: " + o.id);
      ids.add(o.id);
      if (o.tipo === "musica" && !o.spotify) senzaSpotify.push(o.id);
      const voci = o.voci.map(v => {
        if (!(v.nome in temaVoce)) temaVoce[v.nome] = calcolaTema(v.nome, perUrl, perConcetto) || RIPIEGO;
        return Object.assign({}, v, { modoLabel: MODI[v.modo], tema: temaVoce[v.nome], colore: COLORI[temaVoce[v.nome]] });
      });
      // Immagine: da Commons (verificata dallo script) o dall'ufficio stampa, con permesso scritto.
      const st = o.immagine && o.immagine.stampa;
      const img = o.tipo === "musica" ? null
        : st ? { src: "/images/controluce/" + st.file, autore: st.autore, concessione: st.concessione, via: st.via, data: st.data, fonte: st.fonte, stampa: true }
        : (immagini[o.id] || null);
      return Object.assign({}, o, {
        ordine: i,
        voci: voci,
        voce: voci[0].nome,
        colore: voci[0].colore,
        tipoLabel: TIPI[o.tipo],
        funzioneLabel: FUNZIONI[o.funzione],
        immagineVerificata: img,
        // Copertina (fumetti, libri): intera e piccola, come i dischi. Compare solo se il file c'è.
        copertinaVerificata: (o.immagine && o.immagine.copertina && fs.existsSync(path.join(__dirname, "../src/images/controluce", o.immagine.copertina.file)))
          ? Object.assign({ src: "/images/controluce/" + o.immagine.copertina.file }, o.immagine.copertina) : null
      });
    });
    if (senzaSpotify.length) console.log("[controluce] album senza indirizzo Spotify (niente copertina né link): " + senzaSpotify.join(", "));
    // Più recenti prima; a parità di data, l'ultima del file.
    return out.sort((a, b) => b.data.localeCompare(a.data) || b.ordine - a.ordine);
  });

  // Le opere di una voce, ciascuna con «qui»: la voce di questa pagina
  // (modalità, che cosa aggiunge, dubbio). Prima quelle di cui è la principale.
  // Il nome di una voce come appare in testo corrente: iniziale maiuscola e,
  // per le persone ("Eco, Umberto"), nome prima del cognome.
  eleventyConfig.addFilter("controluceNomeVoce", function (nome) {
    let v = String(nome || "").trim();
    const p = v.split(",");
    if (p.length === 2 && p[1].trim()) v = p[1].trim() + " " + p[0].trim();
    return v.charAt(0).toUpperCase() + v.slice(1);
  });
  eleventyConfig.addFilter("controluceVicineId", function (coll, id) {
    const l = coll || [], i = l.findIndex(o => o.id === id);
    return { prima: l[i - 1] ? l[i - 1].id : null, dopo: l[i + 1] ? l[i + 1].id : null };
  });
  // Opera precedente e successiva nell'ordine della pagina /controluce/
  // (la più recente prima), ciascuna con la pagina della sua prima voce.
  eleventyConfig.addFilter("controluceVicine", function (coll, id) {
    const l = coll || [], i = l.findIndex(o => o.id === id);
    const fa = o => o ? { titolo: o.titolo, url: "/controluce/" + o.id + "/" } : null;
    return { prima: fa(l[i - 1]), dopo: fa(l[i + 1]) };
  });
  // Le voci che hanno almeno un'opera accanto, con i titoli delle opere, in ordine alfabetico.
  eleventyConfig.addFilter("controluceVoci", function (coll) {
    const m = new Map();
    (coll || []).forEach(o => o.voci.forEach(v => { if (!m.has(v.nome)) m.set(v.nome, []); m.get(v.nome).push(o.titolo); }));
    return [...m].map(([nome, titoli]) => ({ nome, titoli })).sort((a, b) => a.nome.localeCompare(b.nome, "it"));
  });
  eleventyConfig.addFilter("opereDi", function (coll, nome) {
    if (!coll) return [];
    return coll
      .filter(o => o.voci.some(v => v.nome === nome))
      .map(o => Object.assign({}, o, {
        qui: o.voci.find(v => v.nome === nome),
        succedeQui: (o.voci.find(v => v.nome === nome) || {}).succede || o.succede,
        altre: o.voci.filter(v => v.nome !== nome).map(v => ({ nome: v.nome, modoLabel: v.modoLabel }))
      }))
      .sort((a, b) => (a.voce === nome ? 0 : 1) - (b.voce === nome ? 0 : 1));
  });

  // Le opere di cui la voce è l'autore (campo autoreVoci): elenco con le voci
  // dove ciascuna compare, in ordine di anno. Solo per autori che hanno già una voce.
  eleventyConfig.addFilter("opereDiAutore", function (coll, nome) {
    if (!coll) return [];
    const anno = o => { const m = String(o.edizione).match(/\d{4}/g); return m ? +m[m.length - 1] : 0; };
    return coll
      .filter(o => Array.isArray(o.autoreVoci) && o.autoreVoci.includes(nome))
      .map(o => Object.assign({}, o, { anno: anno(o) }))
      .sort((a, b) => a.anno - b.anno);
  });

  // Frontespizio delle voci «testo»: la voce di copertine.js, solo se il file è stato scaricato.
  eleventyConfig.addFilter("frontespizio", function (copertine, nome) {
    const c = copertine && copertine[nome];
    if (!c || !fs.existsSync(path.join(__dirname, "../src/images/copertine", c.file))) return null;
    const anno = (String(c.edizione).match(/\d{4}/g) || []).pop() || "";
    return Object.assign({ anno }, c);
  });

  eleventyConfig.addFilter("controluceColore", function (nome) {
    return COLORI[temaVoce[nome] || RIPIEGO];
  });
};
