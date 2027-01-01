// Controluce — opere accanto alle voci dell'indice (vedi /colophon/#controluce).
//
// Uno spunto, non una scheda: le opere stanno solo nelle pagine dei concetti,
// più la striscia in home e il badge nell'indice. Niente pagina propria,
// niente Curated, feed, catene, carta. Peso 0 nella Geometria.
//
// Campi
// - tipo: "opera" (arti visive, performance) | "musica" | "film" | "fumetto"
//   (film e fumetti come le opere: link obbligatorio, immagine facoltativa)
// - edizione: riga sotto l'autore («Padiglione…, Venezia, 2026», «Album · 2024»)
// - data: giorno dell'assegnazione (ENTIA, regola 6: il criterio è datato)
// - funzione: una delle sei di ENTIA (slug di entia.funzioni)
// - succede: che cosa fa l'opera, sotto i 250 caratteri. Si parte da ciò che si vede
//   e si sente (spazio, corpi, suono, luce), non dal riassunto del tema
// - voci: almeno una, senza tetto; la prima è la principale. Ogni voce in più deve
//   avere un «aggiunge» suo, che non ripeta quello delle altre. Per ciascuna:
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
//     succede  facoltativo, sotto i 250: «Che cosa succede» visto da questa voce,
//              al posto di quello dell'opera. Serve quando la stessa opera mostra
//              cose diverse a voci diverse. Se ogni voce ha il suo, quello
//              dell'opera si può omettere
// - link: { url, label } — per le opere; per la musica il link è Spotify
// - video: { url, label } — facoltativo: solo video ufficiali (istituzione, padiglione,
//   artista), come link, mai incorporati
// - immagine: { commons: "File:…" } — la scarica e verifica lo script
//     scripts/controluce/immagini.mjs, solo con licenza PD, CC0, CC BY, CC BY-SA.
//     fuoco (facoltativo): il punto da tenere nel ritaglio 16:10, es. "50% 24%"
//   oppure immagine: { copertina: { file, edizione, fonte: { url, label }, scarica } } — per
//     fumetti e libri: la copertina intera e piccola accanto al titolo, come per i dischi.
//     Il file sta in src/images/controluce/ (scarica: indirizzo da cui lo prende
//     scripts/copertine/scarica.mjs). Finché il file non c'è, non compare.
//   oppure immagine: { stampa: { file, autore, concessione, via, data, fonte } } — una foto
//     messa a disposizione della stampa da chi produce l'opera (via: "press kit") o
//     concessa per iscritto (via: "permesso"): file in src/images/controluce/,
//     autore della foto, chi la diffonde o concede, giorno in cui è stata presa o
//     concessa, pagina della fonte. Solo per parlare di quell'opera; si toglie su
//     richiesta di chi ne ha i diritti
// - spotify: indirizzo dell'album (Condividi → Copia link). Copertina, etichetta
//     e anno arrivano da Spotify alla build (src/_data/controluceSpotify.js).
//
// - autoreVoci (facoltativo): le voci dell'indice che sono l'autore dell'opera
//   (es. ["Miyazaki, Hayao", "Studio Ghibli"]). Nella pagina di quella voce compare
//   l'elenco delle sue opere in Controluce. Solo se la voce esiste già: non si crea
//   una voce per un autore citato in Controluce.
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
    link: { url: "https://www.operator.la/", label: "Il progetto, dal sito di Operator" },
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
        succede: "Nel cortile una performer vive in una vasca alimentata dall’urina dei visitatori, depurata dal padiglione. Chi entra non guarda il ciclo dell’acqua da fuori: ci passa dentro, e lo alimenta.",
        aggiunge: "Un iperoggetto non si vede tutto insieme; qui il collasso dei sistemi si attraversa in un padiglione, e il visitatore ne fa parte, perché ciò che produce alimenta l’opera." },
      { nome: "femminismo", modo: "interpretazione",
        succede: "Un padiglione nazionale trasformato in parco acquatico e in chiesa, abitato ogni giorno da corpi di performer, fra acqua e campane: corpi che stanno al centro dell’opera e non si lasciano soltanto guardare.",
        aggiunge: "La critica l’ha letta come resistenza femminista: un padiglione nazionale occupato da corpi che non si lasciano soltanto guardare." },
      { nome: "lavoro invisibile", modo: "uso",
        succede: "Per tutta la Biennale, negli orari di apertura, una performer vive nella vasca del cortile e altri corpi tengono in piedi l’opera all’interno, ogni giorno. Il lavoro è la sostanza stessa del padiglione.",
        aggiunge: "Il lavoro invisibile qui è in piena vista: corpi che reggono l’opera ogni giorno. Non per questo smette di essere lavoro.",
        dubbio: "Un’opera sulla nostra complicità con i sistemi che collassano chiede a dei performer di abitarla sette mesi, negli orari di apertura. Quando la denuncia diventa un turno, dove finisce la scelta e comincia il lavoro culturale sfruttato?" }
    ],
    link: { url: "https://www.labiennale.org/it/arte/2026/austria", label: "Scheda della Biennale" },
    immagine: { commons: "File:Florentina Holzinger - Seaworld Venice - Biennale di Venezia 2026 BHO-0024.jpg", fuoco: "50% 24%" }
  },
  {
    id: "lichtenstein-bellagio-hotel-mural",
    tipo: "opera",
    titolo: "Bellagio Hotel Mural: Still Life with Reclining Nude (Study)",
    autore: "Roy Lichtenstein",
    edizione: "Moynihan Train Hall, New York, 2026 (studio del 1997)",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Davanti a una stazione, 500 persone in fila ricevono un punto adesivo numerato e lo attaccano al suo posto. Il primo lo mette il figlio dell’artista. Alla fine lo studio di un murale mai realizzato è grande sei metri per quattro.",
    voci: [
      { nome: "morte dell'autore",
        modo: "uso",
        succede: "Lo studio è del 1997, l’ultimo anno di vita di Lichtenstein. Ventinove anni dopo 500 persone attaccano ciascuna un punto numerato al posto assegnato. Il primo lo mette il figlio; una targa elenca tutti i nomi.",
        aggiunge: "Qui succede il contrario dello slogan. A produrre l’opera sono in cinquecento, ma nessuno ne diventa autore: il disegno resta di Lichtenstein e il primo punto spetta all’erede." },
      { nome: "marketing",
        modo: "fonte",
        succede: "Davanti a Moynihan Train Hall, la stazione più frequentata di New York, chi attacca un punto al murale riceve un biglietto gratuito per la mostra del Whitney. Il progetto è firmato con l’agenzia BBDO.",
        aggiunge: "Per il Whitney, quasi il 70% della Gen Z riconosce le opere di Lichtenstein, ma più della metà non sa dirne il nome. Ogni punto valeva un biglietto per *Roy Lichtenstein: Like New*.",
        dubbio: "È un’opera di Lichtenstein completata dal pubblico, o una campagna di BBDO firmata Lichtenstein?" }
    ],
    link: {"url":"https://whitney.org/events/moynihan-26-lichtenstein-community-mural","label":"Scheda del Whitney"},
    immagine: null
  },
  {
    id: "turrell-blue-sea-sky",
    tipo: "opera",
    titolo: "Blue Sea Sky",
    autore: "James Turrell",
    edizione: "Superblue Miami, 2026",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Una stanza dalle pareti bianche piena di una luce uniforme che cambia di intensità e colore, dal blu dell’acqua all’arancio del tramonto. Chi entra smette di capire quanto sono lontane le pareti.",
    voci: [
      { nome: "embodied mind",
        modo: "uso",
        aggiunge: "La profondità non è nello spazio ma nel modo in cui un corpo lo esplora. Basta togliergli ogni punto di riferimento, e la stanza scompare." }
    ],
    link: {"url":"https://www.superblue.com/","label":"Superblue"},
    immagine: null
  },
  {
    id: "bruegel-paesaggio-inverno-trappola",
    tipo: "opera",
    titolo: "Paesaggio d’inverno con pattinatori e trappola per uccelli",
    autore: "Pieter Bruegel il Vecchio",
    edizione: "Musei reali di belle arti del Belgio, Bruxelles, 1565",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Un fiume gelato attraversa un villaggio e la sua chiesa. Sul ghiaccio si pattina e si gioca. In primo piano, fra i rovi, una porta di legno retta da un bastone aspetta gli uccelli; più in basso c’è un buco aperto nel ghiaccio.",
    voci: [
      { nome: "rischio modale",
        modo: "uso",
        succede: "Un fiume gelato, un villaggio, pattinatori. In primo piano una porta di legno retta da un bastone aspetta gli uccelli; più in basso, un buco aperto nel ghiaccio. Nessun uccello è ancora preso, nessuno è ancora caduto.",
        aggiunge: "Nel quadro non succede niente di male, ma il pericolo sta a un passo, nel buco e nella trappola. È la vicinanza dell’evento, non la sua probabilità: la distinzione di Pritchard, dipinta." },
      { nome: "dignità del rischio",
        modo: "uso",
        succede: "Sul fiume gelato del villaggio si pattina, si gioca a *kolf* e a una specie di curling. Il buco aperto per prendere l’acqua è lì accanto, e nessuno resta a riva.",
        aggiunge: "Nessuno resta a riva. Il ghiaccio che può cedere è lo stesso su cui si gioca, e il rischio è il prezzo del pattinare." }
    ],
    link: {"url":"https://fine-arts-museum.be/nl/de-collectie/pieter-i-bruegel-winterlandschap-met-schaatsers-en-vogelknip?artist=bruegel-brueghel-pieter-i-1","label":"Scheda del museo"},
    immagine: {"commons":"File:Bruegel, Pieter (I) - Winterlandschap met schaatsers en vogelknip, 1565.jpg"}
  },
  {
    id: "csi-linea-gotica",
    tipo: "musica",
    titolo: "Linea Gotica",
    autore: "C.S.I.",
    edizione: "Album · 1996",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Un disco più duro del primo, costruito sulle chitarre elettriche. Si apre con *Cupe vampe*, sul rogo della biblioteca di Sarajevo durante l’assedio; *Blu* e la canzone che dà il titolo guardano alla Resistenza.",
    voci: [
      { nome: "memoria storica",
        modo: "interpretazione",
        aggiunge: "Il titolo è la linea di difesa tedesca in Italia, la guerra è quella in Bosnia. La memoria della Resistenza non commemora: serve a riconoscere il presente." },
      { nome: "Europa",
        modo: "interpretazione",
        aggiunge: "Nel 1996 l’Europa che si credeva pacificata vede tornare la guerra a poche ore da casa. Il disco la registra mentre accade, non a distanza." },
      { nome: "biblioteca pubblica",
        modo: "uso",
        aggiunge: "La voce segue la biblioteca come servizio che cambia. *Cupe vampe* ricorda che può essere anche un bersaglio: bruciarla vuol dire colpire la memoria comune di una città." }
    ],
    spotify: "https://open.spotify.com/album/2b0Vk2WtKMTJ9tDSbbypqR"
  },
  {
    id: "csi-tabula-rasa-elettrificata",
    tipo: "musica",
    titolo: "Tabula rasa elettrificata",
    autore: "C.S.I.",
    edizione: "Album · 1997",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Nato da un viaggio di Ferretti e Zamboni in Mongolia, è un disco lungo e poco immediato. Per una settimana fu il più venduto in Italia, davanti a *Be Here Now* degli Oasis.",
    voci: [
      { nome: "industrie creative",
        modo: "fonte",
        aggiunge: "Un gruppo che aveva scelto di non legarsi a una major e si era fatto un’etichetta propria porta in testa alla classifica un disco difficile: il centro del mercato, senza adattarsi al mercato." }
    ],
    spotify: "https://open.spotify.com/album/0VQoqsqNipNqDijK9Z2X8w"
  },
  {
    id: "csi-ko-de-mondo",
    tipo: "musica",
    titolo: "Ko de mondo",
    autore: "C.S.I.",
    edizione: "Album · 1994",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Registrato in una quarantina di giorni in un agriturismo del Finistère, la fine della terra in Bretagna. È il primo disco dopo i CCCP: chiude un’esperienza e l’idea di Europa in cui il gruppo era cresciuto.",
    voci: [
      { nome: "idea di Occidente",
        modo: "interpretazione",
        aggiunge: "Nella voce «Occidente» è anche una graduatoria. Qui la graduatoria si rovescia: un Occidente vecchio ed esangue, guardato da un Est che non è un luogo ma un mito.",
        dubbio: "Leggo il disco come reazionario. La parabola politica di Ferretti era già scritta qui, o la vediamo perché sappiamo com’è andata?" },
      { nome: "gharbzadegi",
        modo: "uso",
        aggiunge: "L’antioccidentalismo nasce dentro le società occidentalizzate, dice la voce. Qui nasce in Emilia, nel pieno dell’Occidente. E la cultura letta come contagio ha uno sbocco politico prevedibile." }
    ],
    spotify: "https://open.spotify.com/album/0Us2YMPWFS6rzXOyUG1Eyy"
  },
  {
    id: "radiohead-ok-computer",
    tipo: "musica",
    titolo: "OK Computer",
    autore: "Radiohead",
    edizione: "Album · 1997",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "A metà del disco, in *Fitter Happier*, non canta nessuno: una voce sintetica, «Fred» di SimpleText per Macintosh, recita un elenco di buoni propositi. Intorno, un disco su consumo, alienazione e ansia per la tecnica.",
    voci: [
      { nome: "utopia tecnologica",
        modo: "interpretazione",
        aggiunge: "La voce chiede chi stabilisca che cosa sia il paradiso promesso. Qui lo stabilisce una macchina, che elenca la felicità come una lista di efficienze e la recita senza crederci." }
    ],
    spotify: "https://open.spotify.com/album/6dVIqQ8qmQ5GBnJ9shOYGE"
  },
  {
    id: "radiohead-in-rainbows",
    tipo: "musica",
    titolo: "In Rainbows",
    autore: "Radiohead",
    edizione: "Album · 2007",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Dieci brani pubblicati il 10 ottobre 2007 solo in download, a un prezzo deciso da chi scaricava, zero compreso. È il primo disco dopo la fine del contratto con EMI; nei negozi arriva a fine anno.",
    voci: [
      { nome: "commoditizzazione",
        modo: "fonte",
        aggiunge: "Secondo comScore il 62% non pagò nulla, e i Radiohead contestarono il dato. Poi l’album andò primo nel Regno Unito e negli Stati Uniti: il file era diventato merce, il valore stava altrove." },
      { nome: "segnale costoso",
        modo: "uso",
        aggiunge: "Pagare un disco che si può avere gratis è un segnale che costa, e per questo dice qualcosa. Il prezzo zero non cancella il valore: lo rende leggibile in chi paga." }
    ],
    spotify: "https://open.spotify.com/album/5vkqYmiPBYLaalcmjujWxK"
  },
  {
    id: "nin-year-zero",
    tipo: "musica",
    titolo: "Year Zero",
    autore: "Nine Inch Nails",
    edizione: "Album · 2007",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Prima del disco arrivano gli indizi: lettere evidenziate sulle magliette del tour, siti di un futuro inventato, una chiavetta USB nel bagno di un concerto a Lisbona con un brano inedito. Il disco racconta gli Stati Uniti nel 2022.",
    voci: [
      { nome: "propaganda",
        modo: "interpretazione",
        aggiunge: "Un regime immaginario che governa l’informazione, raccontato con falsi siti e falsi documenti. La voce sposta l’attenzione dal messaggio al canale: qui il canale è l’opera stessa." },
      { nome: "gamification",
        modo: "fonte",
        aggiunge: "La voce descrive l’esperienza progettata come un gioco. *Year Zero* ne è il caso documentato: per ascoltare il disco prima dell’uscita bisognava cercare, decifrare, giocare." }
    ],
    spotify: "https://open.spotify.com/album/0hdOzMPrGJiGjX3epBP8NN"
  },
  {
    id: "nin-the-downward-spiral",
    tipo: "musica",
    titolo: "The Downward Spiral",
    autore: "Nine Inch Nails",
    edizione: "Album · 1994",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Un concept album raccontato in prima persona: la discesa di un protagonista misantropo verso la disumanizzazione e la perdita di ogni controllo, fino al suicidio.",
    voci: [
      { nome: "potere dei media",
        modo: "fonte",
        succede: "A metà anni Novanta William Bennett e C. Delores Tucker chiedono a un dirigente della Warner di leggere ad alta voce il testo di *Big Man with a Gun*. Nel 1999 il disco finisce in un’audizione del Senato sulla violenza venduta ai minori.",
        aggiunge: "Il cattivo come diagnosi, non come modello. La maschera di Reznor mette in scena il potere che i suoi accusatori davano per scontato, l’effetto diretto dei media.",
        dubbio: "Dopo Columbine si seppe che uno degli autori si identificava con il protagonista. Un effetto piccolo sulla media può restare grande su pochi: l’antidoto vale per tutti?" },
      { nome: "thymos",
        modo: "uso",
        succede: "Il protagonista parla in prima persona: disprezzo per gli altri e per sé, il sesso come possesso, il potere come risposta a un riconoscimento che non arriva.",
        aggiunge: "Il risentimento di chi non è riconosciuto, trasformato in disprezzo e in potere sull’altro: la grammatica della manosfera, raccontata dall’interno vent’anni prima che avesse un nome." },
      { nome: "femminismo",
        modo: "uso",
        succede: "*Closer* fu preso per un inno al sesso; Reznor lo definì «supernegative and superhateful», un brano di disprezzo di sé. MTV censurò il video.",
        aggiunge: "Un mondo visto solo dal maschile, e il suo esito. Il disco lo mostra dall’interno, e lo mostra come rovina, non come modello.",
        dubbio: "Un disco in prima persona di un misantropo si può ascoltare come denuncia o come modello: da che cosa si capisce che è una critica?" }
    ],
    spotify: "https://open.spotify.com/album/7a7arAXDE0BiaMgHLhdjGF"
  },
  {
    id: "oyen-antigone",
    tipo: "opera",
    titolo: "Antigone",
    autore: "Alan Lucien Øyen, winter guests",
    edizione: "Teatro Argentina, Roma, 2025; Athens Epidaurus Festival, 2026",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Nove interpreti, alcuni del Tanztheater Wuppertal di Pina Bausch, fra sette pareti di legno che ruotano e diventano le porte di Tebe, un letto, un tetto. Movimento e parola si alternano; telecamere dal vivo proiettano i corpi sulle pareti.",
    voci: [
      { nome: "femminicidio",
        modo: "interpretazione",
        succede: "Antigone non ha un volto solo: il ruolo passa a tutte le interpreti. Una di loro si presenta più volte con nomi di donne reali e mitiche, e in scena scorrono elenchi di nomi di vittime della violenza.",
        aggiunge: "La voce difende la categoria perché misura un pattern che i dati mostrano. Lo spettacolo fa il lavoro inverso, e complementare: ai numeri restituisce i nomi, uno per uno.",
        dubbio: "Una recensione romana obietta che fare di tutte le donne un’unica Antigone le appiattisce in una vittima, mentre nel mito è una ribelle consapevole. Moltiplicarla la rende visibile o la cancella?" },
      { nome: "hybris",
        modo: "interpretazione",
        succede: "Le pareti di legno sono le porte di Tebe, e la domanda dichiarata è che cosa voglia dire agire quando legge e giustizia si separano. Alla fine del secondo atto, sulla schiena di un interprete, col gesso: vergogna, giustizia, incesto, onore.",
        aggiunge: "Nel testo le hybris sono due: l’inflessibilità di Creonte e la testardaggine di Antigone, chiusa nei soli legami di sangue. A lei la si perdona perché il potere sta tutto dall’altra parte, e gli errori di Creonte li pagano tutti.",
        dubbio: "Attualizzata, Antigone diventa vittima e non può più avere colpe. Ma senza colpa perde anche l’agency: si può restituirle la responsabilità senza dare ragione a Creonte?" },
      { nome: "Nussbaum, Martha",
        modo: "uso",
        aggiunge: "In *The Fragility of Goodness* (1986) Nussbaum legge Creonte e Antigone come due semplificazioni dei valori in conflitto. È ciò che l’attualizzazione lascia fuori, ed è ciò che fa di *Antigone* una tragedia." },
      { nome: "contrappesi istituzionali",
        modo: "uso",
        aggiunge: "Nella voce un contrappeso esiste se produce un atto pubblico. A Tebe c’è solo l’avvertimento di Tiresia, che Creonte ascolta troppo tardi: gli errori di chi comanda senza contrappesi li pagano tutti." }
    ],
    link: {"url":"https://winterguests.com/productions/antigone","label":"Scheda di winter guests"},
    video: {"url":"https://vimeo.com/1108470045","label":"Teaser ufficiale"},
    immagine: { stampa: { file: "oyen-antigone.jpg", autore: "Mats Bäcker", concessione: "Athens Epidaurus Festival", via: "press kit", data: "2026-12-29", fonte: "https://www.aefestival.gr/en/antigone" }, fuoco: "50% 0%" }
  },
  {
    id: "miyazaki-nausicaa",
    tipo: "film",
    titolo: "Nausicaä della Valle del vento",
    autore: "Hayao Miyazaki",
    edizione: "Film · Topcraft · 1984",
    autoreVoci: ["Miyazaki, Hayao"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Mille anni dopo i Sette giorni di fuoco, una giungla tossica piena di insetti giganti avanza sulle terre degli uomini. Un impero vuole bruciarla con un’arma antica; Nausicaä scopre che le sue piante, sottoterra, depurano il suolo.",
    voci: [
      { nome: "iperoggetti",
        modo: "interpretazione",
        aggiunge: "Gli uomini vedono della giungla solo la superficie e la chiamano veleno; quello che fa davvero, depurare, avviene sottoterra e su scale di secoli. Un iperoggetto è proprio questo: reale, e mai visibile tutto insieme." }
    ],
    link: {"url":"https://www.ghibli.jp/works/nausicaa/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-nausicaa.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/nausicaa/" } }
  },
  {
    id: "miyazaki-principessa-mononoke",
    tipo: "film",
    titolo: "Principessa Mononoke",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 1997",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Giappone, periodo Muromachi. Irontown abbatte la foresta per fondere il ferro; ex prostitute alimentano le fornaci, malati di lebbra fabbricano fucili. Lady Eboshi, che li ha accolti, vuole la testa dello Spirito della Foresta.",
    voci: [
      { nome: "paradigma tecnocratico",
        modo: "interpretazione",
        aggiunge: "Il ferro, i fucili e la foresta da abbattere sono il paradigma che misura tutto con l’efficienza. Ma il film non ha un cattivo netto: Eboshi distrugge e insieme protegge." },
      { nome: "transizione giusta",
        modo: "uso",
        aggiunge: "La voce chiede riconoscimento per chi lavora nell’industria da trasformare. A Irontown il lavoro che distrugge la foresta è anche il solo che ha dato dignità a chi ne era escluso.",
        dubbio: "Si può chiedere a chi ha trovato in fonderia l’unica dignità possibile di fermare la fonderia?" }
    ],
    link: {"url":"https://www.ghibli.jp/works/mononoke/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-principessa-mononoke.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/mononoke/" } }
  },
  {
    id: "miyazaki-la-citta-incantata",
    tipo: "film",
    titolo: "La città incantata",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 2001",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Chihiro, dieci anni, attraversa una galleria con i genitori. Loro mangiano e diventano maiali; lei, per salvarli, chiede lavoro nei bagni termali della strega Yubaba, che le prende il nome e la chiama Sen.",
    voci: [
      { nome: "bolla speculativa",
        modo: "interpretazione",
        aggiunge: "Miyazaki ha legato i genitori trasformati in maiali all’avidità della bolla giapponese degli anni Ottanta. Il film esce nel 2001, dieci anni dopo lo scoppio: la bolla vista da chi ne guarda le rovine." },
      { nome: "lavoro invisibile",
        modo: "uso",
        aggiunge: "I bagni funzionano grazie a chi nessuno vede: lavoranti senza nome, una bambina che per esistere deve chiedere un impiego. Il lavoro invisibile comincia quando ti tolgono il nome." }
    ],
    link: {"url":"https://www.ghibli.jp/works/chihiro/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-la-citta-incantata.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/chihiro/" } }
  },
  {
    id: "miyazaki-castello-errante-howl",
    tipo: "film",
    titolo: "Il castello errante di Howl",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 2004",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Sophie, giovane cappellaia, viene trasformata in vecchia da una strega e finisce nel castello che cammina del mago Howl. Il regno è in guerra con quello vicino; Howl rifiuta di combattere per il re.",
    voci: [
      { nome: "guerra giusta",
        modo: "uso",
        aggiunge: "La tradizione chiede quando una guerra è giusta e come va combattuta. Il film, nato dalla rabbia di Miyazaki per l’invasione dell’Iraq, non fa la domanda: la guerra non ha una causa, e l’unico gesto giusto è rifiutarla." }
    ],
    link: {"url":"https://www.ghibli.jp/works/howl/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-castello-errante-howl.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/howl/" } }
  },
  {
    id: "miyazaki-si-alza-il-vento",
    tipo: "film",
    titolo: "Si alza il vento",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 2013",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "La vita romanzata di Jiro Horikoshi, l’ingegnere della Mitsubishi che progettò il caccia Zero: i sogni di volo con l’italiano Caproni, i progetti che falliscono. Alla fine, nel 1945, rimpiange che i suoi aerei siano finiti in guerra.",
    voci: [
      { nome: "dual use",
        modo: "interpretazione",
        aggiunge: "Un uomo che vuole solo costruire aerei belli, e uno Stato che li usa per la guerra. Miyazaki, pacifista, dice di amare quegli aerei: il film non risolve il conflitto, lo mette in scena dall’interno di chi progetta.",
        dubbio: "In Corea il film è stato criticato perché molti Zero furono assemblati con lavoro forzato coreano. La bellezza del progetto può stare fuori dalla storia di come è stato costruito?" }
    ],
    link: {"url":"https://www.ghibli.jp/works/kazetachinu/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-si-alza-il-vento.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/kazetachinu/" } }
  },
  {
    id: "miyazaki-il-ragazzo-e-l-airone",
    tipo: "film",
    titolo: "Il ragazzo e l’airone",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 2023",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Mahito, che ha perso la madre in un incendio durante la guerra, segue un airone parlante in una torre. Dentro c’è un mondo che un vecchio prozio tiene in equilibrio con blocchi di pietra; il vecchio gli chiede di succedergli, e Mahito rifiuta.",
    voci: [
      { nome: "successione aziendale",
        modo: "uso",
        aggiunge: "Un fondatore che regge da solo un mondo costruito a mano, e un erede che non lo vuole. Molte recensioni l’hanno letto come il congedo di Miyazaki: la successione di uno studio creativo raccontata come fiaba." },
      { nome: "rischio della persona chiave",
        modo: "fonte",
        succede: "Il film era stato annunciato come l’ultimo di Miyazaki, che aveva già detto addio nel 2013. Lo Studio Ghibli lo fece uscire senza trailer né immagini, con un solo poster; vinse l’Oscar per l’animazione nel 2024.",
        aggiunge: "Dieci anni dopo il primo ritiro, il valore dello studio dipende ancora dall’uomo che l’ha fondato. Il film che parla di successione è anche il documento di una successione che non c’è." }
    ],
    link: {"url":"https://www.ghibli.jp/works/kimitachi/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-il-ragazzo-e-l-airone.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/kimitachi/" } }
  },
  {
    id: "pratt-le-celtiche",
    tipo: "fumetto",
    titolo: "Le Celtiche",
    autore: "Hugo Pratt",
    edizione: "Fumetto · Corto Maltese · in volume nel 1980",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Irlanda, ottobre 1917. Corto aiuta il Sinn Féin contro gli inglesi e fa saltare il castello di Dublino con Moira «Banshee» O’Danann. Dentro scopre che il martire della causa era il vero traditore; Sean Finnucan vuole che resti un segreto.",
    voci: [
      { nome: "guerra asimmetrica",
        modo: "interpretazione",
        aggiunge: "Una manciata di rivoluzionari contro un impero, con la nitroglicerina al posto di un esercito. Pratt racconta la guerra del più debole dal di dentro, e senza farne un’epica." },
      { nome: "propaganda",
        modo: "uso",
        aggiunge: "La verità sul traditore resta nascosta perché la causa ha bisogno del suo martire. La voce guarda il canale; qui il canale è il silenzio di chi sa." }
    ],
    link: {"url":"https://www.cong-pratt.com/libro/le-celtiche/","label":"Scheda di Cong"},
    immagine: { copertina: { file: "pratt-le-celtiche-cop.jpg", edizione: "Casterman, 1980", fonte: { url: "https://www.bedetheque.com/BD-Corto-Maltese-Tome-6-Les-Celtiques-18143.html", label: "Bedetheque" }, scarica: "https://www.bedetheque.com/media/Couvertures/cortomaltesenetb06.jpg" } }
  },
  {
    id: "pratt-le-etiopiche",
    tipo: "fumetto",
    titolo: "Le Etiopiche",
    autore: "Hugo Pratt",
    edizione: "Fumetto · Corto Maltese · in volume nel 1979",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Yemen, Somalia, Etiopia, 1918. Corto incontra Cush, guerriero dancalo e musulmano devoto che lo rimprovera da infedele. In Somalia si trovano fra un comandante inglese razzista e i dervisci del capo che gli inglesi chiamavano «Mad Mullah».",
    voci: [
      { nome: "idea di Occidente",
        modo: "interpretazione",
        aggiunge: "La voce dice che «Occidente» è anche una graduatoria. Qui la graduatoria ha un forte, un comandante razzista e un nome di comodo per il nemico; e un amico musulmano che giudica l’europeo, non il contrario." }
    ],
    link: {"url":"https://www.cong-pratt.com/en/libro/the-ethiopian/","label":"Scheda di Cong"},
    immagine: { copertina: { file: "pratt-le-etiopiche-cop.jpg", edizione: "Casterman, 1978", fonte: { url: "https://www.bedetheque.com/BD-Corto-Maltese-Tome-2-Les-Ethiopiques-18144.html", label: "Bedetheque" }, scarica: "https://www.bedetheque.com/media/Couvertures/CortoNBBroche02.jpg" } }
  },
  {
    id: "pratt-la-casa-dorata-di-samarcanda",
    tipo: "fumetto",
    titolo: "La casa dorata di Samarcanda",
    autore: "Hugo Pratt",
    edizione: "Fumetto · Corto Maltese · 1980",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Dalla Turchia all’Asia centrale, 1921–1922: Corto cerca Rasputin prigioniero. Nazionalisti armeni lo scambiano per un altro e lo attaccano per vendicare il genocidio; con lui c’è Sevan, undici anni, orfano. Enver Pascià muore nella sua fortezza.",
    voci: [
      { nome: "memoria storica",
        modo: "interpretazione",
        aggiunge: "Pochi anni dopo il genocidio armeno, la memoria non è ancora storia: è vendetta, e un bambino orfano che viaggia con Corto. Pratt mostra il punto in cui il passato non è passato." }
    ],
    link: {"url":"https://www.cong-pratt.com/en/libro/the-golden-house-of-samarkand/","label":"Scheda di Cong"},
    immagine: { copertina: { file: "pratt-la-casa-dorata-di-samarcanda-cop.jpg", edizione: "Casterman, 1986", fonte: { url: "https://www.bedetheque.com/BD-Corto-Maltese-Tome-8-La-maison-doree-de-Samarkand-18152.html", label: "Bedetheque" }, scarica: "https://www.bedetheque.com/media/Couvertures/cortomaltesenetb08.jpg" } }
  },
  {
    id: "miyazaki-porco-rosso",
    tipo: "film",
    titolo: "Porco Rosso",
    autore: "Hayao Miyazaki",
    edizione: "Film · Studio Ghibli · 1992",
    autoreVoci: ["Miyazaki, Hayao", "Studio Ghibli"],
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Adriatico, 1929. Marco Pagot, asso italiano della Grande guerra, è diventato un maiale e vive da cacciatore di taglie contro i pirati dell’aria. In Italia comanda il fascismo, la polizia segreta lo cerca; a Milano è Fio a ricostruirgli l’aereo.",
    voci: [
      { nome: "memoria storica",
        modo: "uso",
        succede: "Per gli ottant’anni della Liberazione, il 25 aprile 2025, Lucky Red lo proietta in sette sale legate alla Resistenza, da Napoli a Torino. Uno scambio di battute del film è diventato da anni uno slogan: meglio maiale che fascista.",
        aggiunge: "La memoria dell’antifascismo passa anche da un cartone animato giapponese, che guarda l’Italia del 1929 da fuori, e il 25 aprile entra nelle sale della Resistenza." },
      { nome: "guerre culturali",
        modo: "fonte",
        succede: "Lo slogan del film compare sui cartelli delle manifestazioni e negli editoriali. A destra c’è chi protesta: il Centro Studi Machiavelli accusa la sinistra di aver ridotto Miyazaki, autore di valori universali, a uno slogan di parte.",
        aggiunge: "Un film diventa terreno di contesa identitaria: chi lo rivendica, chi denuncia l’appropriazione. È il caso in cui la guerra culturale non dà un nome a un disagio materiale ma si combatte su un simbolo." },
      { nome: "Hobsbawm, Eric",
        modo: "uso",
        aggiunge: "Ogni tradizione politica si sceglie gli antenati. L’antifascismo italiano ne ha adottato uno improbabile, un aviatore maiale disegnato a Tokyo, e l’ha reso suo: un’invenzione della tradizione in tempo reale.",
        dubbio: "La lettura antifascista è nel film o è nostra? Miyazaki racconta un reduce che rifiuta di tornare in servizio: il film diventa un simbolo più netto di quanto sia." }
    ],
    link: {"url":"https://www.ghibli.jp/works/porco/","label":"Scheda di Studio Ghibli"},
    immagine: { stampa: { file: "miyazaki-porco-rosso.jpg", autore: "Studio Ghibli", concessione: "Studio Ghibli", via: "permesso", data: "2026-12-30", fonte: "https://www.ghibli.jp/works/porco/" } }
  },
  {
    id: "cartoon-saloon-wolfwalkers",
    tipo: "film",
    titolo: "Wolfwalkers – Il popolo dei lupi",
    autore: "Tomm Moore, Ross Stewart",
    edizione: "Film · Cartoon Saloon · 2020",
    data: "2026-12-29",
    funzione: "strumento-concettuale",
    succede: "Kilkenny, 1650. La città è disegnata con linee spesse e angoli, come una xilografia del Seicento; la foresta con tratti curvi e schizzati. Robyn, figlia di un cacciatore inglese di lupi, incontra Mebh, che di notte diventa lupo.",
    voci: [
      { nome: "grande partage",
        modo: "interpretazione",
        aggiunge: "La separazione fra natura e società qui si vede: due modi di disegnare. E non è un racconto ma un atto di governo, del Lord Protector che vuole domare la foresta. Robyn, che passa da uno stile all’altro, la attraversa." },
      { nome: "femminismo",
        modo: "interpretazione",
        succede: "In città Robyn lavora in una cucina; il padre la sgrida per essere andata nel bosco, e le viene ordinato di restare nella dimora del Lord Protector. Nella foresta corre libera, e Moll, che il Protector tiene in gabbia, guida il branco.",
        aggiunge: "Robyn non attraversa il confine solo per curiosità: il mondo da cui viene la chiude in una cucina. Passare dall’altra parte, per lei, è uscire da una reclusione." },
      { nome: "cosmotecnica",
        modo: "uso",
        succede: "Il Lord Protector è un pio governatore che vuole domare i lupi e, con loro, la natura, e alla fine decide di bruciare la foresta. Dall’altra parte stanno donne che, quando dormono, corrono nel corpo di un lupo e sanno guarire.",
        aggiunge: "Per Hui la tecnica occidentale nasce dal dominio sulla natura. Qui ha una forma precisa, il puritanesimo che vede nella foresta un disordine da correggere, contro un sentire celtico per cui la natura è parente." },
      { nome: "Descola, Philippe",
        modo: "uso",
        aggiunge: "Fra città e foresta stanno due delle ontologie di Descola: il naturalismo di chi vede nei lupi solo bestie da abbattere, l’animismo di chi può prestare il proprio corpo a un lupo." }
    ],
    link: {"url":"https://www.apple.com/tv-pr/originals/wolfwalkers/","label":"Scheda di Apple TV+"},
    immagine: { stampa: { file: "cartoon-saloon-wolfwalkers.jpg", autore: "Cartoon Saloon", concessione: "Apple TV+", via: "press kit", data: "2026-12-30", fonte: "https://www.apple.com/tv-pr/originals/wolfwalkers/images/" } }
  },
  {
    id: "oshii-ghost-in-the-shell",
    tipo: "film",
    titolo: "Ghost in the Shell",
    autore: "Mamoru Oshii",
    edizione: "Film · Production I.G · 1995",
    data: "2027-01-01",
    funzione: "strumento-concettuale",
    succede: "2029. La Maggiore Kusanagi, un corpo interamente artificiale con un cervello umano, dà la caccia al Burattinaio, un programma che chiede asilo politico come essere vivente. Alla fine le due coscienze si fondono e lasciano il corpo.",
    voci: [
      { nome: "realizzabilità multipla",
        modo: "interpretazione",
        aggiunge: "La voce dice che uno stesso stato mentale può stare su supporti diversi. Il film la porta fino in fondo: una mente in un corpo di fabbrica, una nata nella rete, e una terza che nasce dalla loro fusione." },
      { nome: "altre menti",
        modo: "interpretazione",
        aggiunge: "Kusanagi non sa se la sua coscienza sia sua o una memoria impiantata. È il problema delle altre menti rivolto verso se stessi: come so di essere io a pensare?" }
    ],
    link: {"url":"https://www.production-ig.com/contents/works_sp/16_/index.html","label":"Scheda di Production I.G"},
    immagine: { copertina: { file: "oshii-ghost-in-the-shell-loc.jpg", cosa: "Locandina", edizione: "uscita in sala, 1995", fonte: { url: "https://en.wikipedia.org/wiki/File:Ghostintheshellposter.jpg", label: "Wikipedia" }, scarica: "https://en.wikipedia.org/wiki/Special:FilePath/Ghostintheshellposter.jpg" } }
  },
  {
    id: "oshii-innocence",
    tipo: "film",
    titolo: "Ghost in the Shell 2: Innocence",
    autore: "Mamoru Oshii",
    edizione: "Film · Production I.G · 2004",
    data: "2027-01-01",
    funzione: "strumento-concettuale",
    succede: "2032. Batou indaga su bambole-robot che uccidono i loro proprietari. Dentro ci sono coscienze copiate di bambine rapite. Il film si apre con Villiers de l’Isle-Adam e cita Cartesio e La Mettrie.",
    voci: [
      { nome: "Descartes, René",
        modo: "interpretazione",
        aggiunge: "Cartesio separa la mente dal corpo, La Mettrie riduce l’uomo a macchina. Le bambole del film tengono insieme le due tesi nel modo peggiore: un corpo di fabbrica con dentro un’anima rubata." }
    ],
    link: {"url":"https://www.production-ig.com/contents/works_sp/01_/index.html","label":"Scheda di Production I.G"},
    immagine: { copertina: { file: "oshii-innocence-loc.jpg", cosa: "Locandina", edizione: "uscita in sala, 2004", fonte: { url: "https://en.wikipedia.org/wiki/File:Ghost_in_the_Shell_2_Innocence.jpg", label: "Wikipedia" }, scarica: "https://en.wikipedia.org/wiki/Special:FilePath/Ghost_in_the_Shell_2_Innocence.jpg" } }
  },
  {
    id: "okiura-jin-roh",
    tipo: "film",
    titolo: "Jin-Roh – Uomini e lupi",
    autore: "Hiroyuki Okiura; sceneggiatura di Mamoru Oshii",
    edizione: "Film · Production I.G · 1999",
    data: "2027-01-01",
    funzione: "strumento-concettuale",
    succede: "Un Giappone degli anni Cinquanta in cui la Germania ha vinto la guerra. Fuse, della brigata corazzata della polizia, vede una ragazza farsi saltare con la bomba che portava. Poi conosce Kei, che dice di essere sua sorella.",
    voci: [
      { nome: "ragione strumentale",
        modo: "uso",
        aggiunge: "Alla fine Fuse uccide Kei perché glielo ordinano. La voce descrive la ragione che calcola i mezzi senza poter discutere i fini: qui il mezzo è un uomo, e il fine la sopravvivenza di un corpo di polizia." },
      { nome: "controllo riflessivo",
        modo: "uso",
        succede: "Kei è una corriere dei terroristi costretta a lavorare per la Pubblica Sicurezza, che vuole servirsene per sciogliere la brigata di Fuse. Ciò che accade fra loro due è già stato deciso da altri.",
        aggiunge: "La voce descrive chi induce l’avversario a scegliere «da solo». Qui lo fanno due apparati dello stesso Stato, l’uno contro l’altro, e in mezzo stanno due persone convinte di scegliere." },
      { nome: "archetipo",
        modo: "uso",
        succede: "Il film è attraversato dalla fiaba di Cappuccetto Rosso; alla fine un ufficiale la richiama per spiegare ciò che è successo.",
        aggiunge: "La voce legge i miliardari come archetipi, a un passo dagli dèi. Qui l’archetipo è il lupo: l’uomo che indossa l’armatura diventa la bestia della fiaba, e nessuno gli chiede di toglierla." }
    ],
    link: {"url":"https://www.production-ig.com/contents/works_sp/15_/index.html","label":"Scheda di Production I.G"},
    immagine: { copertina: { file: "okiura-jin-roh-loc.jpg", cosa: "Locandina", edizione: "uscita in sala, 1999", fonte: { url: "https://en.wikipedia.org/wiki/File:Jin-Roh-The-Wolf-Brigade.jpg", label: "Wikipedia" }, scarica: "https://en.wikipedia.org/wiki/Special:FilePath/Jin-Roh-The-Wolf-Brigade.jpg" } }
  }
];
