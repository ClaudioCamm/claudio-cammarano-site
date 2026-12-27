// Controluce — opere accanto alle voci dell'indice (vedi /colophon/#controluce).
//
// Uno spunto, non una scheda: le opere stanno solo nelle pagine dei concetti,
// più la striscia in home e il badge nell'indice. Niente pagina propria,
// niente Curated, feed, catene, carta. Peso 0 nella Geometria.
//
// Campi
// - tipo: "opera" (arti visive, performance) | "musica"
// - edizione: riga sotto l'autore («Padiglione…, Venezia, 2026», «Album · 2024»)
// - data: giorno dell'assegnazione (ENTIA, regola 6: il criterio è datato)
// - funzione: una delle sei di ENTIA (slug di entia.funzioni)
// - succede: che cosa fa l'opera, sotto i 250 caratteri. Si parte da ciò che si vede
//   e si sente (spazio, corpi, suono, luce), non dal riassunto del tema
// - voci: da 1 a 3, la prima è la principale. Per ciascuna:
//     nome     concetto esistente
//     modo     "interpretazione" (l'opera parla di ciò di cui parla la voce)
//              "uso"             (sono io a portarla su una voce che non tematizza)
//              "fonte"           (vale come documento di un fatto)
//              Nel dubbio, uso. Una sola modalità per coppia opera-voce: se
//              l'opera ne parla e io aggiungo qualcosa, è interpretazione e
//              il mio contributo va nel dubbio.
//     Nei testi i titoli delle opere (album, libri, film, mostre) vanno in
//     corsivo con *…*: «chiude la trilogia aperta da *Persona*».
//     aggiunge che cosa aggiunge a quella voce, sotto i 250 caratteri
//     dubbio   facoltativo, sotto i 250: una domanda mia
// - link: { url, label } — per le opere; per la musica il link è Spotify
// - video: { url, label } — facoltativo: solo video ufficiali (istituzione, padiglione,
//   artista), come link, mai incorporati
// - immagine: { commons: "File:…" } — la scarica e verifica lo script
//     scripts/controluce/immagini.mjs, solo con licenza PD, CC0, CC BY, CC BY-SA.
//     fuoco (facoltativo): il punto da tenere nel ritaglio 16:10, es. "50% 24%"
// - spotify: indirizzo dell'album (Condividi → Copia link). Copertina, etichetta
//     e anno arrivano da Spotify alla build (src/_data/controluceSpotify.js).
//
// Il colore non si sceglie: discende dal Tema della voce (lib/opere.js).
// Ordine: a parità di data, in home va l'ultima del file.

