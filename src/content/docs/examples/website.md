---
title: Make a website
description: Make a website in Desktop, put in the prices from your own spreadsheet, and publish it at an address other people can open.
sidebar:
  order: 2
---

At the end you have a website at an address that other people can open, with the prices from a spreadsheet on your computer. You do all of it in Desktop.

![A published one-page website for a woodworking shop, with its price list.](/images/desktop/website-result.webp)

## What you need

- OpenStep Desktop, installed and signed in, with one AI tool signed in. See [Quick start](/desktop/start/).
- A spreadsheet with names and prices on your computer's desktop, called `Price list.xlsx`. Numbers on a Mac can make one: choose **File**, **Export To**, **Excel**.

## 1. Say what you want

1. In Desktop, click **＋** beside **My agents**.
2. Type `website` in **Search products**, and click **Website or app**.
3. Type the sentence below into the message box. Put your own shop in place of Ken's Workshop.
4. Click **Create**.

```text
A one-page website for a small woodworking shop called Ken's Workshop: a short introduction, a price list with three tables and two chairs, and the opening hours. Warm and simple. Use sample prices and hours for now. I change them later, so do not ask me for them.
```

Keep the last two sentences. Without them, the AI keeps asking you for prices. To write a request of your own, see [Describe what you want](/build/describe/).

![A new Agent in Desktop: Website or app is chosen, the request is in the message box, and the Create button is beside it.](/images/desktop/website-create.webp)

**You will see:** after about half a minute, your AI starts to work. The website has a name of its own under **My agents**.

If the AI makes pictures for your website, they are paid from your SSU balance. In our run it made two, for 1.00 SSU each. To have none, add “Make no pictures” to the sentence.

## 2. Look at it

Click **See result** at the top right.

![The website beside its conversation, as See result shows it.](/images/desktop/website-see-result.webp)

**You will see:** your website with sample prices, beside the conversation. Keep this page open: it shows every change you ask for in Desktop.

## 3. Put in your own prices

Send this in the Agent's conversation.

```text
Put the prices from the file "Price list.xlsx" on my Desktop into the price list of the website. Use the names and prices exactly as they are in the file, and take out any note that says they are samples. Change nothing else, and do not run a build: I look at the preview myself.
```

The sentence ends with **do not run a build** for a reason. Without those words, the AI may test the whole website first, and a small change then takes much longer.

The AI asks **Allow AI to read files in these folders?** The folders are **Documents**, **Desktop** and **Downloads**. Click **Always allow**. If your computer also asks, click **Allow**.

![A blue card above the message box asks if the AI may read files in the Documents, Desktop and Downloads folders.](/images/desktop/ask-folders.webp)

![The Agent in Desktop with the message about the prices and the answer of the AI.](/images/desktop/website-prices.webp)

**You will see:** the AI says that the prices are in. Visitors cannot see them until you publish.

## 4. Put your video on it

Skip this step if you have no video. The sentence uses a file called `final.mp4` from the Project `my-video`. Write the names of your own file and Project in their place.

```text
Put the video final.mp4 on the website, under the introduction. It is on my Mac in Documents, OpenStep, my-video. If it is larger than 25 MB, use a smaller copy. It starts only when a visitor clicks it. Change nothing else, and do not run a build: I look at the preview myself.
```

A file on the website can be at most 25 MB. In our runs, a video below that took less than a minute. One that had to be made smaller first took about 4 minutes.

**You will see:** the AI says that the video is on the website.

## 5. Publish it

1. Look at the prices once more with **See result**.
2. Click **Publish** at the top right, and read the question.
3. Click **Publish**.

![The question before publishing, with the Publish button.](/images/desktop/website-publish.webp)

The button says **Publishing…** for up to four minutes. If a problem turns up, the AI on the web fixes it, paid from your SSU balance. In one of our runs, that cost 1.20 SSU.

![The address of the website under the Published button.](/images/desktop/website-address.webp)

**You will see:** the button says **Published**. Point at it or click it, and the address of your website appears, like `https://app-….openstep.academy`. Send it to anyone.

You can also use an address of your own. See [Domains](/build/domains/). For who may open your website, see [Publish and share](/agent/publish-and-share/).

## 6. Change it later

Say what you want in the same conversation, look at it with **See result**, and click **Publish** again. For new prices, save them in `Price list.xlsx` and send the sentence in step 3 again. To go back to an older version or take the website offline, see [Go live](/build/go-live/#roll-back-to-an-earlier-version).

## If something goes wrong

| What you see | What to do |
| --- | --- |
| The AI asks you for prices | Say that it should use samples for now, and keep the last two sentences in step 1. |
| A change takes very long | Wait. End your next message with “do not run a build: I look at the preview myself”. |
| Your Agent is not under **My agents** | Wait a few minutes. |
| **This change didn't go in**, with “A file is too large, or its name is too long.” | A file on the website can be at most 25 MB. Click **Let AI fix it**. The AI makes the file smaller. |
| **Publish** is grey | Wait until the AI has finished. |
| Publishing finds a problem | Wait. The AI on the web fixes it, at the web's price. What it did shows in Desktop, marked **On the web**. |
| You look for the address | Point at **Published** at the top right. |

More: [Examples](/examples/overview/).
