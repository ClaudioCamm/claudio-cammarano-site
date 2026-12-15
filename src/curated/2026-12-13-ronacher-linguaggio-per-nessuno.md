---
title: "A Language For Nobody"
external_url: "https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/"
source: "Armin Ronacher"
date: 2026-12-13
ai_prose: WR
criterio: strumento-concettuale
perche: "Il codice scritto dagli agenti per altri agenti funziona, si verifica e non è fatto per essere letto. Ronacher si chiede che fine faccia chi ne risponde."
rinvio: /writings/2026-11-27-verificato-e-illeggibile/
description: |
  Armin Ronacher, creatore del framework Flask per Python, si chiedeva all'inizio dell'anno come dovesse essere un linguaggio di programmazione per gli agenti. Dieci mesi dopo constata che gli agenti hanno cominciato a scriverseli da soli. Rust è diventato la scelta preferita, perché il suo compilatore verifica molto prima che il programma giri. Per aggirarne la lentezza sono nate decine di versioni alternative del compilatore scritte da agenti, spesso per conto di persone senza alcuna esperienza di compilatori. A novembre Anomaly ha annunciato Blood, un linguaggio costruito in meno di dodici ore e già usato per riscrivere strumenti classici come jq e awk. Tutto questo funziona perché esistono degli oracoli: i programmi originali e le loro batterie di test, contro cui un agente può migliorare per tentativi. Il codice prodotto dal modello Astra 6.3, scrive Ronacher, è ripugnante per un lettore umano e vince i confronti di efficienza, perché è scritto per altri agenti. **Quando un linguaggio lo scrivono gli esseri umani, dietro ci sono esseri umani che ne rispondono e una comunità; un linguaggio scritto da macchine per macchine può essere corretto e verificato senza che nessuno lo legga o se ne faccia carico.** Ronacher si chiede se sopravviveranno le comunità che hanno tenuto in vita Python e Rust per decenni, e chiude senza una risposta.
tags: [curated, ai, agenti, tecnologia]
concepts: ["verifica formale", "LLM come attante zero"]
---
