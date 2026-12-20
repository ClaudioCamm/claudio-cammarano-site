// lib/rotte.js — carte delle rotte (20/12/2026), registrato da .eleventy.js.
//
// Due carte statiche, generate in build come SVG, sulla stessa proiezione
// della home (Lambert azimutale equivalente centrata su Bergamo, 600x600):
// - catena: le fonti nell'ordine di lettura; ogni tappa e' il paese di cui la
//   scheda parla di piu' (peso piu' alto, a parita' il primo dei concetti);
// - serie: ogni parte e' il baricentro dei paesi di cui parla, collegato ai
//   paesi veri da raggi tenui; il tratto verso un saggio e' blu, verso una
//   catena bordeaux.
// Pesi dei paesi come nella carta della home: luogo o paese 1, altri concetti
// con geografia diretta 0,5, geografia ereditata dal teorico 0,25.
// Soglie: la catena ha la carta con almeno 5 tappe con un luogo e 2 luoghi
// diversi; la serie con almeno 3 parti con un luogo, o 2 parti lontane.
// Colori dai token CSS (--rotta-*), cosi' la carta segue il modo notturno.
module.exports = function(eleventyConfig, conceptsIndexData) {
  const GEOM = require("../src/_data/cartaGeometriaBergamo.json");
  const RG = require("../src/_data/rotteGeo.json");
  const PAESI = require("../src/_data/geoPaesi.json");
  const BG = [9.67, 45.70], RAD = Math.PI / 180;

  // Lambert azimutale equivalente (come d3.geoAzimuthalEqualArea)
  function lambert(c, s, tx, ty) {
    const l0 = c[0] * RAD, p0 = c[1] * RAD, sp0 = Math.sin(p0), cp0 = Math.cos(p0);
    return function(ll) {
      const l = ll[0] * RAD - l0, p = ll[1] * RAD, cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l);
      const d = 1 + sp0 * sp + cp0 * cp * cl;
      if (d < 1e-9) return null;
      const k = Math.sqrt(2 / d);
      return [tx + s * k * cp * Math.sin(l), ty - s * k * (cp0 * sp - sp0 * cp * cl)];
    };
  }
  const proj = lambert(BG, 150, 300, 300);
  const projEu = lambert(RG.europa.centro, RG.europa.scala, RG.europa.lato / 2, RG.europa.lato / 2);

  // --- geografia dei pezzi ---
  const perNome = {};
  conceptsIndexData.forEach(function(c) { perNome[String(c.name).toLowerCase()] = c; });
  function peso(c) {
    if (!c || !c.geo || c.geo.modo === "nessuna" || !(c.geo.paesi || []).length) return 0;
    if (c.geo.modo === "teorico") return 0.25;
    return (c.type === "luogo" || c.type === "paese") ? 1 : 0.5;
  }
  // paesi -> peso, nell'ordine dei concetti (per la parita')
  function paesiDi(concetti) {
    const o = new Map();
    (concetti || []).forEach(function(nome) {
      const c = perNome[String(nome).toLowerCase()], w = peso(c);
      if (w) c.geo.paesi.forEach(function(p) { if (RG.centri[p]) o.set(p, (o.get(p) || 0) + w); });
    });
    return o;
  }
  function primo(m) {
    let best = null, bw = 0;
    m.forEach(function(w, p) { if (w > bw) { bw = w; best = p; } });
    return best;
  }
  // concetti di un writing: quelli dell'indice che lo citano
  let perUrl = null;
  function concettiDiUrl(url) {
    if (!perUrl) {
      perUrl = {};
      conceptsIndexData.forEach(function(c) { (c.articles || []).forEach(function(a) { (perUrl[a.url] = perUrl[a.url] || []).push(c.name); }); });
    }
    return perUrl[url] || [];
  }

  // --- disegno ---
  const f1 = function(x) { return x.toFixed(1); };
  const esc = function(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  const hex = function(h) { return [1, 3, 5].map(function(i) { return parseInt(h.slice(i, i + 2), 16); }); };
  function mix(a, b, t) {
    const A = hex(a), B = hex(b);
    return "#" + A.map(function(x, i) { return Math.round(x + (B[i] - x) * t).toString(16).padStart(2, "0"); }).join("");
  }
  const TINTE = { c: ["#E3A1B0", "#800020"], s: ["#A7A0DA", "#1C0E80"] };
  let gid = 0;
  // Un tratto: arco quadratico sul piano, con sfumatura da t0 a t1
  // (gradiente lungo la corda), bordo, alone e una freccina a meta'.
  function tratto(p, q, piega, t0, t1, tipo, w) {
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const c = [(p[0] + q[0]) / 2 - dy * piega, (p[1] + q[1]) / 2 + dx * piega];
    const d = "M" + f1(p[0]) + "," + f1(p[1]) + "Q" + f1(c[0]) + "," + f1(c[1]) + " " + f1(q[0]) + "," + f1(q[1]);
    const id = "rg" + (++gid), T = TINTE[tipo];
    const stop = function(o, t) { return '<stop offset="' + o + '" class="rotta-stop-' + tipo + '" style="--t:' + t.toFixed(3) + '" stop-color="' + mix(T[0], T[1], t) + '"/>'; };
    const s = 0.55, u = 1 - s;
    const m = [u * u * p[0] + 2 * u * s * c[0] + s * s * q[0], u * u * p[1] + 2 * u * s * c[1] + s * s * q[1]];
    const tg = [2 * u * (c[0] - p[0]) + 2 * s * (q[0] - c[0]), 2 * u * (c[1] - p[1]) + 2 * s * (q[1] - c[1])];
    const ang = Math.atan2(tg[1], tg[0]) * 180 / Math.PI;
    return {
      defs: '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(q[0]) + '" y2="' + f1(q[1]) + '">' + stop(0, t0) + stop(1, t1) + '</linearGradient>',
      alone: '<path class="rotta-alone rotta-alone-' + tipo + '" d="' + d + '" stroke-width="' + f1(w * 2.6) + '"/>',
      bordo: '<path class="rotta-bordo" d="' + d + '" stroke-width="' + f1(w + 2.4) + '"/>',
      linea: '<path class="rotta-linea" d="' + d + '" stroke="url(#' + id + ')" stroke-width="' + w + '"/>'
        + '<path class="rotta-freccia" d="M-3.5,-3.2L2.5,0L-3.5,3.2" transform="translate(' + f1(m[0]) + ',' + f1(m[1]) + ') rotate(' + Math.round(ang) + ')"/>'
    };
  }
  function base(tinti) {
    let s = '<path class="rotta-sfera" d="' + GEOM.sphere + '"/>';
    if (GEOM.anelli) s += '<path class="rotta-anelli" d="' + GEOM.anelli + '"/>';
    Object.keys(GEOM.countries).forEach(function(iso) {
      const c = GEOM.countries[iso];
      if (c.d) s += '<path class="rotta-terra' + (tinti[iso] ? " is-toccata" : "") + '" d="' + c.d + '"/>';
    });
    return s + '<circle class="rotta-centro" cx="300" cy="300" r="3.2"/>';
  }
  function isoDi(nome) {
    if (PAESI.stati[nome]) return [PAESI.stati[nome]];
    const r = PAESI.regioni[nome];
    if (!r) return [];
    return r.iso || (r.membri || []).map(function(m) { return PAESI.stati[m]; }).filter(Boolean);
  }
  function svg(cls, vb, label, defs, corpo) {
    return '<svg class="rotta-svg ' + cls + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '">'
      + '<defs><filter id="rotta-sfoca" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>' + defs + '</defs>' + corpo + '</svg>';
  }

  // --- catena ---
  function rottaCatena(fonti, tutte) {
    const tappe = (fonti || []).map(function(slug, i) {
      const f = tutte[slug];
      const luogo = f ? primo(paesiDi(f.concepts)) : null;
      return luogo ? { n: i + 1, luogo: luogo, ll: RG.centri[luogo] } : null;
    }).filter(Boolean);
    const luoghi = new Set(tappe.map(function(t) { return t.luogo; }));
    if (tappe.length < 5 || luoghi.size < 2) return null;
    const N = (fonti || []).length;
    // gruppi per luogo: un nodo, i numeri in fila
    function nodi(pj, dentro) {
      const g = new Map();
      tappe.forEach(function(t) {
        const xy = pj(t.ll);
        if (!xy || (dentro && !dentro(xy))) return;
        if (!g.has(t.luogo)) g.set(t.luogo, { xy: xy, n: [] });
        g.get(t.luogo).n.push(t.n);
      });
      return g;
    }
    function disegna(pj, w, fs, dentro) {
      let defs = "", al = "", bo = "", li = "", k = 0;
      for (let i = 0; i < tappe.length - 1; i++) {
        const a = tappe[i], b = tappe[i + 1];
        if (a.luogo === b.luogo) continue;
        const p = pj(a.ll), q = pj(b.ll);
        if (!p || !q) continue;
        const t = tratto(p, q, (k++ % 2 ? -0.16 : 0.16), (a.n - 1) / Math.max(1, N - 1), (b.n - 1) / Math.max(1, N - 1), "c", w);
        defs += t.defs; al += t.alone; bo += t.bordo; li += t.linea;
      }
      let nd = "";
      nodi(pj, dentro).forEach(function(v) {
        const r = dentro ? 5.5 : 3.5 + v.n.length * 1.1;
        const t = (v.n[v.n.length - 1] - 1) / Math.max(1, N - 1);
        nd += '<circle class="rotta-nodo" cx="' + f1(v.xy[0]) + '" cy="' + f1(v.xy[1]) + '" r="' + f1(r) + '" style="--t:' + t.toFixed(3) + '" stroke="' + mix(TINTE.c[0], TINTE.c[1], t) + '"/>'
          + '<text class="rotta-num" x="' + f1(v.xy[0] + r + 3) + '" y="' + f1(v.xy[1] + fs * 0.37) + '" font-size="' + fs + '">' + v.n.join("·") + '</text>';
      });
      return { defs: defs, corpo: '<g>' + al + bo + li + '</g>' + nd };
    }
    const tinti = {};
    luoghi.forEach(function(l) { isoDi(l).forEach(function(i) { tinti[i] = true; }); });
    const label = "Il percorso della catena: " + tappe.map(function(t) { return t.n + " " + t.luogo; }).join(", ");
    const g = disegna(proj, 3.6, 9.5);
    const globo = svg("rotta-globo", GEOM.viewBox, label, g.defs, base(tinti) + g.corpo);
    // riquadro Europa: solo se ci cadono almeno tre luoghi
    const L = RG.europa.lato, dentro = function(xy) { return xy[0] > 4 && xy[0] < L - 4 && xy[1] > 4 && xy[1] < L - 4; };
    let europa = "";
    if (nodi(projEu, dentro).size >= 3) {
      let terra = "";
      Object.keys(RG.europa.paesi).forEach(function(iso) { terra += '<path class="rotta-terra' + (tinti[iso] ? " is-toccata" : "") + '" d="' + RG.europa.paesi[iso] + '"/>'; });
      const e = disegna(projEu, 3.2, 11, dentro);
      europa = svg("rotta-europa", "0 0 " + L + " " + L, "L'Europa, ingrandita", e.defs + '<clipPath id="rotta-eu-clip"><rect width="' + L + '" height="' + L + '"/></clipPath>',
        '<g clip-path="url(#rotta-eu-clip)"><rect class="rotta-mare" width="' + L + '" height="' + L + '"/>' + terra + e.corpo + '</g><rect class="rotta-cornice" width="' + L + '" height="' + L + '"/>');
    }
    return { globo: globo, europa: europa, tappe: tappe.length, fonti: N };
  }

  // --- serie ---
  const ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  function rottaSerie(posts, tutte) {
    const parti = (posts || []).map(function(p, i) {
      const catena = p.data.layout === "layouts/catena.njk";
      const m = paesiDi(concettiDiUrl(p.url));
      if (catena) (p.data.fonti || []).forEach(function(s) { const f = tutte[s]; if (f) paesiDi(f.concepts).forEach(function(w, k) { m.set(k, (m.get(k) || 0) + w); }); });
      const top = Array.from(m.entries()).sort(function(a, b) { return b[1] - a[1]; }).slice(0, 4);
      if (!top.length) return { i: i, tipo: catena ? "c" : "s", titolo: p.data.title, vuota: true };
      let X = 0, Y = 0, T = 0;
      const raggi = top.map(function(e) { const xy = proj(RG.centri[e[0]]); X += xy[0] * e[1]; Y += xy[1] * e[1]; T += e[1]; return xy; });
      return { i: i, tipo: catena ? "c" : "s", titolo: p.data.title, xy: [X / T, Y / T], raggi: raggi };
    });
    const piene = parti.filter(function(p) { return !p.vuota; });
    const lontane = piene.length === 2 && Math.hypot(piene[0].xy[0] - piene[1].xy[0], piene[0].xy[1] - piene[1].xy[1]) >= 25;
    if (piene.length < 3 && !lontane) return null;
    let defs = "", al = "", bo = "", li = "", rg = "", nd = "";
    piene.forEach(function(p) {
      p.raggi.forEach(function(r) {
        rg += '<line class="rotta-raggio rotta-raggio-' + p.tipo + '" x1="' + f1(p.xy[0]) + '" y1="' + f1(p.xy[1]) + '" x2="' + f1(r[0]) + '" y2="' + f1(r[1]) + '"/>'
          + '<circle class="rotta-paese rotta-paese-' + p.tipo + '" cx="' + f1(r[0]) + '" cy="' + f1(r[1]) + '" r="1.8"/>';
      });
    });
    for (let k = 0; k < piene.length - 1; k++) {
      const b = piene[k + 1];
      const t = tratto(piene[k].xy, b.xy, 0.22, 0, 1, b.tipo, 3.6);
      defs += t.defs; al += t.alone; bo += t.bordo; li += t.linea;
    }
    piene.forEach(function(p) {
      nd += '<circle class="rotta-parte rotta-parte-' + p.tipo + '" cx="' + f1(p.xy[0]) + '" cy="' + f1(p.xy[1]) + '" r="8"/>'
        + '<text class="rotta-rom" x="' + f1(p.xy[0]) + '" y="' + f1(p.xy[1] + 2.9) + '">' + ROM[p.i] + '</text>'
        + '<text class="rotta-titolo rotta-titolo-' + p.tipo + '" x="' + f1(p.xy[0] + 12) + '" y="' + f1(p.xy[1] + 4) + '">' + esc(p.titolo) + '</text>';
    });
    const label = "Il percorso della serie: " + piene.map(function(p) { return ROM[p.i] + " " + p.titolo; }).join(", ");
    return { globo: svg("rotta-globo", GEOM.viewBox, label, defs, base({}) + rg + '<g>' + al + bo + li + '</g>' + nd),
      senzaLuogo: parti.filter(function(p) { return p.vuota; }).map(function(p) { return ROM[p.i]; }) };
  }

  // I curated li legge gia' lib/catene.js: qui una copia minima (concetti).
  let curated = null;
  eleventyConfig.on("eleventy.before", function() { curated = null; perUrl = null; });
  function tutteLeFonti() {
    if (curated) return curated;
    const fs = require("fs"), path = require("path"), matter = require("gray-matter");
    const dir = path.join(__dirname, "..", "src", "curated");
    curated = {};
    fs.readdirSync(dir).filter(function(f) { return f.endsWith(".md"); }).forEach(function(f) {
      const d = matter(fs.readFileSync(path.join(dir, f), "utf8")).data;
      curated[f.replace(/\.md$/, "")] = { concepts: Array.isArray(d.concepts) ? d.concepts : [] };
    });
    return curated;
  }

  // --- home: tutte le catene sul globo ---
  // Rotte come cerchi massimi (il globo gira: la stessa geometria che usa
  // globo.js), colore e spessore secondo l'eta' della catena, l'ultima in
  // evidenza con la sfumatura dell'ordine. Ogni tratto porta le coordinate in
  // data-ll, per il ridisegno durante la rotazione.
  function slerp(a, b, t) {
    const v = function(ll) { const l = ll[0] * RAD, p = ll[1] * RAD; return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)]; };
    const A = v(a), B = v(b), d = Math.acos(Math.max(-1, Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])));
    if (d < 1e-9) return a;
    const k1 = Math.sin((1 - t) * d) / Math.sin(d), k2 = Math.sin(t * d) / Math.sin(d);
    const x = k1 * A[0] + k2 * B[0], y = k1 * A[1] + k2 * B[1], z = k1 * A[2] + k2 * B[2];
    return [Math.atan2(y, x) / RAD, Math.asin(Math.max(-1, Math.min(1, z))) / RAD];
  }
  function geodesica(a, b) {
    const n = 48; let d = "", prev = null;
    for (let i = 0; i <= n; i++) {
      const xy = proj(slerp(a, b, i / n));
      if (!xy) { prev = null; continue; }
      d += (prev && Math.hypot(xy[0] - prev[0], xy[1] - prev[1]) < 40 ? "L" : "M") + f1(xy[0]) + "," + f1(xy[1]);
      prev = xy;
    }
    return d;
  }
  function distanza(a, b) {
    const s = function(x) { return Math.sin(x * RAD); }, c = function(x) { return Math.cos(x * RAD); };
    return Math.acos(Math.max(-1, Math.min(1, s(a[1]) * s(b[1]) + c(a[1]) * c(b[1]) * c(a[0] - b[0]))));
  }
  function rotteHome(catene, inEvidenza) {
    const tutte = tutteLeFonti();
    const lista = (catene || []).filter(function(p) { return p.data.fonti; }).slice().sort(function(a, b) { return a.date - b.date; });
    if (!lista.length) return null;
    const t0 = +lista[0].date, t1 = +lista[lista.length - 1].date || t0 + 1;
    const ultima = inEvidenza && inEvidenza.url;
    let corpo = "", top = "", nodi = new Map(), n = 0;
    lista.forEach(function(p) {
      const tappe = p.data.fonti.map(function(slug) { const f = tutte[slug]; const l = f ? primo(paesiDi(f.concepts)) : null; return l ? { luogo: l, ll: RG.centri[l] } : null; }).filter(Boolean);
      if (new Set(tappe.map(function(t) { return t.luogo; })).size < 2) return;
      n++;
      const age = t1 > t0 ? (p.date - t0) / (t1 - t0) : 1, last = p.url === ultima;
      let g = "", k = 0;
      for (let i = 0; i < tappe.length - 1; i++) {
        const a = tappe[i].ll, b = tappe[i + 1].ll;
        if (tappe[i].luogo === tappe[i + 1].luogo) continue;
        const ll = a.concat(b).join(","), d = geodesica(a, b), lunga = distanza(a, b) > 2.2;
        if (last) {
          const t = i / Math.max(1, tappe.length - 1);
          g += '<path class="rh-alone" data-ll="' + ll + '" d="' + d + '"/><path class="rh-bordo" data-ll="' + ll + '" d="' + d + '"/>'
            + '<path class="rh-linea" data-ll="' + ll + '" d="' + d + '" style="--t:' + t.toFixed(3) + '"/>';
        } else {
          g += '<path class="rh-linea' + (lunga ? " is-lunga" : "") + '" data-ll="' + ll + '" d="' + d + '"/>';
        }
        k++;
      }
      tappe.forEach(function(t) { const v = nodi.get(t.luogo) || { ll: t.ll, n: 0 }; v.n++; nodi.set(t.luogo, v); });
      const tag = '<g class="rh-catena' + (last ? " is-ultima" : "") + '" data-catena="' + esc(p.url) + '" style="--t:' + age.toFixed(3) + '"><title>' + esc(p.data.title) + '</title>' + g + '</g>';
      if (last) top = tag; else corpo += tag;
    });
    let nd = "";
    nodi.forEach(function(v, luogo) {
      const xy = proj(v.ll);
      if (xy) nd += '<circle class="rh-nodo" data-ll="' + v.ll.join(",") + '" cx="' + f1(xy[0]) + '" cy="' + f1(xy[1]) + '" r="' + f1(1.4 + Math.sqrt(v.n) * 0.75) + '"><title>' + esc(luogo) + ' · ' + v.n + (v.n === 1 ? " passaggio" : " passaggi") + '</title></circle>';
    });
    return { svg: '<g class="rotte-home"><defs><filter id="rotta-sfoca-h" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter></defs>' + corpo + top + nd + '</g>', n: n, ultima: inEvidenza ? { url: inEvidenza.url, titolo: inEvidenza.data.title } : null };
  }
  eleventyConfig.addFilter("rotteHome", function(catene, inEvidenza) { return rotteHome(catene, inEvidenza); });
  eleventyConfig.addFilter("rottaCatena", function(fonti) { return rottaCatena(fonti, tutteLeFonti()); });
  eleventyConfig.addFilter("rottaSerie", function(posts) { return rottaSerie(posts, tutteLeFonti()); });
};
