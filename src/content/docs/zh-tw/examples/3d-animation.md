---
title: 做一段 3D 動畫
description: 讓 AI 使用你電腦上的 Blender，做出並算繪一段短短的 3D 動畫。
sidebar:
  order: 4
---

做完之後，你會有一段 4 秒的影片：一張木凳轉一圈。AI 在你電腦上的 Blender 裡製作，這樣才用得到電腦的繪圖晶片。

![完成的 3D 畫面：一張木凳，背景是素面的暖色。](/images/desktop/blender-stool.webp)

## 事前準備

- 已安裝並登入 OpenStep Desktop，也登入了一個 AI 工具。見 [快速開始](/zh-tw/desktop/start/)。
- Blender，免費軟體。第 1 步會說去哪裡下載。

## 1. 安裝 Blender

Blender 是免費的。到 [blender.org](https://www.blender.org/download/) 下載。

在 Mac 上，選 **macOS Apple Silicon**。打開檔案，把 **Blender** 拖到**應用程式**，再打開它一次。不在**應用程式**裡的 App，AI 用不到。

## 2. 打開一個 Project

打開一個 Project，或[建立一個](/zh-tw/desktop/start/#5-建立一個-project)。要在電腦上算繪，請在 Project 裡做，不要在 Agent 裡做。

## 3. 送出句子

```text
用我 Mac 上的 Blender，用它的快速算繪引擎 Eevee。做一段木凳轉一圈的 3D 動畫，長 4 秒，1920 x 1080，背景是素面的暖色。先算繪一張圖檢查一下，再算繪整段動畫，在這個 Project 裡存成 stool.mp4，然後打開給我看。
```

「快速算繪引擎 Eevee」這幾個字要留著。少了它，AI 選了 Blender 較慢的引擎 Cycles，同樣的 4 秒動畫過了 16 分鐘還沒做完。

## 4. 允許使用 Blender

卡片會問 **Allow AI to run programs on this Mac?**，下面寫著 **Blender**。點選 **Always allow**。

## 5. 等 Blender 做完

Blender 在你的電腦上工作，不會打開它的視窗。AI 會先算繪一張圖，看過之後自己調整鏡頭，再算繪整段動畫。在我們的電腦上，全部大約花了 5 分鐘。

不要讓電腦休眠，也不要結束 OpenStep Desktop。想讓 Blender 停下來，點選 **Stop**，它會馬上停。

![輸入框上方有一行，顯示 Blender、已執行的時間和 Stop 按鈕。](/images/desktop/blender-working.webp)

**你會看到：** 輸入框上方有一行，寫著 **Blender**、時間和 **Stop**。側邊欄顯示 **Working**，**This Mac** 旁邊有一個綠點。

## 6. 看成果

**你會看到：** 你的木凳轉了一圈。影片是 Project 資料夾裡的 **stool.mp4**。

想做別的，就改句子裡的描述：換一樣東西、換長度或換背景。

更多例子：[案例](/zh-tw/examples/overview/)。
