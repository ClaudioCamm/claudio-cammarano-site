#!/usr/bin/env python3
"""Controllo mensile dei link di claudiocammarano.com (dicembre 2026).

Legge il sito compilato (_site), controlla i link interni (che la pagina
esista) e quelli esterni (che rispondano), poi:
  - corregge nelle sorgenti (src/) solo i casi sicuri, con --apply:
      * link esterni con redirect permanente (301/308) verso lo stesso sito;
      * link interni a un indirizzo che netlify.toml reindirizza;
  - per tutto il resto prepara proposte: copia su archive.org per i link
    morti, pagine simili per i link interni rotti.
Non tocca mai i file generati (es. readingsZotero.json, che viene da Zotero).

Uso:
  python3 scripts/link-check/check.py --site _site --src src --out link-report [--apply]
  python3 scripts/link-check/check.py --site _site --internal-only     # veloce, senza rete

Scrive in --out: report.json (per la routine di Claude) e report.md (per la PR).
"""
import argparse, concurrent.futures as cf, datetime as dt, difflib, html, json, os, re
import socket, ssl, sys, threading, time, unicodedata
import urllib.error, urllib.parse, urllib.request
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
UA_BROWSER = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_6) AppleWebKit/605.1.15 "
              "(KHTML, like Gecko) Version/18.0 Safari/605.1.15")
UA_BOT = "claudiocammarano-linkcheck/1.0 (+https://claudiocammarano.com/colophon/)"
ERROR_TARGET = re.compile(r"(404|not[-_]?found|notfound|/error)", re.I)
GATE_TARGET = re.compile(r"(login|signin|sign-in|subscribe|consent|gdpr|paywall|accedi|abbonati|"
                         r"accounts\.|/auth)", re.I)
URL_CONT = r"A-Za-z0-9\-._~/?#@!$&*+,;=%:"   # caratteri che possono continuare un URL


