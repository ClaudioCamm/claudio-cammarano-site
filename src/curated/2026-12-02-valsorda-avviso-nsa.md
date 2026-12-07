---
title: "What to Make of the NSA Advisory"
external_url: "https://words.filippo.io/nsa-advisory/"
source: "Filippo Valsorda"
date: 2026-12-02
ai_prose: WR
criterio: riferimento-tecnico
perche: "L'avviso della NSA è scritto in modo da dire poco. Un crittografo lo legge fra le righe e ne ricava che le curve ellittiche a 256 bit, quelle che proteggono gran parte di internet, vanno abbandonate subito."
rinvio: /curated/2026-12-01-economist-ai-crittografia/
description: |
  Il 2 dicembre la National Security Agency americana ha chiesto il passaggio immediato alla crittografia post-quantistica, citando scoperte comunicate al governo da aziende di AI di frontiera. Filippo Valsorda, crittografo italiano che ha guidato la sicurezza crittografica del linguaggio Go, legge l'avviso per i colleghi. L'elenco dei sistemi da censire esclude, senza nominarle, le curve ellittiche a 256 bit, P-256 e la famiglia Curve25519. Lascia invece RSA e P-384 come soluzioni provvisorie. La NSA arriva ad ammettere, contro le sue indicazioni precedenti, lo scambio di chiavi ibrido X25519MLKEM768, perché è il più diffuso. Per Valsorda il fatto che la segnalazione venga da aziende di AI e non da progressi nei computer quantistici indica un attacco classico. **La sua lettura è che le curve ellittiche a 256 bit sono probabilmente rotte o molto più deboli del previsto, mentre gli schemi post-quantistici ML-KEM e ML-DSA reggono, e la migrazione va fatta prima di quanto chiunque avesse pianificato.** Le comunicazioni pubbliche del governo dicono che la minaccia non è «immediata e diffusa». Per Valsorda può essere immediata senza essere ancora diffusa. È un'interpretazione scritta in fretta, e l'autore lo dichiara.
tags: [curated, sicurezza, ai, tecnologia]
concepts: ["crittografia post-quantistica"]
---
