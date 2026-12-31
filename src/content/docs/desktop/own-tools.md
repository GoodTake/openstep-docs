---
title: Use your own AI tools
description: Sign in to Codex, Claude Code or Antigravity yourself, with your own account, inside OpenStep Desktop.
sidebar:
  order: 4
---

Codex, Claude Code and Antigravity are already installed for you. You sign in to each one yourself, with your own account. You do this once for each tool.

The first time you open OpenStep Desktop, it asks which account you have: ChatGPT, Claude or Google. Choose one, and the tool opens beside the steps. One is enough to start.

To skip this, click **Not now**. To come back to it, open **Settings**, then **Account**, and find **AI accounts**.

## Codex

1. Next to **ChatGPT account**, click **Open Codex**.
2. Press Enter until a link appears.
3. Click the link and sign in in your browser.
4. Go back to OpenStep Desktop. Your workspace opens by itself, with Codex selected.

![OpenStep Desktop with the three steps on the left, and Codex on the right asking how to sign in.](/images/desktop/own-tools-1.webp)

If you signed in but the page in your browser does not open, click **Signed in, but the page won't open?**. Copy the whole address of that page, which starts with `localhost` or `127.0.0.1`, paste it there and click **Send**.

See [OpenAI's sign-in guide](https://learn.chatgpt.com/docs/auth).

## Claude Code

1. Next to **Claude account**, click **Open Claude Code**.
2. Press Enter until a link appears.
3. Click the link and sign in in your browser.
4. If the web page gives you a code, copy it and paste it into Claude Code.
5. Your workspace opens by itself, with Claude Code selected.

See [Anthropic's sign-in guide](https://code.claude.com/docs/en/authentication).

## Antigravity

Antigravity runs in its own window.

1. Next to **Google account**, click **Open Antigravity**.
2. Press Enter until a link appears.
3. Click the link and sign in in your browser.
4. If the web page gives you a code, copy it and paste it into Antigravity.
5. Click **I'm signed in, open workspace**.

See [Google's sign-in guide](https://antigravity.google/docs/install).

## Switch to another tool

1. Click the model name at the bottom of the message box.
2. Choose Codex or Claude on the left, and then a model.
3. If the tool says **Not signed in**, click **Open Claude Code** or **Open Codex** and sign in as above. Your workspace comes back with that tool selected.

## What OpenStep does and does not do

- OpenStep installs the three tools as their vendors publish them, and opens them when you click.
- OpenStep does not sign in for you and never asks for your password for these tools.
- OpenStep does not read or copy the files where the tools keep your sign-in. Its backups leave those files out. An address you paste to finish signing in to Codex goes to Codex only, and is not kept.
- Before a message you type in a thread goes to a tool, OpenStep checks its text against the [usage rules](/legal/terms/#what-you-may-not-do) and does not keep it. What you type in the terminal is not checked.
- You pay the vendor for your use of its tool. It does not use your SSU.
- The vendor's own terms apply to your account, and it is up to you to follow them.

## Good to know

- You may have to sign in again after OpenStep moves you to another machine, for example after an upgrade. Your files move with you.
- If a tool's screen looks different from these steps, follow the tool. Its vendor can change it at any time.
- If a new thread says **One step left**, no tool is ready yet. Click **Continue setup** to sign in to one.

Next: [Pay by usage with OpenStep's models](/desktop/openstep-models/).
