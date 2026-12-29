---
title: Evaluations
description: Ask your assistant questions with known answers and see which ones pass or fail.
---

An evaluation asks your assistant a list of questions and compares each answer with a **good answer** you approved.
Every question passes or fails, and the report shows what was missed, wrong or made up.

Start with two questions about the [sample return policy](/docs/quickstart/#add-a-sample-document). Check both a fact and a gap.

- **How long can I wait to return an item?** The good answer is 30 days from delivery.
- **Who pays return shipping?** The policy doesn't say, so choose **Say it doesn't know**.

An evaluation uses the same tools as the draft or version it tests. Test channel instructions separately.

## Prepare questions

Open **Evaluations → Questions**. There are three ways to add questions:

- **Generate questions** writes them from the documents you choose. Every source is quoted word for word. A short document may
  give fewer questions than you asked for.
- **Add question** lets you write one. **Draft from documents** suggests a good answer with its sources, or tells you that your
  documents do not answer the question.
- **Use as a test** turns a [visitor conversation](/docs/guides/visitors/#turn-a-question-into-a-test) into a question.

Check the good answer of each question, then select **Approve**. Only approved questions run.

## Test the tools

**Evaluations → Configuration** decides what happens when the assistant uses a tool in a test:

| Setting | What happens |
| --- | --- |
| Real | The call is sent. Tools that only read start here. |
| Practice: works | Nothing is sent, and the assistant is told that it worked. Tools that change data start here. |
| Practice: fails | Nothing is sent, and the assistant is told that the service is down. |
| Practice: my reply | Nothing is sent, and the assistant gets the text you write. |

A tool that deletes is never sent for real. With another changing tool on **Real**, every run adds or changes real records.

A question can also name an **Expected tool** and the details to send, such as an email address. It then fails when the assistant uses another
tool, leaves out a detail or makes the same change twice. An empty detail is not checked.

## Run an evaluation

Select **Run evaluation** and choose the draft or a version. The same agent that chats with your visitors answers each question.
Follow the progress on the report page or in **Jobs**. New uploads wait until a run on the draft finishes.

Generating, drafting and running use paid model calls, so start with a few questions. Choose the model under
**Evaluations → Configuration**. A report keeps its own copy of the questions, so editing one later changes no earlier report.

## Read a report

| Result | Meaning |
| --- | --- |
| Passed | The answer says what the good answer says. Other wording and extra true facts are fine. |
| Failed | A fact is missing or different, the wrong tool was used, or the assistant answered something it should not know. |
| Not graded | The answer could not be checked, or the service of a real tool was down. This says nothing about your assistant. |

Failed questions come first, with one line on what happened. Open one to see what the assistant did right, missed, got wrong or made up,
and which tools it used. **Made up** is a warning: the assistant had no source for it. **Show sources** holds the passages it read.
When documents explain the failure, **How to fix it** says what to do:

| How to fix it | What to do |
| --- | --- |
| It answered without searching your documents | Make the instructions clearer |
| It had the information but answered wrong | Change the instructions or the chat model |
| The information exists but was not found | Let the assistant read more passages, or make the document clearer |
| Your documents disagree | Remove or correct the outdated document |
| Your documents say something else | Correct the document, or the good answer |
| Your documents do not say this | Add the missing information |

This is a suggestion. Check the passages before you change anything.

## Compare runs

A report is compared with the last run of the same draft or version. **Broke** counts questions that passed before and fail now. **Fixed** counts the
opposite. You can pick another earlier run above the results. Questions you added or edited in between are not compared.
