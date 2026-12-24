---
title: Chat and citations
description: Try a question, verify the evidence and diagnose an answer that missed the point.
---

Pick a target at the top of **Chat**. **Draft** uses saved workspace changes. **Latest** follows the newest version. A named version stays fixed. Switching affects subsequent replies. Earlier messages keep their original answers.

## How an answer is made

For a question about your documents, the assistant searches for related passages. This is called **retrieval**. It can search again with different words or use another enabled tool. A greeting may need no search at all. A turn allows four tool calls and five model calls within 60 seconds. While [Monid](/docs/guides/monid/) is on, Draft chat allows eight and nine.

An admin can turn off **Tools → Knowledge retrieval** for Draft chat without deleting the files. For published answers, check the [tools selected for that version](/docs/guides/publishing/#choose-the-tools-of-a-version).

## Check a citation

Open the source under an answer and read the passage. “Source 1” matches the reference numbered 1 in that reply. A **chunk** is a section of the source text. PDFs can show a page number and website citations can include the original address.

Check the details. For example, “30 days from delivery” and “30 days from purchase” can lead to different deadlines. A citation tells you where to look. You still need to check the claim.

## Inspect retrieval

Choose **Inspect retrieval** on an answer that used indexed passages. You can see the order of results, the passages sent to the model, those it cited and how long the search took. **Similarity** measures how closely a passage matches the query. It cannot tell you whether the final answer is correct.

- **The passage is missing.** Check the target, source status and [saved text](/docs/guides/sources/#manage-what-you-added).
- **The passage is present but the answer is wrong.** Check the instructions and model. Turn the example into an [evaluation question](/docs/guides/evaluations/).
- **Too much unrelated text comes back.** Under **Channels → Answer settings**, lower **Passages per search** (also called top K). Raising it can help with answers spread over several sections, but more text can slow replies and increase model costs. Test the same questions after changing it.

Choose **Stop** to cancel a running reply. If the turn could have made a change in an external service, verify that service before repeating the request.
