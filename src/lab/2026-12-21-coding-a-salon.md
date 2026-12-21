---
layout: layouts/lab-note.njk
title: "Coding a Salon: Chapter One of War and Peace"
date: 2026-12-21
ai_prose: WR
project: "Post-cognition"
stage: "Writing & submission"
discipline: ["Philosophy of language", "Epistemology", "Literary theory", "Computational linguistics / NLP"]
method: ["Annotation / inter-annotator agreement", "Protocol design"]
description: "The claim taxonomy applied to the first chapter of War and Peace, in two stages. The first is done: an automatic coding by a language model given the protocol. The second is open: a human coding with the same instruments, made without seeing the first, to measure where the two differ."
documents:
  - file: "wp-b1c1-source-text.pdf"
    label: "War and Peace, Book One, Chapter I — the text, with unit codes"
  - file: "wp-b1c1-coding-sheet.xlsx"
    label: "Coding sheet — 163 units, closed responses, empty"
---

## What this is

This note sets up an exercise in two stages. The claim taxonomy is applied to the first chapter of *War and Peace*, to see where its categories hold on a text no language model wrote.

The first stage is done. A language model, given the protocol, coded the whole chapter on its own: an automatic validation. The second stage starts now. The same chapter is coded by people, with the same instruments, without seeing what the model did. The point of the exercise is the comparison: where a human annotator and a model, working from the same rules, come apart.

It is not a pilot for any paper and it validates nothing beyond itself. One correction first. The November note announced a check of the model on Tolstoy as the second stage of the ontological line. The sequence has changed since: that stage is now a different piece of work, and the check on a corpus moves to the empirical line, where it will not use Tolstoy. The exercise stays, as an exercise.

## Text and instrument

The text is the translation by Louise and Aylmer Maude (1922–23), from Project Gutenberg: Book One, Chapter I, Anna Pávlovna Schérer's reception in July 1805, about two thousand words. Segmented into sentences, with direct speech separated from narration, it gives 163 units, 111 spoken by characters and 52 by the narrator. Thirteen of them are bare dialogue tags ("said the prince") and stay out of the counts.

The taxonomy is the version published in the v7 working paper, used only for its primary dimension, D1, with the Pre-Step 0 that checks whether a sentence is being used as an assertion at all. The coding sheet adds a few columns that the exercise needs:

- the illocutionary force of each unit, in Searle's classes, from which the Pre-Step 0 is computed rather than chosen;
- who bears responsibility for what is asserted: the speaker, a source the speaker reports, an anonymous "they say", or no one;
- how strong the commitment is: full, hedged, ironic, hyperbolic;
- what the unit refers to: the world of the story, a real historical referent, both, or a generalisation.

Every column except the notes is a closed list. The sheet does not let the annotator invent a value, and that constraint is the point: a category that does not fit has to be recorded as not fitting. Both stages use exactly this sheet.

## The first decision: fiction

Before the first unit can be coded, one has to decide what kind of thing a sentence in a novel is. On the classic account (Searle 1975), every sentence of a work of fiction is a pretended assertion: the author goes through the motions of asserting without committing to anything. Read that way, the Pre-Step 0 returns "non-assertive" for all 163 units and the exercise ends at the first line.

The alternative is to read each unit as an act performed *inside* the story. The narrator asserts to the reader; the characters assert, ask, flatter and threaten each other. The Pre-Step 0 then applies to that act. Questions, greetings, invitations and orders drop out; statements stay in. This is the reading the protocol adopts, and both stages work under it.

The point worth recording is where the decision comes from. Nothing in the taxonomy says which reading to take. It has to be taken before the categories can be used, and it has to be taken for the chapter as a whole, not sentence by sentence.

## Four cases to watch

These four were picked out before any coding, from the text alone. They are where I expect the categories to strain, and where I expect the two stages to differ.

**A true date in a novel.** "It was in July, 1805, and the speaker was the well-known Anna Pávlovna Schérer, maid of honor and favorite of the Empress Márya Fëdorovna." The date is real, the Empress was real, Anna Pávlovna is invented. Part of the sentence can be checked against the historical record and part of it cannot.

**A history of a word.** "She was, as she said, suffering from la grippe; grippe being then a new word in St. Petersburg, used only by the elite." One unit holds two acts: the narrator reports what a character said, then makes a claim of his own about the social history of a word, the kind of claim a historian of language could check.

**The Antichrist.** "…the infamies and horrors perpetrated by that Antichrist—I really believe he is Antichrist…" Anna Pávlovna is speaking of Napoleon. In form it is an assertion, and she underlines her belief. In function it is a move in a Petersburg salon. A claim about the nature of a person, a moral verdict, or hyperbole that should fail the Pre-Step 0?

**The French that disappeared.** The chapter opens in French in Tolstoy's original, and French runs through the whole salon: it marks class, affectation and distance from Russia. The Maude translation renders it in English. Whoever codes the translation loses something Tolstoy was using, and the sheet cannot record a loss it cannot see. The narrator even comments on it: Prince Vasíli "spoke in that refined French in which our grandfathers not only spoke but thought."

## Stage one: the automatic coding

The chapter was coded by Claude Opus 5.5 (`claude-opus-5-5`) on 20 December 2026. The model was given the protocol: the coding sheet, its guidelines, the reading adopted for fiction, and the text. It coded every unit, corrected the segmentation where needed, and recorded each correction and each doubtful choice in the notes.

<div class="info-box">
  <p><strong>Read this before opening the files.</strong> If you intend to take part in the second stage, do not open the model's coding: an annotator who has seen it is no longer independent, and the comparison loses its point. The files are published for completeness and traceability, not as a reference answer.</p>
  <p>The model's coding: <a href="/downloads/wp-b1c1-coding-model-pass.xlsx">spreadsheet</a> · <a href="/downloads/wp-b1c1-coding-model-pass.pdf">the same coding as a static PDF (A3), with the chapter and the summary counts</a></p>
</div>

## Stage two: human coding

The second stage uses the same instruments: the text with the unit codes, and the empty coding sheet. I will code the chapter myself, without having looked at the model's coding. Anyone else who wants to code it is welcome to, under the same condition, and to send me the result.

## What the comparison is for

Two codings of the same chapter, one by a model and one by a person, both bound to the same closed lists, make a small agreement study. It is small and lopsided: the human annotator designed the categories, and the model is the kind of system the categories were built to check. The comparison will say more about where the guidelines are ambiguous than about who is right, and that is what it is for. Every unit on which the two disagree is a place where the protocol leaves room for more than one reading.

The exercise also shows something it did not set out to look for. The decisions that shape the coding most are taken before the first unit: how to read a novel's sentences, whose assertion a unit is, what to do with a translation. None of them concerns a single sentence. Each concerns the chapter as a whole.

Documents: {% labdoc "wp-b1c1-source-text.pdf", "the text, with unit codes" %} and {% labdoc "wp-b1c1-coding-sheet.xlsx", "the empty coding sheet" %}.
