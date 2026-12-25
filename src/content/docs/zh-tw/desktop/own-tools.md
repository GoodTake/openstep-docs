---
title: 使用你自己的 AI 工具
description: 在雲端電腦的終端機裡，自己登入 Claude Code、Codex 或 Antigravity。
sidebar:
  order: 4
---

Claude Code、Codex 和 Antigravity 已經裝在你的雲端電腦上。你要在 OpenStep Desktop 裡的終端機，用自己的帳號逐一登入。每個工具只需要登入一次。

## Codex

1. 開啟一個對話，點選右上角的 **Toggle terminal drawer**。終端機會在下方打開。
2. 輸入 `codex`，按 Enter。
3. 選擇 **Sign in with Device Code**。另一個選項 **Sign in with ChatGPT** 需要同一台電腦上的瀏覽器，而你的瀏覽器在 Mac 上。
4. 在瀏覽器裡開啟它顯示的連結，登入並輸入代碼。
5. 回到對話，在對話框下方選擇 Codex 的模型。

![OpenStep Desktop 下方的終端機，Codex 正在詢問要用哪一種方式登入。](/images/desktop/own-tools-1.webp)

ChatGPT 可能會要求你先在它的安全設定裡開啟裝置代碼登入。見 [OpenAI 的登入說明](https://learn.chatgpt.com/docs/auth)。

## Claude Code

1. 點選對話右上角的 **Run in terminal**，再點選 **Run Claude Code in terminal**。
2. 選擇文字樣式，然後依照登入步驟進行。
3. 複製它顯示的登入連結，或按 `c` 複製，然後在瀏覽器裡開啟。
4. 如果瀏覽器顯示一組代碼，把它複製並貼到終端機。
5. 你可以留在終端機，或點選 **Back to chat**，在對話框下方選擇 Claude 的模型。

見 [Anthropic 的登入說明](https://code.claude.com/docs/en/authentication)。

## Antigravity

Antigravity 只能在終端機裡使用，不能在對話裡使用。

1. 點選對話右上角的 **Run in terminal**，再點選 **Run Antigravity in terminal**。
2. 選擇登入方式，在瀏覽器裡開啟它顯示的連結。
3. 從瀏覽器複製代碼，貼到終端機。

見 [Google 的登入說明](https://antigravity.google/docs/install)。

## OpenStep 做什麼、不做什麼

- OpenStep 照廠商發布的原樣安裝這三個工具，並在你點選時打開它們。
- OpenStep 不會替你登入，也永遠不會向你要這些工具的密碼。
- OpenStep 不會讀取或複製這些工具存放登入資料的檔案。雲端電腦的備份也不包含這些檔案。
- 你在對話裡輸入的訊息送給工具之前，OpenStep 會依 [使用規定](/zh-tw/legal/terms/#你不可以做的事) 檢查文字，並且不會保留。你在終端機裡輸入的內容不會被檢查。
- 使用這些工具的費用由你付給廠商，不會用到你的 SSU。
- 你的帳號適用廠商自己的條款，是否遵守由你負責。

## 注意事項

- 如果你的雲端電腦搬到另一台機器，例如升級之後，你可能需要重新登入。你的檔案會跟著搬過去。
- 如果工具的畫面和這裡的步驟不同，請以工具為準。廠商隨時可能改動它。
- 如果對話框顯示 **Enable a provider in Settings to send a message**，表示還沒有可用的工具。請先登入其中一個，或點選 **Open provider settings** 查看它們的狀態。

下一步：[按用量使用 OpenStep 的模型](/zh-tw/desktop/openstep-models/)。
