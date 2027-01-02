---
title: Use the files, programs and power of your computer
description: What the AI can do with your computer, one sentence to try for each, and how to render a 3D animation with your own Blender.
sidebar:
  label: Use your computer
  order: 5
---

The AI works on its own computer, the cloud computer in your plan. It reaches over to your computer when it needs your files, a web page, or the power of your computer.

## When the AI asks

The first time the AI needs something on your computer, a blue card appears above the message box. It may ask to browse the web, to read your **Documents**, **Desktop** and **Downloads** folders, or to run a program. Under a request to run a program, you see the program's name.

![A blue card above the message box asks if the AI may read files in the Documents, Desktop and Downloads folders, with three buttons.](/images/desktop/ask-folders.webp)

| Button | What it does |
| --- | --- |
| **Always allow** | The AI may do it from now on. |
| **Allow in this thread** | The AI may do it in this thread until you quit the app. |
| **Deny** | The AI may not do it. If you change your mind, write in the same thread that it may, and it asks you again. Other threads ask again after an hour, or after you open the app again. |

If another thread is the one that asks, its name stands above the question. macOS may also ask if OpenStep Desktop may use a folder. Click **Allow**.

To undo **Deny**, or to change any other answer:

1. Click the gear at the bottom left to open **Settings**.
2. Open **This Mac · Advanced**.
3. Turn the switch on or off: **Browser**, **Folders** or **Run programs**.
4. If the AI had stopped, send it this sentence.

```text
I turned it on, go on.
```

![Settings, This Mac · Advanced, with a switch each for Browser, Folders and Run programs.](/images/desktop/this-mac-settings.webp)

## Try it

Send each sentence as it is written.

### Open an app or a web page

```text
Open YouTube in Safari.
```

```text
Open the Calculator.
```

**You will see:** Safari or the Calculator opens on your computer. The AI does not ask first. In this version, it cannot click inside your apps.

### See your files

```text
What is on my Desktop?
```

Click **Always allow** when the card asks about your folders.

**You will see:** a list of what is on your computer's desktop.

### Change a spreadsheet and put it back

1. Make a Project, as in [Quick start](/desktop/start/#5-make-a-project).
2. Copy an Excel file into the Project's folder. You find it in **Documents**, then **OpenStep**.
3. In that Project, send this sentence.

```text
Add a column with the total.
```

**You will see:** when you open the file on your computer, it has the new column and keeps its look.

To get the old file back, send this sentence.

```text
Put that file back as it was before.
```

**You will see:** the file is as it was.

### Ask about a video on the web

Paste the address of a YouTube video into the message box. Add this sentence and send both. The video must have captions.

```text
What is this video about? Open it and read the captions before you answer.
```

If a card asks about the web, click **Always allow**.

**You will see:** the main points of the video.

If a website wants you to sign in, a **Sign in** button appears in the conversation. Click it, and sign in yourself in the page beside the conversation. The AI types no passwords.

## Render with your own programs

The AI can run programs that you have installed, such as Blender. They work on your computer, so they use its graphics chip and memory.

1. Install the program, and open it once. On a Mac, it has to be in **Applications**.
2. Ask for it by name in a [Project](/desktop/start/#5-make-a-project), not in an Agent: “Use Blender on my Mac”.
3. The card asks **Allow AI to run programs on this Mac?** with the name of the program under it. Click **Always allow**.

![A line above the message box shows Blender, the time it has been running, and a Stop button.](/images/desktop/blender-working.webp)

**You will see:** a line above the message box with the name of the program, the time and **Stop**. Keep your computer awake, and do not quit OpenStep Desktop meanwhile.

To try it from start to end, see [Make a 3D animation](/examples/3d-animation/).

## What happens to your files

A Project's folder is on your computer, in **Documents**, then **OpenStep**.

| What happens | What you get |
| --- | --- |
| You and the AI change one file at the same moment | Your file keeps its name. The AI's file is beside it, with the date in its name. |
| The AI deletes a file in a Project | The file goes to the Trash on your computer. |
| The AI replaces a file in a Project | The older version is kept for 30 days. Ask the AI to put the file back. |
| A file is larger than 200 MB | It stays on your computer only. Programs on your computer use it there. |
| The Project has a Git repository | The commits are the same on your computer and on your cloud computer, yours and the AI's. |
| The file is outside a Project | The AI reads it and never changes it. It saves its own version in the Project. In tables, mobile and ID numbers of mainland China and bank card numbers reach the AI as codes. Other numbers, such as a Hong Kong phone number, reach it as they are. |

A Project with thousands of files takes a few minutes the first time. After your last change, wait a few seconds before you quit the app.

If your Mac keeps **Documents** in iCloud, Control-click the **OpenStep** folder in **Documents** and choose [Keep Downloaded](https://support.apple.com/guide/mac-help/mchl1a02d711/mac). Your files then stay on your Mac.

## While your computer sleeps or is off

These go on:

- The AI's own work on its cloud computer.
- The web version, in any browser.

These wait until your computer is awake:

- Reading your files.
- Looking at web pages on your computer.
- Opening apps and browsers.
- Running your programs. A program that is running pauses.

Letting your computer sleep is not the same as quitting the app. If you quit, a program that is running on your computer ends.

Next: [Add tools](/desktop/add-tools/).
