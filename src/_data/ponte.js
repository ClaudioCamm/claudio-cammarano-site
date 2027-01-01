// Ponte fra l'indice italiano e il lato ricerca (inglese).
// Tre livelli:
// 1. concetti — a mano: un concetto della ricerca (chiave di claimLayers) e
//    una voce dell'indice. "corrisponde" = stessa nozione; "vicino" = parente.
// 2. persone e testi — proposti dalla build: un Reading il cui autore (fra i
//    primi tre, nome e cognome) è una voce-persona, o il cui titolo è una
//    voce-testo. Va in pagina solo ciò che sta in "confermati"; ciò che sta
//    in "esclusi" non si ripropone; il resto resta "da confermare" (avviso).
// 3. Lab — già nei dati: le note del Lab portano i loro concetti.
module.exports = {
  concetti: [
    { en: "severity", it: "test severo", rel: "corrisponde" },
    { en: "severity", it: "Mayo, Deborah", rel: "vicino" },
    { en: "severity", it: "statistica dell'errore", rel: "vicino" },
    { en: "falsification", it: "Popper, Karl", rel: "vicino" },
    { en: "falsification", it: "metodo scientifico", rel: "vicino" },
    { en: "form-meaning-gap", it: "stanza cinese", rel: "vicino" },
    { en: "imitative-falsehood", it: "sycophancy", rel: "vicino" },
    { en: "claim-type", it: "tassonomia D1–D7", rel: "corrisponde" },
    { en: "claim-type", it: "atti illocutori", rel: "vicino" },
    { en: "epistemic-self-classification", it: "tassonomia D1–D7", rel: "vicino" },
    { en: "measurement-artefact", it: "legge di Goodhart", rel: "vicino" },
    { en: "measurement-artefact", it: "rilevatori di testo generato", rel: "vicino" },
  ],
  // "voce|slug del Reading"
  confermati: [
    "Ferraris, Maurizio|ferraris-2009", "Ferraris, Maurizio|ferraris-2012",
    "Eco, Umberto|eco-1977", "Eco, Umberto|eco-1990", "Eco, Umberto|eco-1997",
    "Varela, Francisco|varela-1991", "Floridi, Luciano|floridi-2011", "Floridi, Luciano|floridi-2015",
    "Austin, John L.|austin-1962", "Latour, Bruno|latour-1986", "Arendt, Hannah|arendt-1967",
    "Turkle, Sherry|turkle-2011", "Wittgenstein, Ludwig|wittgenstein-1953", "Wittgenstein, Ludwig|wittgenstein-1966", "Wittgenstein, Ludwig|wittgenstein-2004",
    "Gopnik, Alison|gopnik-2009", "Peirce, Charles Sanders|peirce-1903", "Peirce, Charles Sanders|peirce-1931",
    "Mayo, Deborah|mayo-1996", "Mayo, Deborah|mayo-2005", "Mayo, Deborah|mayo-2018", "Mayo, Deborah|mayo-1996-ducks", "Mayo, Deborah|mayo-2006", "Mayo, Deborah|spanos-2015",
    "Popper, Karl|popper-1959", "Popper, Karl|popper-1963", "Jaynes, Edwin Thompson|jaynes-2003",
    "Nagel, Thomas|nagel-1986", "Borges, Jorge Luis|borges-1944", "Nozick, Robert|nozick-1981",
    "Dialektik der Aufklärung|horkheimer-1947", "The Embodied Mind|varela-1991",
    "Probability Theory: The Logic of Science|jaynes-2003", "Error and the Growth of Experimental Knowledge|mayo-1996",
    "Philosophical Explanations|nozick-1981",
    "Askell, Amanda|kadavath-2022",
  ],
  esclusi: [],
};
