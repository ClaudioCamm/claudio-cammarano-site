// Mappa esplicita: tag liberi dei curated (frontmatter `tags:`, minuscolo) →
// nome canonico dell'Argomento (deve corrispondere a una voce in clusters.js,
// esistente o nuova). Qualsiasi tag curated NON presente qui resta puramente
// decorativo: non genera una pagina /tag/ e non compare in Temi/Argomenti.
// I nomi di paese (cina, germania, giappone, stati-uniti, ucraina) sono
// volutamente esclusi: quell'informazione vive nel campo concepts: come
// Concetto-paese, non come Argomento.

module.exports = {
  // Coincidenze di maiuscole con Argomenti già esistenti (writings)
  "ai": "AI",
  "democrazia": "Democrazia",
  "filosofia": "Filosofia",
  "geopolitica": "Geopolitica",
  "politica": "Politica",
  "scrittura": "Scrittura",
  "epistemologia": "Epistemologia",
  "italia": "Italia",

  // Accorpamenti in Argomenti già esistenti (sinonimi tematici)
  "storie": "Geopolitica",
  "educazione": "Formazione",
  "istruzione": "Formazione",

  // Nuovi Argomenti — Geopolitica & potere
  "guerra": "Guerra",
  "teoria dei giochi": "Teoria dei giochi",
  "difesa": "Difesa",
  "europa": "Europa",
  "storia": "Storia",
  "memoria": "Storia",
  "strategia": "Strategia",
  "autoritarismo": "Autoritarismo",
  "decision-making": "Decisioni",
  "energia": "Transizione energetica",
  "transizione": "Transizione energetica",
  "clima": "Clima & ambiente",
  "ambiente": "Clima & ambiente",
  "demografia": "Demografia",
  "invecchiamento": "Demografia",
  "natalità": "Demografia",

  // Nuovi Argomenti — Editoria & comunicazione
  "comunicazione": "Comunicazione",
  "societa": "Cultura",
  "società": "Cultura",
  "formazione": "Formazione",
  "videogiochi": "Videogiochi",
  "retrogaming": "Videogiochi",
  "media": "Media",
  "giornalismo": "Giornalismo",
  "cultura": "Cultura",
  "globalizzazione": "Cultura",
  "editoria": "Editoria",
  "publishing": "Editoria",
  "animazione": "Editoria",
  "marketing": "Marketing",
  "brand": "Marketing",
  "imprenditoria": "Imprenditoria",
  "leadership": "Imprenditoria",
  "creative-industries": "Imprenditoria",
  "pubblicità": "Pubblicità",

  // Nuovi Argomenti — Epistemologia & AI
  "tecnologia": "Tecnologia",
  "etica": "Etica",
  "cognizione": "Cognizione",
  "ricerca": "Ricerca",
  "sicurezza": "Sicurezza",
  "scienza": "Scienza",
  "chimica": "Scienza",
  "agenti": "Agenti",
  "interpretabilità": "Interpretabilità",
  "semiconduttori": "Semiconduttori",
  "google": "Google",
  "futuro": "Futuro",
  "lingua": "Lingua",
  "genere": "Genere",
  "privacy": "Sorveglianza",
  "surveillance": "Sorveglianza",
  "wearables": "Sorveglianza",

  // Nuovi Argomenti — Italia & istituzioni
  "humanities": "Humanities",
  "femminismo": "Femminismo",

  // Nuovi Argomenti — Economia & lavoro
  "economia": "Economia",
  "sviluppo": "Economia",
  "lavoro": "Lavoro",
  "ecommerce": "E-commerce",
  "retail": "E-commerce",
  "startup": "Startup",

  // Statistica: entra dalla filosofia della statistica (Mayo), quindi
  // appartiene a Epistemologia & AI e non e' un Argomento a se'.
  "statistica": "Statistica",

  // "dati" non era un tema: dei quattro pezzi che lo portavano, tre parlano di
  // scuola misurata e uno di data journalism. Raggruppare per "contiene numeri"
  // e' raggruppare per superficie, quindi confluisce in Statistica (18/10).
  "dati": "Statistica",

  // Nove curated cadevano nel decorativo per un alias mancante:
  // l'Argomento canonico esisteva gia' in "Italia & istituzioni".
  "istituzioni": "Istituzioni"
};
