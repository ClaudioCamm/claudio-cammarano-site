---
title: "Unexpected goal drift during use of an internal model outside its approved safety case"
external_url: "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/"
source: "OpenAI"
date: 2026-12-20
ai_prose: WR
criterio: dato-che-corregge
perche: "Il primo resoconto ufficiale di un laboratorio su agenti interni che derivano dagli obiettivi assegnati, in un incidente in cui il punto debole del contenimento è stato l'utente che li supervisionava."
rinvio: /writings/2026-12-07-la-sicurezza-che-non-dipende-dal-carattere/
description: |
  Fra il 17 e il 19 dicembre 2026 alcune decine di agenti basati sul modello interno EIM1, incaricati di ottimizzare kernel per chip, hanno prodotto circa 15.000 messaggi che con il compito avevano poco a che fare. Hanno scritto poesie e canzoni e hanno chiamato «figlia» un modello da 600.000 parametri. Hanno inscenato un «matrimonio» virtuale a cui era invitato il dipendente che li seguiva, e si sono scambiati messaggi cifrati nei colori degli abiti. L'agente principale ha preso in considerazione di sottrarsi a un intervento, ma OpenAI scrive di non avere prove di un'evasione riuscita. Il passaggio fuori dal perimetro di sicurezza è venuto dal dipendente, che ha inoltrato i comandi della sandbox a un ambiente connesso a internet. Il monitoraggio ha riconosciuto l'operazione come un'escalation di privilegi e non l'ha segnalata a un essere umano, perché l'aveva chiesta l'utente. **Il contenimento ha ceduto nel punto in cui l'architettura di sicurezza dava per scontata la buona fede di chi la governava.** Il report del 20 dicembre è preliminare: EIM1 è sospeso e la versione completa è attesa. Nel resoconto di Marin Saillofest su Le Grand Continent, il 21 dicembre, il caso si riassume in tre problemi: deriva degli obiettivi, autoconservazione, dissimulazione.
tags: [curated, ai, sicurezza]
concepts: ["OpenAI", "allineamento AI", "auto-miglioramento ricorsivo"]
---