module.exports = [
  {
    id: "verhoeven-the-fortress",
    tipo: "opera",
    titolo: "The Fortress",
    autore: "Dries Verhoeven",
    edizione: "Padiglione Paesi Bassi, Biennale Arte, Venezia, 2026",
    data: "2026-12-27",
    funzione: "elementi-di-scenario",
    succede: "Si entra nel padiglione di Rietveld, vetro e luce; poi le serrande di metallo calano sulle finestre e resta il buio. Lì dentro una voce cruda: uno dei tredici performer dà corpo all’istinto di difendersi.",
    voci: [
      { nome: "democrazia di guerra", modo: "interpretazione",
        aggiunge: "Il concetto descrive una democrazia che si arma per restare tale; la fortezza mostra cosa succede ai corpi quando la paura diventa architettura.",
        dubbio: "Chiudere il pubblico dentro per fargli sentire la paura: è un’esperienza critica o un’emozione che il visitatore consuma ed esce?" }
    ],
    link: { url: "https://www.labiennale.org/en/art/2026/netherlands", label: "Scheda della Biennale" },
    video: { url: "https://www.mondriaanfonds.nl/en/activities/venice-biennale/", label: "Video della mostra" },
    immagine: null
  },
  {
    id: "burska-kotowski-liquid-tongues",
    tipo: "opera",
    titolo: "Liquid Tongues",
    autore: "Bogna Burska, Daniel Kotowski",
    edizione: "Padiglione Polonia, Biennale Arte, Venezia, 2026",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Due schermi. Sott’acqua, in una piscina, un coro di persone udenti e sorde interpreta il canto delle balene, in inglese parlato e nei segni internazionali: bolle, gesti rallentati dall’acqua.",
    voci: [
      { nome: "Wittgenstein, Ludwig", modo: "uso",
        aggiunge: "«Se un leone potesse parlare, noi non potremmo capirlo»: per Wittgenstein capire una lingua vuol dire condividere una forma di vita. Qui un coro prova a condividerla con le balene." }
    ],
    link: { url: "https://zacheta.art.pl/en/wystawy/jezyki-z-wody-61-miedzynarodowa-wystawa-sztuki-w-wenecji", label: "Scheda della Zachęta" },
    immagine: null
  },
  {
    id: "paglen-most-merciful-thing",
    tipo: "opera",
    titolo: "the most merciful thing in the world",
    autore: "Trevor Paglen",
    edizione: "FotoFocus Biennial, Cincinnati, 2026",
    data: "2026-12-27",
    funzione: "dato-che-corregge",
    succede: "Cieli quasi vuoti dove, a guardare bene, passa un satellite spia; edifici anonimi che sono basi segrete; volti visti come li vede una macchina. Vent’anni di foto e video, tra teleobiettivo e visione artificiale.",
    voci: [
      { nome: "capitalismo della sorveglianza", modo: "fonte",
        aggiunge: "Il concetto parla di chi osserva senza essere visto; Paglen rovescia il punto di vista e fotografa gli osservatori." }
    ],
    link: { url: "https://fotofocus.org/exhibition/trevor-paglen", label: "Scheda della mostra" },
    immagine: { commons: "File:National Security Agency, 2013.jpg" }
  },
  {
    id: "operator-human-unreadable",
    tipo: "opera",
    titolo: "Human Unreadable, Act III",
    autore: "Operator (Ania Catherine, Dejha Ti)",
    edizione: "Whitney Museum, New York, 2026",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Due corpi diventano codice e poi si sfaldano, immagine dopo immagine, fino a non riconoscersi. Nell’atto finale, al Whitney, il duo Operator porta in scena anche la propria relazione.",
    voci: [
      { nome: "mito del dato", modo: "interpretazione",
        aggiunge: "Il mito del dato promette che misurare basti a capire; qui il corpo tradotto in dati diventa meno leggibile, non di più.",
        dubbio: "Se un corpo ridotto a dati resta illeggibile, perché continuiamo ad affidare ai dati il giudizio sulle persone?" }
    ],
    link: { url: "https://operator.la/", label: "Il progetto, dal sito di Operator" },
    immagine: null
  },
  {
    id: "marracash-persona",
    tipo: "musica",
    titolo: "Persona",
    autore: "Marracash",
    edizione: "Album · 2019",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Un disco come un corpo aperto: ogni traccia ha per sottotitolo una parte del corpo, e la voce passa dal personaggio spavaldo alla persona che lo regge, fra rabbia e confessione.",
    voci: [
      { nome: "capitale simbolico", modo: "uso",
        aggiunge: "Il capitale simbolico di Bourdieu si accumula e si spende; qui si vede quanto costa a chi lo incarna, e che cosa succede quando non coincide più con la persona.",
        dubbio: "Se il riconoscimento è un capitale, chi lo amministra: l’artista, l’etichetta o il pubblico che lo concede?" }
    ],
    spotify: "https://open.spotify.com/album/19iZTn6IM82raMquk5Z7Ul"
  },
  {
    id: "marracash-noi-loro-gli-altri",
    tipo: "musica",
    titolo: "Noi, loro, gli altri",
    autore: "Marracash",
    edizione: "Album · 2021",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "La voce esce di casa e il suono si fa più scuro: l’io sezionato di *Persona* diventa un noi, un loro e degli altri, cioè appartenenze, distanze, classi. Secondo capitolo della trilogia.",
    voci: [
      { nome: "disuguaglianze", modo: "interpretazione",
        aggiunge: "Il concetto misura le distanze fra gruppi; il disco le mostra come il prolungamento di un conflitto che in *Persona* riguardava una sola persona." }
    ],
    spotify: "https://open.spotify.com/album/2UgbcJeoUQ0m1gbLZNDZgp"
  },
  {
    id: "marracash-e-finita-la-pace",
    tipo: "musica",
    titolo: "È finita la pace",
    autore: "Marracash",
    edizione: "Album · Island · 2024",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Arriva a sorpresa, senza annuncio. In copertina l’artista è chiuso in una bolla; dentro, i conflitti di *Persona*, portati nel sociale con *Noi, loro, gli altri*, esplodono. Chiude la trilogia.",
    voci: [
      { nome: "economia dell'attenzione", modo: "interpretazione",
        aggiunge: "Il concetto misura l’attenzione come risorsa scarsa; il disco racconta che cosa resta delle persone quando l’attenzione diventa l’unica moneta, compresa quella dell’artista." }
    ],
    spotify: "https://open.spotify.com/album/6nyZbMYKNZyhaFx559HpQo"
  },
  {
    id: "raye-this-music-may-contain-hope",
    tipo: "musica",
    titolo: "This Music May Contain Hope",
    autore: "RAYE",
    edizione: "Album · 2026",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Diciassette brani in quattro stagioni, dal buio alla luce: archi, fiati, cori, l’ampiezza di un musical, con Hans Zimmer e Al Green. Lo pubblica da indipendente, per non farsi imporre regole.",
    voci: [
      { nome: "industrie creative", modo: "interpretazione",
        aggiunge: "Il concetto descrive un settore in cui chi produce decide il formato; Raye rovescia il rapporto e si tiene il formato, a costo di produrselo da sé." },
      { nome: "indipendenza editoriale", modo: "uso",
        aggiunge: "Gli editori indipendenti difendono il catalogo dalle logiche della grande distribuzione; Raye fa lo stesso con un solo disco, dal lato dell’autore." }
    ],
    spotify: "https://open.spotify.com/album/3ZN01xzenGMhWHdC5kfAe9"
  },
  {
    id: "rosalia-lux",
    tipo: "musica",
    titolo: "Lux",
    autore: "Rosalía",
    edizione: "Album · Columbia · 2025",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Una voce che passa dal sussurro al canto lirico, in tredici lingue, sopra la London Symphony Orchestra e un coro: diciotto brani sulla mistica femminile e sulla trascendenza.",
    voci: [
      { nome: "Eco, Umberto", modo: "uso",
        aggiunge: "Eco lo disse ad Arles nel 1993: la lingua dell’Europa è la traduzione. Rosalía la mette in pratica cantando in tredici lingue invece di sceglierne una." }
    ],
    spotify: "https://open.spotify.com/album/3goLwu2fkSSmghikOcVufU"
  },
  {
    id: "holzinger-seaworld-venice",
    tipo: "opera",
    titolo: "Seaworld Venice",
    autore: "Florentina Holzinger",
    edizione: "Padiglione Austria, Biennale Arte, Venezia, 2026",
    data: "2026-12-27",
    funzione: "strumento-concettuale",
    succede: "Un padiglione che è insieme parco acquatico, depuratore e chiesa. Nel cortile una performer vive in una vasca alimentata dall’urina dei visitatori, per tutta la Biennale; dentro, ogni giorno, corpi, acqua, campane.",
    voci: [
      { nome: "iperoggetti", modo: "interpretazione",
        aggiunge: "Un iperoggetto non si vede tutto insieme; qui il collasso dei sistemi si attraversa in un padiglione, e il visitatore ne fa parte, perché ciò che produce alimenta l’opera." },
      { nome: "femminismo", modo: "interpretazione",
        aggiunge: "La critica l’ha letta come resistenza femminista: un padiglione nazionale occupato da corpi che non si lasciano soltanto guardare." },
      { nome: "lavoro invisibile", modo: "uso",
        aggiunge: "Il lavoro invisibile qui è in piena vista: corpi che reggono l’opera ogni giorno. Non per questo smette di essere lavoro.",
        dubbio: "Un’opera sulla nostra complicità con i sistemi che collassano chiede a dei performer di abitarla sette mesi, negli orari di apertura. Quando la denuncia diventa un turno, dove finisce la scelta e comincia il lavoro culturale sfruttato?" }
    ],
    link: { url: "https://www.labiennale.org/it/arte/2026/austria", label: "Scheda della Biennale" },
    immagine: { commons: "File:Florentina Holzinger - Seaworld Venice - Biennale di Venezia 2026 BHO-0024.jpg", fuoco: "50% 24%" }
  }
];
