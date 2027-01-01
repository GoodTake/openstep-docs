---
title: "Add tools: plugins, MCP servers and programs"
description: Add a plugin, an MCP server on the web, a program on your computer or a tool of one of your apps to OpenStep Desktop, and see it work.
sidebar:
  label: Add tools
  order: 6
---

A tool gives the AI one more thing it can do, such as work with a new kind of file or use another service. The AI you use already does much without one, so add a tool when you need it.

## Choose what to add

MCP is a way for an AI to use another service or app.

| What you want to add | How | Works while your computer sleeps |
| --- | --- | --- |
| [A plugin](#plugins), which teaches the AI how to do a job | Send a message in a thread | Yes |
| [An MCP server on the web](#mcp-servers-on-the-web), such as Notion | **Settings**, then **Tools** | Yes |
| [A program on your computer](#programs-on-your-computer), such as Blender | Install it like any app | No |
| [A tool of an app on your computer](#tools-of-apps-on-your-computer), such as Figma | **Settings**, then **This Mac · Advanced** | No |

## Plugins

A plugin is also called a skill. You add it by telling the AI to install it, in the conversation. The maker of the plugin gives the command. Put this sentence before it.

```text
In your own shell, not on my Mac, run this command, and tell me when it is done:
```

Keep the words **in your own shell, not on my Mac**. They tell the AI to install the plugin on its cloud computer, where it works. Without them, the AI may try to run the command on your computer.

When the AI says it is done, start a [new thread](/desktop/start/#start-another-thread). To use a plugin, name it in your message. [Edit a video](/examples/edit-a-video/#1-install-the-two-video-tools) shows all of it with two real plugins.

Type `$` in the message box to see the list of your plugins.

**You will see:** your plugin in the list, and the AI uses it when you name it.

## MCP servers on the web

One named **this-mac** is there from the start. It connects the AI with your computer. Leave it.

### Without a sign-in

This example adds Microsoft's own help pages.

1. Click the gear at the bottom left to open **Settings**.
2. Open **Tools**.
3. Under **MCP servers**, click **Add server**.
4. Under **Name**, type `microsoft-learn`.
5. Choose **URL**, and paste `https://learn.microsoft.com/api/mcp`.
6. Click **Add server**. The message **Added microsoft-learn** appears.
7. Start a new thread and send this sentence.

```text
Use the microsoft-learn tool. How do I freeze the top row in Excel on a Mac? Answer in three short steps and give me the address of the page.
```

**You will see:** after about 30 seconds, three steps and a link to Microsoft Support. The conversation says **Used microsoft learn integration**.

### With a sign-in

This example adds Notion. We tried it with Codex.

1. In **Settings**, then **Tools**, click **Add server**.
2. Under **Name**, type `notion`.
3. Choose **URL**, and paste `https://mcp.notion.com/mcp`.
4. Click **Add server**. The message **Added notion** appears.
5. Start a new thread and ask for something from Notion, for example with this sentence. The AI says that it cannot reach Notion yet.

```text
List the last three pages in my Notion. Only look, change nothing.
```

6. An orange dot is now on the gear. Open **Settings**, then **Tools**.
7. Under **Needs attention**, find **Codex needs a sign-in** and click **Sign in** there. A grey **Sign in** button further down does nothing.
8. In the window **Sign in to notion**, click **Open sign-in page**.

![The window Sign in to notion, with the button Open sign-in page and a box for the address of the page your browser opened.](/images/desktop/mcp-sign-in.webp)

9. Approve in your browser.
10. The browser then opens a page that may not load. Copy the whole address of that page.
11. Paste it under **Address of the page your browser opened**.
12. Click **Finish sign-in**.
13. Start a new thread.

To remove a server, click the bin beside its name, then **Remove**.

## Programs on your computer

Install the program like any app. On a Mac, it has to be in your **Applications** folder. When the AI first needs it, it asks **Allow AI to run programs on this Mac?** with the program's name, and you click **Always allow**.

To try it with Blender, and to change your answer later, see [Use your computer](/desktop/your-computer/#render-with-your-own-programs).

## Tools of apps on your computer

Some apps have their own tool for an AI. Figma is one. [Figma's help page](https://help.figma.com/hc/en-us/articles/39888612464151) says that you need a Dev or Full seat on a paid plan.

1. In the Figma desktop app, open a Design file.
2. Switch to **Dev Mode**.
3. In the **MCP server** section on the right, click **Enable desktop MCP server**.
4. In OpenStep Desktop, open **Settings**, then **This Mac · Advanced**.
5. Under **Your own tools**, click **Add a tool**.
6. Under **Name**, type `figma`.
7. Under **Address or command**, paste `http://127.0.0.1:3845/mcp`.
8. Click **Add**.

An address for a tool starts with `http://localhost` or `http://127.0.0.1`. The tool is on at once, also in the thread you are in. To use it, start your message like this, and then say what you want.

```text
Use my tool figma on my Mac.
```

Each tool you add has a switch in **Settings** to turn it off, and an **×** to remove it.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| **Allow AI to run programs on this Mac?** with `npx` under it, while you install a plugin | Click **Deny**, and send the message again with **in your own shell, not on my Mac**. **Deny** turns off running programs on your computer. To turn it on again, see the next row. |
| The AI says **Your Mac has "Running programs" turned off** | Open **Settings**, then **This Mac · Advanced**, and turn on **Run programs**. Then tell the AI `I turned it on, go on.` |
| The AI cannot use a program on your computer | On a Mac, put the program in your **Applications** folder. |
| **The MCP gateway is off, so you can't sign in here.** and a grey **Sign in** button | Use the **Sign in** button under **Needs attention**. |
| A plugin is missing after you sign in to another AI tool | Send the install message again, then start a new thread. |

Next: [If you get stuck](/desktop/stuck/).
