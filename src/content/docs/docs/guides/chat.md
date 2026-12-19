---
title: Chat and citations
description: Ask questions, check sources and inspect retrieval.
---

**Chat** answers from your draft or from any version. Pick the target at the top of the conversation.

## How an answer is made

One agent handles every turn. It can reply to a greeting without searching, search your knowledge, and search
again with different words before it answers. A turn allows four tool calls and five model calls within 60
seconds.

A factual answer has to cite evidence the agent was given. If it cites something it was not given, AskBase
abstains and does not show the answer. When the documents do not say, the assistant says so.

## Check a citation

Each citation opens the exact passage, with its file name and page number for PDFs or its address for web pages.

## Inspect retrieval

**Inspect retrieval** shows, for each search in the turn:

- the passages found, their rank and similarity score
- which passages were sent to the model and which the answer cites
- how long retrieval took

If the right passage is missing, look at your sources or chunking. If it was sent and the answer is still wrong,
look at the instructions or the model.

Choose **Stop** to cancel a turn that is still running. Cancelled turns are not saved.
