---
title: Make a 3D animation
description: Let the AI use Blender on your own computer to make and render a short 3D animation.
sidebar:
  order: 4
---

At the end you have a 4-second film of a wooden stool that turns around once. The AI builds it in Blender on your computer, so that it can use your computer's graphics chip.

![The finished 3D picture of a wooden stool on a warm plain background.](/images/desktop/blender-stool.webp)

## What you need

- OpenStep Desktop, installed and signed in, with one AI tool signed in. See [Quick start](/desktop/start/).
- Blender, which is free. Step 1 shows where to get it.

## 1. Install Blender

Blender is free. Download it from [blender.org](https://www.blender.org/download/).

On a Mac, choose **macOS Apple Silicon**. Open the file, drag **Blender** onto **Applications**, and open it once. The AI cannot use an app that is not in **Applications**.

## 2. Open a Project

Open a Project, or [make one](/desktop/start/#5-make-a-project). Use a Project, not an Agent, for rendering on your computer.

## 3. Send the sentence

```text
Use Blender on my Mac, with its fast renderer Eevee. Make a 3D animation of a wooden stool that turns around once, 4 seconds long, 1920 by 1080, on a warm plain background. First render one picture and check it. Then render the whole animation, save it in this project as stool.mp4, and open it for me.
```

Keep the words `fast renderer Eevee`. Without them, the AI chose Cycles, Blender's slow renderer: after 16 minutes, the same 4 seconds were still not finished.

## 4. Allow Blender

The card asks **Allow AI to run programs on this Mac?** with **Blender** under it. Click **Always allow**.

## 5. Wait while Blender works

Blender works on your computer without opening its window. The AI renders one picture first, looks at it and corrects the camera by itself. Then it renders the animation. All of it took about 5 minutes on our computer.

Keep your computer awake, and do not quit OpenStep Desktop. To stop Blender, click **Stop**. It stops at once.

![A line above the message box shows Blender, the time it has been running, and a Stop button.](/images/desktop/blender-working.webp)

**You will see:** a line above the message box with **Blender**, the time and **Stop**. The sidebar says **Working**, and a green dot is beside **This Mac**.

## 6. Watch the result

**You will see:** your stool, turning once. The film is **stool.mp4** in your Project's folder.

To make something else, change what the sentence describes: another thing, another length or another background.

More: [Examples](/examples/overview/).
