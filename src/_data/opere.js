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
//   oppure immagine: { stampa: { file, autore, concessione, via, data, fonte } } — una foto
//     messa a disposizione della stampa da chi produce l'opera (via: "press kit") o
//     concessa per iscritto (via: "permesso"): file in src/images/controluce/,
//     autore della foto, chi la diffonde o concede, giorno in cui è stata presa o
//     concessa, pagina della fonte. Solo per parlare di quell'opera; si toglie su
//     richiesta di chi ne ha i diritti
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
  }
];
