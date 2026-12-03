---
title: "AWS re:Invent, Structural Security, Ergo"
external_url: "https://stratechery.com/2026/aws-reinvent-structural-security-containing-agents/"
source: "Ben Thompson / Stratechery"
date: 2026-12-02
ai_prose: WR
criterio: strumento-concettuale
perche: "Fa da contrappunto all'allineamento. Al posto di insegnare a un agente la morale giusta, Amazon chiude con regole verificate matematicamente ciò che l'agente non può fare."
rinvio: /curated/2026-12-01-thompson-software-paradigma-ai-stratechery/
description: |
  All'apertura di re:Invent, la conferenza annuale di Amazon Web Services, l'amministratore delegato Matt Garman ha sostenuto che gli agenti sono i nuovi superutenti dei servizi digitali, e che la maggior parte del traffico pubblico su internet è già generata da loro. Ben Thompson, che ha intervistato Garman per Stratechery, mette al centro un concetto: la sicurezza strutturale. Il sistema Nitro di AWS gestisce rete e virtualizzazione su un chip separato, e per questo Amazon può dire di non poter accedere ai dati dei clienti per come è costruita la macchina, al di là di quanto prometta. Il nuovo servizio Greenlight applica lo stesso principio agli agenti. Usa il ragionamento automatico, una tecnica di logica matematica che dimostra proprietà invece di testarle, per controllare che le regole date a un agente non si contraddicano e non lascino scenari in cui vengano violate. Poi le fa rispettare da un motore che sta fuori dall'ambiente dell'agente, dove l'agente non può manometterle. **AWS rinuncia a far avere all'agente il codice morale giusto: gli lascia la libertà di fare ciò che solo un modello linguistico sa fare, e taglia in modo deterministico ciò che non deve fare.** Amazon ha presentato anche Ergo, un modello a pesi aperti americano, rivolto ai clienti preoccupati da possibili restrizioni sui modelli cinesi.
tags: [curated, ai, sicurezza, tecnologia]
concepts: ["verifica formale", "Thompson, Ben"]
---
