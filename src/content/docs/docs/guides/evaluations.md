---
title: Evaluations
description: Check the draft or a release against questions with known answers.
---

Keep a set of questions with known answers so you can check a change before you publish it.

## Prepare questions

In **Evaluations → Questions**, write a question and reference answer, or generate suggestions from your
sources. Generated questions are checked against the passages they came from, with quotes verified word for word,
and wait for your approval. A batch can return fewer questions than you asked for.

You can grade evidence passages as partially or directly relevant. Those labels drive the ranking metrics.

## Run an evaluation

Choose the draft, to test your latest edits, or a release, to test a published version. Only approved questions
run. Follow progress in **Jobs**.

## Read a report

**Reports** shows each question with the generated answer, the reference, the passages retrieved and the judge's
verdicts and reasons.

| Metric | Source |
| --- | --- |
| Retrieval and answer quality | Ragas, judged by your model provider |
| Recall@k, MRR@k, nDCG@k | Computed from the passages you labelled |

Ranking metrics show N/A when a question has no labels, or a labelled quote cannot be matched in the target.

## Compare runs

Two reports are comparable when they asked the same questions, searched the same scope and were graded the same
way. What was tested may differ, such as draft against release, and AskBase lists the differences.
