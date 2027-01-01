---
title: Edit a video
description: Turn a recording of you talking into a short vertical video with captions and an animated title, by telling the AI what you want.
sidebar:
  order: 3
---

You film yourself talking. At the end you have a short vertical video with captions and an animated title at the start. You tell the AI what you want, and it does the editing.

![Three moments of a finished vertical video side by side, with the animated title and captions.](/images/desktop/video-result.webp)

## What you need

- OpenStep Desktop, installed and signed in, with one AI tool signed in. See [Quick start](/desktop/start/). We tried these steps with Codex.
- A recording of one person talking, as your phone or computer saves it (.mov or .mp4), below 200 MB. Pauses, ums and a sentence you said again are fine. The AI takes them out.

## 1. Install the two video tools

You do this only once. [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) cuts, takes out pauses and adds captions. [HyperFrames](https://github.com/heygen-com/hyperframes) makes titles and motion. Both are free and made by others.

Copy this whole message into the message box in OpenStep Desktop and send it. You do not need to understand the commands: the AI runs them. “Your own shell” is the command line on the AI's computer.

```text
Get ready to edit videos. In your own shell, not on my Mac, run these three commands one after the other, and tell me when they are done:
npx -y ffmpeg-skill@5.10.0 setup
npx -y ffmpeg-skill@5.10.0 setup speech
env -u HYPERFRAMES_SKIP_SKILLS npx -y hyperframes@0.10.85 skills update
```

It took about a minute when we tried it.

![The install message in OpenStep Desktop and the answer of the AI below it.](/images/desktop/video-install.webp)

**You will see:** the AI says that the three commands are done.

## 2. Make a Project and put your recording in it

1. Click **＋** beside **Projects**.
2. Choose **Start from scratch**.
3. Under **Project name**, type `my-video`. You can use your own name.
4. Click **Create**.
5. On your computer, open your **Documents** folder, then **OpenStep**, then **my-video**.
6. Drag your recording into this folder.
7. Rename the recording to `talk.mov`, so that the sentences below work as they are. If it ends in .mp4, call it `talk.mp4`, and write `talk.mp4` in the sentences too. On a Mac, click the recording once and press ⌘I to see the ending and change the name.

**You will see:** **What should we build in my-video?** in OpenStep Desktop, and `talk.mov` in the folder.

## 3. Cut it

Do you say names or special words, or speak another language than English? Then [write a script](#write-a-script) first.

Send this in the new thread of your Project, under **What should we build in my-video?** Change `30 seconds` to the longest your video may be.

```text
Use make short of ffmpeg-skill, in your own shell. Turn talk.mov into a vertical video of at most 30 seconds. Take out the pauses, the ums and the sentence I said wrong. Add large captions in which each word turns yellow as it is said. Keep a record of the cut, so that it can be changed later. Save the video in this project as short.mp4, then open it for me.
```

A one-minute recording took 5 to 8 minutes. You can close your computer while the AI works.

![The sentence that asks for the cut, and the answer of the AI with short.mp4.](/images/desktop/video-cut.webp)

**You will see:** `short.mp4` opens in the video player of your computer. Each word in the captions turns yellow as you say it. In our run, a recording of 58 seconds became a video of 24 seconds.

If a card with **Question** appears above the message box, the AI wants to know something first. Click an answer, or type your own and click **Submit**.

## 4. Say what to change

Watch the video. Then tell the AI what to change, in the same thread. This sentence changes words in the captions. Put your own words in place of `forty years` and `40 years`.

```text
In the captions, write “forty years” instead of “40 years”. Leave everything else as it is, and open the video again.
```

A change can take several minutes.

**You will see:** the video opens again with your change.

## 5. Add an animated title

Send this in the same thread. Change these parts to your own:

- `3 seconds` is the length of the title.
- `Three things about a good table` is the big text.
- `Ken's Workshop` is the small text, for example your name.
- `Warm wood colors` is the look.

```text
Use HyperFrames, in your own shell, to make an animated title for the start of short.mp4, 3 seconds long and in the same size. Big text: Three things about a good table. Small text below it: Ken's Workshop. Warm wood colors. Put it in front of the video, save the result as final.mp4, and open it for me.
```

It took about 8 minutes, while two other threads were working too. The AI shows pictures of the title in the conversation while it works. You can close your computer meanwhile.

![Three moments of the animated title: a table draws itself, then the big and the small text appear.](/images/desktop/video-title.webp)

**You will see:** `final.mp4` opens. The title comes first, then you start to talk. In our run, the title was 3 seconds of dark wood with a table that drew itself in gold lines. It has no sound.

## 6. Find your video

Open your **Documents** folder, then **OpenStep**, then **my-video**.

| In the folder | What it is |
| --- | --- |
| `final.mp4` | Your finished video, with the title |
| `short.mp4` | The video without the title |
| `talk.mov` | Your recording |
| `short.record.json` | What was cut. The AI uses it when you ask for a change |
| A folder for the title | The files of the animated title. Its name is chosen by the AI |

**You will see:** `final.mp4`, ready to post.

## Write a script

The captions come from what the AI hears. It can get a name or a special word wrong, and in some languages more than that: in Chinese, we saw wrong words in most sentences. A script makes the captions right.

1. Open a text editor and make a new document. On a Mac, use TextEdit and choose **Format**, then **Make Plain Text**.
2. Type what you say in the recording, one sentence on each line.
3. Save it as `script.txt` in the folder **my-video**.
4. Add this at the end of the sentence in step 3, and send it. If you have cut the video already, send the whole sentence again.

```text
The script is in script.txt. Make the captions follow the script.
```

The AI also tells you what you said that is not in the script, so that you can have it cut.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| **Allow AI to run programs on this Mac?** with `npx` under it | Click **Deny**. Send the sentence again, and check that it says `in your own shell`. **Deny** also turns off programs such as Blender: turn them on again in **Settings**, **This Mac · Advanced**, **Run programs**. |
| Your computer asks if OpenStep Desktop may use your folders | Click **Allow**. |
| Your recording is 200 MB or larger | Use a smaller file. A larger file stays on your computer only. |
| The captions have wrong words | [Write a script](#write-a-script). |
| A change takes long | Wait. Bigger captions took about 7 minutes in our run. |
| The AI is slow while other threads work | Wait. Several threads can work at once, and each gets slower. |
| You signed in to another AI tool after step 1 | Send the message from step 1 again, then start a [new thread](/desktop/start/#start-another-thread). |

More: [Examples](/examples/overview/).
