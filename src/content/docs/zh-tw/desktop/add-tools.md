---
title: 加入工具：外掛、MCP 伺服器和軟體
description: 在 OpenStep Desktop 加入外掛、網路上的 MCP 伺服器、電腦上的軟體或 App 的工具，並看到它真的能用。
sidebar:
  label: 加入工具
  order: 6
---

工具讓 AI 多會一件事，例如處理新的檔案類型，或使用另一個服務。你用的 AI 不加任何工具已經能做很多事，需要時再加就可以。

## 選你要加什麼

MCP 是讓 AI 使用另一個服務或 App 的方法。

| 你想加的東西 | 怎麼加 | 讓電腦休眠 後能不能用 |
| --- | --- | --- |
| [外掛](#外掛)，教 AI 怎麼做一件工作 | 在對話裡送一則訊息 | 可以 |
| [網路上的 MCP 伺服器](#網路上的-mcp-伺服器)，例如 Notion | **Settings** 裡的 **Tools** | 可以 |
| [電腦上的軟體](#電腦上的軟體)，例如 Blender | 像安裝其他 App 一樣安裝 | 不行 |
| [你電腦上 App 的工具](#你電腦上-app-的工具)，例如 Figma | **Settings** 裡的 **This Mac · Advanced** | 不行 |

## 外掛

外掛也叫 skill。在對話裡請 AI 安裝，就加好了。安裝指令由外掛的作者提供，把下面這句放在指令前面。

```text
在你自己的 shell 裡執行這行指令，不要在我的 Mac 上執行，完成後告訴我：
```

「在你自己的 shell 裡」和「不要在我的 Mac 上執行」這兩句要保留。它們讓 AI 把外掛裝在它工作的雲端電腦上。少了這兩句，AI 可能會想在你的電腦上執行指令。

AI 回覆完成後，[開一個新對話](/zh-tw/desktop/start/#開新對話)。要用某個外掛，就在訊息裡說出它的名字。[剪一支影片](/zh-tw/examples/edit-a-video/#1-安裝兩個影片工具) 用兩個真的外掛示範了整個過程。

在訊息框輸入 `$`，可以看到你的外掛清單。

**你會看到：** 清單裡有你的外掛。你說出名字，AI 就會使用它。

## 網路上的 MCP 伺服器

清單裡一開始就有一個叫 **this-mac** 的項目。它把 AI 和你的電腦連起來，請保留不動。

### 不用登入的

這個例子加入 Microsoft 官方的說明網頁。

1. 點選左下角的齒輪，打開 **Settings**。
2. 打開 **Tools**。
3. 在 **MCP servers** 底下點選 **Add server**。
4. 在 **Name** 輸入 `microsoft-learn`。
5. 選 **URL**，貼上 `https://learn.microsoft.com/api/mcp`。
6. 點選 **Add server**。畫面會出現 **Added microsoft-learn**。
7. 開一個新對話，送出下面這句話。

```text
用 microsoft-learn 這個工具。Mac 版 Excel 要怎麼凍結頂端列？分三個簡短步驟回答，並給我那個網頁的網址。
```

**你會看到：** 大約 30 秒後，出現三個步驟和一個 Microsoft 支援網頁的連結。對話裡顯示 **Used microsoft learn integration**。

### 要登入的

這個例子加入 Notion。我們是用 Codex 試的。

1. 在 **Settings** 的 **Tools** 裡，點選 **Add server**。
2. 在 **Name** 輸入 `notion`。
3. 選 **URL**，貼上 `https://mcp.notion.com/mcp`。
4. 點選 **Add server**。畫面會出現 **Added notion**。
5. 開一個新對話，請 AI 做一件和 Notion 有關的事，例如送出下面這句話。AI 會說它還連不到 Notion。

```text
列出我 Notion 裡最近的三個頁面。只看，不要改任何東西。
```

6. 這時齒輪上有一個橘色圓點。打開 **Settings** 裡的 **Tools**。
7. 在 **Needs attention** 底下找到 **Codex needs a sign-in**，點選那裡的 **Sign in**。下面另一個灰色的 **Sign in** 按鈕按了沒有作用。
8. 在 **Sign in to notion** 視窗裡，點選 **Open sign-in page**。

![Sign in to notion 視窗，裡面有 Open sign-in page 按鈕，以及貼上瀏覽器網頁網址的欄位。](/images/desktop/mcp-sign-in.webp)

9. 在瀏覽器裡同意授權。
10. 瀏覽器接著會打開一個可能載入不了的網頁。複製那個網頁的完整網址。
11. 貼到 **Address of the page your browser opened** 底下。
12. 點選 **Finish sign-in**。
13. 開一個新對話。

要移除伺服器，點選名稱旁邊的垃圾桶圖示，再點 **Remove**。

## 電腦上的軟體

像安裝其他 App 一樣安裝軟體。在 Mac 上，它要放在**應用程式**資料夾。AI 第一次需要用它時，會問 **Allow AI to run programs on this Mac?**，下面寫著軟體名稱，你點選 **Always allow**。

想用 Blender 試一次，或之後更改答覆，見 [使用你的電腦](/zh-tw/desktop/your-computer/#用你自己的軟體算繪)。

## 你電腦上 App 的工具

有些 App 自己附有給 AI 用的工具，Figma 就是一個。[Figma 的說明網頁](https://help.figma.com/hc/en-us/articles/39888612464151) 寫明，需要付費方案上的 Dev 或 Full 席位。

1. 在 Figma 桌面版 App 打開一個 Design 檔案。
2. 切換到 **Dev Mode**。
3. 在右側的 **MCP server** 區塊，點選 **Enable desktop MCP server**。
4. 在 OpenStep Desktop 打開 **Settings** 裡的 **This Mac · Advanced**。
5. 在 **Your own tools** 底下點選 **Add a tool**。
6. 在 **Name** 輸入 `figma`。
7. 在 **Address or command** 貼上 `http://127.0.0.1:3845/mcp`。
8. 點選 **Add**。

工具的網址以 `http://localhost` 或 `http://127.0.0.1` 開頭。加好的工具馬上可以用，目前的對話也可以。使用時，訊息用下面這句開頭，接著說你要做什麼。

```text
用我 Mac 上的 figma 工具。
```

你加的每個工具在 **Settings** 裡都有一個開關，可以關掉它；旁邊的 **×** 可以移除它。

## 遇到問題時

| 你看到的情況 | 怎麼做 |
| --- | --- |
| 安裝外掛時出現 **Allow AI to run programs on this Mac?**，下面寫著 `npx` | 點 **Deny**，重新送出訊息，並確認裡面有「在你自己的 shell 裡」和「不要在我的 Mac 上執行」。點了 **Deny** 之後，AI 就不能在你的電腦上執行軟體。要重新打開，看下一列。 |
| AI 說 **Your Mac has "Running programs" turned off** | 打開 **Settings** 裡的 **This Mac · Advanced**，開啟 **Run programs**。然後告訴 AI「我打開了，繼續。」 |
| AI 用不到你電腦上的某個軟體 | 把軟體放進**應用程式**資料夾。 |
| 出現 **The MCP gateway is off, so you can't sign in here.** 和灰色的 **Sign in** 按鈕 | 改按 **Needs attention** 底下的 **Sign in**。 |
| 登入另一個 AI 工具後，找不到外掛 | 把安裝訊息再送一次，然後開新對話。 |

下一步：[卡住了怎麼辦](/zh-tw/desktop/stuck/)。
