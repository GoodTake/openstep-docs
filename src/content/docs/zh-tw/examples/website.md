---
title: 做一個網站
description: 在 Desktop 做一個網站，放進你自己試算表裡的價格，再發布到別人打得開的網址。
sidebar:
  order: 2
---

做完之後，你會有一個別人打得開的網站，上面的價格來自你電腦上的試算表。全程都在 Desktop 裡做。

![木工坊的單頁網站，可以看到價目表和營業時間。](/images/desktop/website-result.webp)

圖片都取自英文的例子。你用中文說，網站就是中文的。

## 事前準備

- 已安裝並登入 OpenStep Desktop，也登入了一個 AI 工具。見 [快速開始](/zh-tw/desktop/start/)。
- 電腦桌面上有一個寫著名稱和價格的試算表，檔名是 `價目表.xlsx`。用 Mac 上的 Numbers 的話，選「檔案」、「輸出至」、「Excel」就能做出來。

## 1. 說出你要什麼

1. 在 Desktop 點 **My agents** 旁邊的 **＋**。
2. 在 **Search products** 輸入 `website`，再點 **Website or app**。
3. 把下面這段打進輸入框。「老陳木工坊」換成你自己的店。
4. 點 **Create**。

```text
替一家小木工坊「老陳木工坊」做一個單頁網站：簡短介紹、三張桌子和兩張椅子的價目表、營業時間。風格溫暖簡單。價格和時間先用範例，我之後會改，不用問我。
```

最後一句要留著。少了它，AI 會一直向你要價格。想寫自己的需求，見 [描述你想要的東西](/zh-tw/build/describe/)。

![在 Desktop 新建 Agent：已選好 Website or app，輸入框裡是需求，旁邊是 Create 按鈕。](/images/desktop/website-create.webp)

**你會看到：** 大約半分鐘後，你的 AI 開始工作。網站會自動取好名字，出現在 **My agents** 底下。

如果 AI 替網站做圖片，會從你的 SSU 餘額扣款。我們試的那次做了兩張，每張 1.00 SSU。不想要圖片，就在上面那段加一句「不要做圖片」。

## 2. 看一眼

點右上角的 **See result**。

![See result 打開的頁面：對話旁邊就是網站。](/images/desktop/website-see-result.webp)

**你會看到：** 一個用範例價格的網站，就在對話旁邊。這個頁面可以一直開著，你在 Desktop 要求的每個修改都會出現在這裡。

## 3. 換成你自己的價格

在這個 Agent 的對話裡送出下面這段。

```text
把我桌面上「價目表.xlsx」裡的價格放進網站的價目表，名稱和價格都照檔案寫，並拿掉註明是範例的字樣。其他不要動，也不用自己建置，我會看預覽。
```

句子裡的「不用自己建置」有它的作用。少了這幾個字，AI 可能會先把整個網站測試一遍，一個小修改也要等很久。

AI 會問 **Allow AI to read files in these folders?**，指的是 **Documents**、**Desktop** 和 **Downloads** 三個資料夾。點 **Always allow**。如果電腦也跳出詢問，點 **Allow**。

![輸入框上方的藍色卡片，詢問 AI 能否讀取 Documents、Desktop 和 Downloads 資料夾裡的檔案。](/images/desktop/ask-folders.webp)

![Desktop 裡的 Agent，畫面上是放入價格的訊息和 AI 的回覆。](/images/desktop/website-prices.webp)

**你會看到：** AI 回覆價格放好了。發布之前，訪客還看不到。

## 4. 放上你的影片

沒有影片就跳過這一步。下面這段用的是「我的影片」這個 Project 裡的 `完成版.mp4`。檔名和 Project 名稱換成你自己的。

```text
把 完成版.mp4 放到網站的介紹下面。它在我的 Mac 上，位置是「文件」的 OpenStep 裡的「我的影片」。大於 25 MB 的話，用小一點的版本。訪客點了才播放。其他不要動，也不用自己建置，我會看預覽。
```

網站上的檔案最大 25 MB。我們試的時候，放上一支小於 25 MB 的影片不到一分鐘；要先縮小的，花了 4 分鐘左右。

**你會看到：** AI 回覆影片放上網站了。

## 5. 發布

1. 用 **See result** 再核對一次價格。
2. 點右上角的 **Publish**，看一下跳出的問題。
3. 點 **Publish**。

![發布前跳出的問題，附有 Publish 按鈕。](/images/desktop/website-publish.webp)

接下來最多四分鐘，按鈕顯示 **Publishing…**。如果發現問題，網頁上的 AI 會修好，從你的 SSU 餘額扣款。我們有一次因此花了 1.20 SSU。

![Published 按鈕下方顯示網站的網址。](/images/desktop/website-address.webp)

**你會看到：** 按鈕變成 **Published**。把滑鼠移上去或點一下，就會出現網站的網址，像 `https://app-….openstep.academy`。把它傳給誰都可以。

你也可以用自己的網址，見 [網域](/zh-tw/build/domains/)。誰可以打開你的網站，見 [發布與分享](/zh-tw/agent/publish-and-share/)。

## 6. 之後修改

在同一段對話裡說出你想改什麼，用 **See result** 檢查，再點一次 **Publish**。換價格的話，把新價格存進 `價目表.xlsx`，再送一次第 3 步的句子。要回到舊版或讓網站下線，見 [讓網站上線](/zh-tw/build/go-live/#回復到較早的版本)。

## 遇到問題時

| 你看到的情況 | 怎麼做 |
| --- | --- |
| AI 向你要價格 | 告訴它先用範例。第 1 步的最後一句要留著。 |
| 一個修改等了很久 | 再等一下。下一則訊息最後加上「不用自己建置，我會看預覽」。 |
| **My agents** 底下沒有你的 Agent | 等幾分鐘。 |
| **This change didn't go in**，後面寫著「A file is too large, or its name is too long.」 | 網站上的檔案最大 25 MB。點 **Let AI fix it**，AI 會把檔案縮小。 |
| **Publish** 是灰色的 | 等 AI 做完。 |
| 發布時發現問題 | 等它處理。網頁版的 AI 會修好，按網頁版收費。它做了什麼，Desktop 裡也看得到，標著 **On the web**。 |
| 找不到網址 | 把滑鼠移到右上角的 **Published** 上。 |

更多例子：[案例](/zh-tw/examples/overview/)。