# ---------------------------------------------------------------- raccolta
class LinkParser(HTMLParser):
    TAGS = {"a": "href", "img": "src", "iframe": "src", "script": "src", "link": "href",
            "source": "src", "video": "src", "audio": "src"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self._a = [], None

    def handle_starttag(self, tag, attrs):
        attr = self.TAGS.get(tag)
        if not attr:
            return
        a = dict(attrs)
        if tag == "link" and (a.get("rel") or "").lower() in ("preconnect", "dns-prefetch", "preload", "prefetch"):
            return
        url = (a.get(attr) or "").strip()
        if not url:
            return
        rec = {"tag": tag, "url": url, "text": a.get("alt") or a.get("title") or ""}
        self.links.append(rec)
        if tag == "a":
            self._a = rec

    def handle_data(self, data):
        if self._a is not None and len(self._a["text"]) < 140:
            self._a["text"] = (self._a["text"] + " " + data.strip()).strip()

    def handle_endtag(self, tag):
        if tag == "a":
            self._a = None


def page_path(site, f):
    rel = os.path.relpath(f, site).replace(os.sep, "/")
    if rel.endswith("index.html"):
        rel = rel[: -len("index.html")]
    return "/" + rel


def collect(site, cfg):
    """{url_normalizzato: {"kind", "pages": set, "text", "raw": set}}"""
    out = {}
    skip_paths = tuple(cfg["skip_paths"])
    for root, _, files in os.walk(site):
        for fn in files:
            if not fn.endswith(".html"):
                continue
            f = os.path.join(root, fn)
            pp = page_path(site, f)
            if pp.startswith(skip_paths):
                continue
            p = LinkParser()
            try:
                p.feed(open(f, encoding="utf-8", errors="replace").read())
            except Exception:
                continue
            for l in p.links:
                n = normalize(l["url"], pp, cfg)
                if not n:
                    continue
                kind, key = n
                if kind == "ext" and l["tag"] not in ("a", "img", "iframe"):
                    continue
                e = out.setdefault(key, {"kind": kind, "pages": set(), "text": "", "raw": set()})
                e["pages"].add(pp)
                e["raw"].add(l["url"])
                if not e["text"] and l["text"]:
                    e["text"] = re.sub(r"\s+", " ", l["text"])[:140]
    return out


def normalize(url, pp, cfg):
    url = html.unescape(url)
    low = url.lower()
    if low.startswith(("mailto:", "tel:", "javascript:", "data:", "#", "sms:", "blob:", "about:")):
        return None
    if any(url.startswith(p) for p in cfg["skip_url_prefixes"]):
        return None
    if url.startswith("//"):
        url = "https:" + url
    parts = urllib.parse.urlsplit(url)
    if parts.scheme in ("http", "https"):
        host = (parts.hostname or "").lower()
        if host in cfg["site_hosts"]:
            return ("int", urllib.parse.unquote(parts.path or "/"))
        if host in cfg["skip_hosts"] or not host or "{" in url:
            return None
        return ("ext", urllib.parse.urlunsplit(parts._replace(fragment="")))
    if parts.scheme:
        return None
    path = urllib.parse.urljoin(pp, parts.path) if parts.path else None
    if not path:
        return None
    path = urllib.parse.unquote(path)
    if path.startswith(tuple(cfg["skip_paths"])):
        return None
    return ("int", path)


# ---------------------------------------------------------------- interni
def netlify_redirects(repo):
    try:
        import tomllib  # Python 3.11+
        data = tomllib.load(open(os.path.join(repo, "netlify.toml"), "rb"))
    except Exception:
        return []
    return [(r["from"], r["to"]) for r in data.get("redirects", []) if "from" in r and "to" in r]


def match_redirect(path, redirects):
    for frm, to in redirects:
        if frm.endswith("*"):
            if path.startswith(frm[:-1]):
                return to.replace(":splat", path[len(frm) - 1:])
        elif path in (frm, frm.rstrip("/"), frm.rstrip("/") + "/"):
            return to
    return None


def exists(site, path):
    for form in (None, "NFC", "NFD"):  # nomi con accenti
        rel = path.lstrip("/") if form is None else unicodedata.normalize(form, path.lstrip("/"))
        p = os.path.join(site, rel)
        if os.path.isfile(p) or os.path.isfile(os.path.join(p, "index.html")) or os.path.isfile(p + ".html"):
            return True
    return False


def all_paths(site):
    res = []
    for root, _, files in os.walk(site):
        for fn in files:
            if fn.endswith((".html", ".pdf", ".xml", ".json", ".epub")):
                res.append(page_path(site, os.path.join(root, fn)))
    return res


def check_internal(links, site, redirects):
    fixes, broken, pool = [], [], None
    for path, e in sorted(links.items()):
        if e["kind"] != "int" or exists(site, path):
            continue
        to = match_redirect(path, redirects)
        if to and not to.startswith("http") and exists(site, to):
            fixes.append({"old": path, "new": to, "why": "indirizzo reindirizzato in netlify.toml",
                          "pages": sorted(e["pages"])[:10], "raw": sorted(e["raw"])})
            continue
        if to:  # redirect verso l'esterno (es. vecchi articoli su Medium): per il lettore funziona
            continue
        if pool is None:
            pool = all_paths(site)
        broken.append({"path": path, "pages": sorted(e["pages"])[:10], "text": e["text"],
                       "raw": sorted(e["raw"]),
                       "simili": difflib.get_close_matches(path, pool, n=3, cutoff=0.6)})
    return fixes, broken


# ---------------------------------------------------------------- esterni
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def ssl_context():
    """Su macOS il Python di python.org spesso non trova i certificati: usa certifi o quelli di sistema."""
    try:
        import certifi
        return ssl.create_default_context(cafile=certifi.where())
    except Exception:
        pass
    if sys.platform == "darwin" and os.path.exists("/etc/ssl/cert.pem"):
        return ssl.create_default_context(cafile="/etc/ssl/cert.pem")
    return ssl.create_default_context()


SSL_CTX = ssl_context()
OPENER = urllib.request.build_opener(NoRedirect, urllib.request.HTTPSHandler(context=SSL_CTX))
_host_locks, _host_guard = {}, threading.Lock()


def host_sem(host, n):
    with _host_guard:
        return _host_locks.setdefault(host, threading.BoundedSemaphore(n))


def to_ascii(url):
    """Indirizzi con caratteri non ASCII (es. un trattino lungo nel nome di un PDF): li codifica."""
    p = urllib.parse.urlsplit(url)
    try:
        host = p.hostname.encode("idna").decode("ascii") if p.hostname else ""
    except Exception:
        host = p.hostname or ""
    netloc = host + (f":{p.port}" if p.port else "")
    safe = "/%:@!$&'()*+,;=-._~"
    return urllib.parse.urlunsplit((p.scheme, netloc, urllib.parse.quote(p.path, safe=safe),
                                    urllib.parse.quote(p.query, safe=safe + "?"), ""))


def one_request(url, cfg):
    url = to_ascii(url)
    host = (urllib.parse.urlsplit(url).hostname or "").lower()
    ua = UA_BOT if host.endswith(tuple(cfg["wikimedia_hosts_suffix"])) else UA_BROWSER
    req = urllib.request.Request(url, headers={
        "User-Agent": ua, "Accept": "text/html,application/xhtml+xml,application/pdf,*/*;q=0.8",
        "Accept-Language": "it,en;q=0.8"})
    with host_sem(host, cfg["per_host"]):
        try:
            r = OPENER.open(req, timeout=cfg["timeout"])
            return r.status, None, r.read(65536)
        except urllib.error.HTTPError as e:
            return e.code, e.headers.get("Location"), b""
        except urllib.error.URLError as e:
            reason = e.reason
            if isinstance(reason, ssl.SSLError):
                return "ssl", None, b""
            if isinstance(reason, socket.gaierror):
                return "dns", None, b""
            if isinstance(reason, (socket.timeout, TimeoutError)):
                return "timeout", None, b""
            if isinstance(reason, ConnectionRefusedError):
                return "refused", None, b""
            return "error", None, b""
        except (socket.timeout, TimeoutError):
            return "timeout", None, b""
        except Exception:
            return "error", None, b""


def follow(url, cfg):
    chain, cur = [], url
    for _ in range(10):
        st, loc, body = one_request(cur, cfg)
        chain.append(st)
        if isinstance(st, int) and 300 <= st < 400 and loc:
            cur = urllib.parse.urljoin(cur, loc)
            continue
        return {"status": st, "final": cur, "chain": chain, "body": body}
    return {"status": "loop", "final": cur, "chain": chain, "body": b""}


def site_key(host):
    host = (host or "").lower()
    return host[4:] if host.startswith("www.") else host


def classify(url, res, cfg):
    st, final, chain = res["status"], res["final"], res["chain"]
    host = urllib.parse.urlsplit(url).hostname or ""
    if isinstance(st, int) and 200 <= st < 300:
        if final == url:
            return "ok", None
        if site_key(host) in {site_key(h) for h in cfg["identifier_hosts"]}:
            return "ok", None                     # DOI, ORCID, Wikidata...: il redirect e' normale
        permanent = all(c in (301, 308) for c in chain[:-1])
        o, f = urllib.parse.urlsplit(url), urllib.parse.urlsplit(final)
        m = re.search(rb"<title[^>]*>(.*?)</title>", res["body"] or b"", re.I | re.S)
        title = m.group(1).decode("utf-8", "replace") if m else ""
        if GATE_TARGET.search(f.netloc + f.path + "?" + f.query):
            return "unverifiable", "accesso o consenso"
        homepage = f.path in ("", "/") and o.path not in ("", "/")
        if homepage or ERROR_TARGET.search(f.path) or re.search(
                r"\b(404|not found|pagina non trovata|page not found)\b", title, re.I):
            return "broken", "porta alla home o a una pagina d'errore"
        if not permanent:
            return "ok", None                     # redirect temporaneo: si lascia com'e'
        if site_key(o.hostname) == site_key(f.hostname):
            return "fix", None
        return "propose", "redirect permanente verso un altro dominio"
    if st in (404, 410, "dns", "refused", "ssl", "loop"):
        return "broken", {404: "pagina non trovata (404)", 410: "pagina rimossa (410)",
                          "dns": "dominio inesistente", "refused": "il server rifiuta la connessione",
                          "ssl": "certificato non valido", "loop": "redirect in loop"}[st]
    return "unverifiable", str(st)


def wayback(url, when, cfg):
    q = {"url": url}
    if when:
        q["timestamp"] = when.replace("-", "")
    api = "https://archive.org/wayback/available?" + urllib.parse.urlencode(q)
    for _ in range(2):
        try:
            r = urllib.request.urlopen(urllib.request.Request(api, headers={"User-Agent": UA_BOT}),
                                       timeout=cfg["timeout"], context=SSL_CTX)
            snap = json.load(r).get("archived_snapshots", {}).get("closest")
            if snap and snap.get("available") and str(snap.get("status", "200")).startswith("2"):
                ts = snap.get("timestamp", "")
                return {"url": snap["url"].replace("http://web.archive.org", "https://web.archive.org"),
                        "data": f"{ts[:4]}-{ts[4:6]}-{ts[6:8]}" if len(ts) >= 8 else ts}
            return None
        except Exception:
            time.sleep(3)
    return None


# ---------------------------------------------------------------- sorgenti
SRC_EXT = (".md", ".njk", ".js", ".json", ".yml", ".yaml", ".html", ".txt")


def load_sources(src):
    files = {}
    for root, dirs, fns in os.walk(src):
        dirs[:] = [d for d in dirs if d not in ("node_modules", "vendor", "fonts", "images")]
        for fn in fns:
            if fn.endswith(SRC_EXT):
                p = os.path.join(root, fn)
                try:
                    files[p] = open(p, encoding="utf-8").read()
                except Exception:
                    pass
    return files


def url_pattern(u):
    return re.compile("(?<![" + URL_CONT + "])" + re.escape(u) + "(?![" + URL_CONT + "])")


def find_in_sources(variants, sources):
    hits, seen = [], set()
    for v in variants:
        pat = url_pattern(v)
        for f, txt in sources.items():
            if (f, v) not in seen and v in txt and pat.search(txt):
                seen.add((f, v))
                hits.append((f, v))
    return hits


def source_date(text):
    m = re.search(r"^date:\s*[\"']?(\d{4}-\d{2}-\d{2})", text[:3000], re.M)
    return m.group(1) if m else None


def variants_of(raws, key):
    vs = {v for v in set(raws) | {key} if v}
    vs |= {html.escape(v, quote=False) for v in list(vs)}
    return sorted(vs, key=len, reverse=True)


def safe_new(old, new):
    if any(c in new for c in "\"'\\{}<> \t\n`"):
        return False
    return not (")" in new and ")" not in old) and not ("(" in new and "(" not in old)


# ---------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default="_site")
    ap.add_argument("--src", default="src")
    ap.add_argument("--out", default="link-report")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--internal-only", action="store_true")
    ap.add_argument("--curated", action="store_true", help="solo i link esterni dei curated, senza _site")
    ap.add_argument("--limit", type=int, default=0, help="solo per prove: controlla i primi N esterni")
    args = ap.parse_args()
    cfg = json.load(open(os.path.join(HERE, "config.json")))
    repo = os.path.dirname(os.path.abspath(args.src))
    generated = {os.path.normpath(os.path.join(repo, g)) for g in cfg["generated_sources"]}
    os.makedirs(args.out, exist_ok=True)
    t0 = time.time()

    sources = load_sources(args.src)
    if args.curated:   # solo gli external_url dei curated, senza compilare il sito
        links, int_fixes, int_broken = {}, [], []
        for f in sorted(os.listdir(os.path.join(args.src, "curated"))):
            if not f.endswith(".md"):
                continue
            txt = sources.get(os.path.join(args.src, "curated", f), "")
            m = re.search(r"^external_url:\s*[\"']?([^\"'\s]+)", txt[:4000], re.M)
            t = re.search(r"^title:\s*[\"']?(.*?)[\"']?\s*$", txt[:4000], re.M)
            n = normalize(m.group(1), "/", cfg) if m else None
            if n and n[0] == "ext":
                e = links.setdefault(n[1], {"kind": "ext", "pages": set(), "text": "", "raw": set()})
                e["pages"].add("/curated/" + f[:-3] + "/")
                e["raw"].add(m.group(1))
                e["text"] = e["text"] or (t.group(1) if t else "")
    else:
        links = collect(args.site, cfg)
        int_fixes, int_broken = check_internal(links, args.site, netlify_redirects(repo))
    ext = {k: v for k, v in links.items() if v["kind"] == "ext"}
    print(f"[link] {len(links)} link unici, {len(ext)} esterni; interni rotti {len(int_broken)}, "
          f"interni da riscrivere {len(int_fixes)}", file=sys.stderr)

    results = {}
    if not args.internal_only:
        keys = sorted(ext)[: args.limit] if args.limit else sorted(ext)
        with cf.ThreadPoolExecutor(cfg["max_workers"]) as ex:
            for k, r in zip(keys, ex.map(lambda u: follow(u, cfg), keys)):
                results[k] = r
        retry = [k for k, r in results.items() if classify(k, r, cfg)[0] in ("unverifiable", "broken")
                 and r["status"] not in (404, 410, "dns")]
        if retry:  # secondo tentativo, piu' lento, per errori di rete e server sovraccarichi
            time.sleep(20)
            with cf.ThreadPoolExecutor(4) as ex:
                for k, r in zip(retry, ex.map(lambda u: follow(u, cfg), retry)):
                    results[k] = r

    fixes, proposals, broken, unverif = [], [], [], {}
    for k, r in sorted(results.items()):
        cls, why = classify(k, r, cfg)
        e = ext[k]
        base = {"url": k, "pages": sorted(e["pages"])[:10], "text": e["text"], "raw": sorted(e["raw"])}
        if cls == "fix":
            fixes.append({**base, "old": k, "new": r["final"], "why": "redirect permanente"})
        elif cls == "propose":
            proposals.append({**base, "nuovo": r["final"], "why": why})
        elif cls == "broken":
            broken.append({**base, "why": why})
        elif cls == "unverifiable":
            h = urllib.parse.urlsplit(k).hostname
            u = unverif.setdefault(h, {"n": 0, "stati": {}, "esempi": []})
            u["n"] += 1
            u["stati"][why] = u["stati"].get(why, 0) + 1
            if len(u["esempi"]) < 2:
                u["esempi"].append(k)

    # sorgenti, data di riferimento e copia su archive.org per i rotti
    for b in broken:
        hits = find_in_sources(variants_of(b["raw"], b["url"]), sources)
        b["sorgenti"] = sorted({os.path.relpath(f, repo) for f, _ in hits})
        b["generato"] = any(os.path.normpath(f) in generated for f, _ in hits)
        dates = [d for d in (source_date(sources[f]) for f, _ in hits) if d]
        b["wayback"] = wayback(b["url"], min(dates) if dates else None, cfg)
    for p in proposals + int_broken:
        hits = find_in_sources(variants_of(p["raw"], p.get("url") or p.get("path")), sources)
        p["sorgenti"] = sorted({os.path.relpath(f, repo) for f, _ in hits})

    # correzioni sicure
    applied, skipped, touched = [], [], set()
    for fx in int_fixes + fixes:
        hits = find_in_sources(variants_of(fx["raw"], fx["old"]), sources)
        gen = sorted({os.path.relpath(f, repo) for f, _ in hits if os.path.normpath(f) in generated})
        hits = [(f, v) for f, v in hits if os.path.normpath(f) not in generated]
        new = fx["new"]
        if not hits or not safe_new(fx["old"], new):
            skipped.append({"old": fx["old"], "new": new, "pages": fx["pages"], "generato_in": gen,
                            "motivo": "non trovato nelle sorgenti (indirizzo composto da un modello o da "
                                      "dati generati)" if not hits else "nuovo indirizzo con caratteri a rischio"})
            continue
        files = set()
        for f, v in hits:
            target = new
            if fx["old"].startswith("/") and html.unescape(v).startswith("http"):
                target = html.unescape(v).replace(fx["old"], new, 1)   # interno scritto per esteso
            newv = html.escape(target, quote=False) if v != html.unescape(v) else target
            sources[f], n = url_pattern(v).subn(newv, sources[f])
            if n:
                files.add(f)
        touched |= files
        applied.append({"old": fx["old"], "new": new, "why": fx["why"],
                        "files": sorted(os.path.relpath(f, repo) for f in files), "generato_anche_in": gen})
    if args.apply:
        for f in touched:
            open(f, "w", encoding="utf-8").write(sources[f])

    for lst in (broken, proposals, int_broken):
        for x in lst:
            x.pop("raw", None)
    report = {
        "data": dt.date.today().isoformat(), "durata_s": round(time.time() - t0),
        "conteggi": {"link_unici": len(links), "esterni": len(ext), "esterni_controllati": len(results),
                     "corretti": len(applied), "rotti_esterni": len(broken),
                     "proposte_redirect": len(proposals), "interni_rotti": len(int_broken),
                     "non_applicati": len(skipped),
                     "non_verificabili": sum(u["n"] for u in unverif.values())},
        "corretti": applied, "non_applicati": skipped, "rotti_esterni": broken,
        "proposte_redirect": proposals, "interni_rotti": int_broken,
        "non_verificabili": dict(sorted(unverif.items(), key=lambda kv: -kv[1]["n"])),
    }
    # i "non applicati" sono redirect che per il lettore funzionano: si segnalano, non sono residui
    report["residui"] = len(broken) + len(proposals) + len(int_broken)
    json.dump(report, open(os.path.join(args.out, "report.json"), "w"), ensure_ascii=False, indent=1)
    open(os.path.join(args.out, "report.md"), "w").write(render_md(report))
    print(f"[link] fatto in {report['durata_s']} s: {json.dumps(report['conteggi'])}", file=sys.stderr)


def render_md(r):
    c = r["conteggi"]
    L = [f"## Controllo dei link — {r['data']}", "",
         f"{c['link_unici']} link unici, {c['esterni_controllati']} esterni controllati. "
         f"Corretti: **{c['corretti']}**. Da decidere: **{r['residui']}**. "
         f"Non verificabili (paywall, blocchi anti-bot, server lenti), lasciati come sono: "
         f"{c['non_verificabili']}.", ""]
    if r["corretti"]:
        L += ["### Corretti automaticamente", "", "Nel sito entrano solo se accetti la pull request.", ""]
        for x in r["corretti"]:
            g = f" — compare anche in {', '.join(x['generato_anche_in'])}: va corretto alla fonte" \
                if x["generato_anche_in"] else ""
            L.append(f"- {x['old']} → {x['new']} ({x['why']}; {', '.join(x['files'])}){g}")
        L.append("")
    if r["rotti_esterni"]:
        L += ["### Link esterni morti (proposta, non applicata)", ""]
        for b in r["rotti_esterni"]:
            wb = f"copia archiviata del {b['wayback']['data']}: {b['wayback']['url']}" if b["wayback"] \
                else "nessuna copia su archive.org"
            gen = " — viene da Zotero: si corregge li'" if b["generato"] else ""
            L.append(f"- {b['url']} — {b['why']}. {wb}. In: {', '.join(b['sorgenti']) or 'sorgente non trovata'}{gen}")
        L.append("")
    if r["proposte_redirect"]:
        L += ["### Spostati su un altro dominio (da confermare)", ""]
        for p in r["proposte_redirect"]:
            L.append(f"- {p['url']} → {p['nuovo']} (in: {', '.join(p['sorgenti']) or 'sorgente non trovata'})")
        L.append("")
    if r["interni_rotti"]:
        L += ["### Link interni rotti", ""]
        for b in r["interni_rotti"]:
            sim = "; simili: " + ", ".join(b["simili"]) if b["simili"] else ""
            L.append(f"- {b['path']} — nelle pagine {', '.join(b['pages'][:3])}{sim}")
        L.append("")
    if r["non_applicati"]:
        L += ["### Redirect che funzionano ma non si correggono da qui", ""]
        for x in r["non_applicati"]:
            L.append(f"- {x['old']} → {x['new']}: {x['motivo']}")
        L.append("")
    if r["non_verificabili"]:
        L += ["<details><summary>Non verificabili, per dominio</summary>", ""]
        for h, u in list(r["non_verificabili"].items())[:40]:
            L.append(f"- {h}: {u['n']} ({', '.join(f'{k}×{v}' for k, v in u['stati'].items())})")
        L += ["", "</details>", ""]
    return "\n".join(L)


if __name__ == "__main__":
    main()
