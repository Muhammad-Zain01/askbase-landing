---
title: Hosted web chat
description: Share a standalone chat page with a link. You don't need a website or an API key.
---

Choose **Web chat** for a link you can share in an email or a help article. For a button on your own site, [install a Widget](/docs/guides/widget/). Each channel has its own settings.

## Create a hosted page

1. As an owner or admin, open **Channels** and select **Web chat**. To create a second page, choose **Add channel → Web chat** and enter a unique name.
2. Under **Version**, choose **Change version**. Pick a named version to keep this page fixed, or **Follow latest** to adopt each new version. [Publish a version](/docs/guides/publishing/) before enabling the page.
3. Under **Instructions**, add any guidance specific to this channel. For example, “Keep replies short and ask one question at a time.” Save this section. AskBase adds it after the version's instructions.

## Customize the appearance

**Appearance** is available for both Web chat and Widget. You can preview while the channel is off.

- Pick an **Accent color** and **Icon**. Choose **Custom** to enter your brand color. Choose **White** or **Accent color** for a visible **Header**.
- Choose a **Public title** (or **Widget title**) such as “Returns help”. Leaving this blank uses your organization name. The channel name in the workspace stays the same.
- Write a short **Welcome message**, such as “What would you like to know about returns?” This is the greeting people see before they ask a question.
- Choose **Add link** to put up to two public HTTPS links in the header. Try “Contact us” and “Return policy”. Links open in a new tab. **Hidden** keeps the saved links and hides them from visitors.

Choose **Preview** to inspect unsaved edits. Messages and links are inactive in the preview. Select **Back to editing**, then **Save changes**. Visitors see the new appearance on their next page load.

## Test the live link

:::caution[Anyone with the link can ask questions]
Check the version's knowledge, tools and visible citations before switching it on. Channel instructions guide replies. They cannot restrict access to private data.
:::

Turn on **Status** and copy the **Hosted link**. It looks like `https://askbase.example.com/a/YOUR_CHANNEL_ID`. Open it in a private window, test a known question and check the header links. For visitors outside your network, [set up HTTPS](/docs/configuration/#hosting-behind-https).

Switch this channel off to stop new answers. Your other Web chats and widgets can keep answering.
