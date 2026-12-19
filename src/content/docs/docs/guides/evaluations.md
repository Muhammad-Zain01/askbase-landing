---
title: Evaluations
description: Check the draft or a version against questions with known answers.
---

Start with two questions about the [sample return policy](/docs/quickstart/#add-a-sample-document). Check both a fact and a gap.

- **How long can I wait to return an item?** Expect 30 days from delivery.
- **Who pays return shipping?** Expect the assistant to say the policy doesn't specify this.

Evaluations test indexed knowledge only. Test live tools and channel-specific instructions separately.

## Prepare questions

In **Evaluations → Questions**, choose an indexed document. Write a question and reference answer,
or generate suggestions from the document's passages. Generated questions are checked against the passages they came from, with quotes verified word for word,
and wait for your approval. Start with a small batch and check the provider pricing before generating. The number requested is an upper limit. A short source may yield fewer useful questions.

Compare each suggested answer with the source, edit it if needed and approve the questions you want to run.
You can grade evidence passages as partially or directly relevant. Those labels drive the ranking metrics.

## Run an evaluation

Choose the draft, to test your latest edits, or a version, to test a published version. Only approved questions
run. The same agent used by chat retrieves passages and answers each question. Follow progress in **Jobs**.
The worker processes jobs for one organization in sequence, so indexing may wait for a run to finish.

Generation and scoring can use paid model calls. Start with a few questions. Each run saves a snapshot.
Editing a question later leaves earlier reports unchanged.

## Read a report

**Reports** shows each question with the generated answer, the reference, the passages retrieved and the judge's
verdicts and reasons.

## What the scores mean

Open a question to inspect its answer and evidence. Scores range from 0 to 1. Higher is better.
Ragas uses a model judge for context precision, context recall, faithfulness and factual correctness,
so these scores can vary between runs.

| Metric | What a low score suggests |
| --- | --- |
| Context precision | Unhelpful passages appear before useful ones. Check the order of retrieved passages. |
| Context recall | The retrieved text lacks support for part of the reference answer. Check the judge's verdicts. |
| Recall@k | Some passages you marked as relevant are missing from the first *k* results. |
| MRR@k | The first relevant passage ranks late or falls outside the cutoff. |
| nDCG@k | Highly relevant passages are missing or rank below less useful ones. |
| Faithfulness | The answer makes claims the retrieved passages do not support. |
| Factual correctness | The answer misses reference facts or adds conflicting claims. |
| Expected behavior | Check whether the assistant greeted the visitor or declined an out-of-scope question as expected, without citations. |

The three ranking metrics use your passage grades and the order of the results. They show **N/A**
if the question has no labels or a labelled quote cannot be matched in the target.

**N/A** also applies when a metric has no meaningful score, such as faithfulness for a correct refusal.
**Judge error** means the judge did not return a usable score. Rerun the evaluation to retry.
Each average includes only questions scored on that metric. Missing scores never count as zero.

If an answer misses a detail, check whether the retrieved passages contained it.
Update your sources or settings and run the same questions again.

## Compare runs

Two reports are comparable when they asked the same questions, searched the same scope and were graded the same
way. What was tested may differ, such as draft against version, and AskBase lists the differences.
