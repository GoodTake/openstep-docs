---
title: 使用你自己的 AI 工具
description: 在 OpenStep Desktop 裡，用自己的帳號登入 Codex、Claude Code、Antigravity 或 Grok Build。
sidebar:
  order: 4
---

Codex、Claude Code、Antigravity 和 Grok Build 已經替你裝好。你要用自己的帳號逐一登入，每個工具只需要登入一次。

第一次打開 OpenStep Desktop 時，它會問你有哪一種帳號：ChatGPT、Claude、Google 或 Grok。選一個，工具就會在步驟旁邊打開。有一個就可以開始。

想先略過，點選 **Not now**。之後要回來，打開 **Settings**，再點選 **Account**，找到 **AI accounts**。

## Codex

1. 在 **ChatGPT** 旁邊，點選 **Open Codex**。
2. 按 Enter，直到出現連結。
3. 點選連結，在瀏覽器裡登入。
4. 回到 OpenStep Desktop。工作區會自動打開，並且已經選好 Codex。

![OpenStep Desktop 左邊是三個步驟，右邊是詢問登入方式的 Codex。](/images/desktop/own-tools-1.webp)

如果你已經登入，但瀏覽器裡的網頁打不開，點選 **Signed in, but the page won't open?**。複製那個網頁的完整網址（開頭是 `localhost` 或 `127.0.0.1`），貼到那裡，再點選 **Send**。

見 [OpenAI 的登入說明](https://learn.chatgpt.com/docs/auth)。

## Claude Code

1. 在 **Claude** 旁邊，點選 **Open Claude Code**。
2. 按 Enter，直到出現連結。
3. 點選連結，在瀏覽器裡登入。
4. 如果網頁給你一組代碼，把它複製並貼到 Claude Code。
5. 工作區會自動打開，並且已經選好 Claude Code。

見 [Anthropic 的登入說明](https://code.claude.com/docs/en/authentication)。

## Antigravity

1. 在 **Google** 旁邊，點選 **Open Antigravity**。
2. 按 Enter，直到出現連結。
3. 點選連結，在瀏覽器裡登入。
4. 如果網頁給你一組代碼，把它複製並貼到 Antigravity。
5. 工作區會自動打開，並且已經選好 Antigravity。

見 [Google 的登入說明](https://antigravity.google/docs/install)。

## Grok Build

1. 在 **Grok** 旁邊，點選 **Open Grok Build**。
2. 如果你用的是 Grok 帳號，按向下鍵選 **Sign in with Grok**。
3. 按 Enter，直到出現連結。
4. 點選連結，在瀏覽器裡登入。這個登入會經過 Cursor，所以有些網頁上會寫 Cursor。
5. 回到 OpenStep Desktop。工作區會自動打開，並且已經選好 Grok Build。

見 [xAI 的 Grok Build 說明](https://docs.grok.com/build/overview)。

## 切換到另一個工具

1. 點選輸入框下方的模型名稱。
2. 在左邊選一個工具，再選一個模型。每個工具都會顯示你是否已經登入。
3. 如果工具顯示 **Not signed in**，點選打開它的按鈕，例如 **Open Claude Code**，照上面的步驟登入。之後會回到工作區，並且已經選好那個工具。

## OpenStep 做什麼、不做什麼

- OpenStep 照廠商發布的原樣安裝這四個工具，並在你點選時打開它們。
- OpenStep 不會替你登入，也永遠不會向你要這些工具的密碼。
- OpenStep 不會讀取或複製這些工具存放登入資料的檔案。備份也不包含這些檔案。你為了完成 Codex 登入而貼上的網址只會送給 Codex，不會保留。
- 你在對話裡輸入的訊息送給工具之前，OpenStep 會依 [使用規定](/zh-tw/legal/terms/#你不可以做的事) 檢查文字，並且不會保留。你在終端機裡輸入的內容不會被檢查。
- 使用這些工具的費用由你付給廠商，不會用到你的 SSU。
- 你的帳號適用廠商自己的條款，是否遵守由你負責。

## 注意事項

- 如果 OpenStep 把你搬到另一台機器，例如升級之後，你可能需要重新登入。你的檔案會跟著搬過去。
- 如果工具的畫面和這裡的步驟不同，請以工具為準。廠商隨時可能改動它。
- 如果新對話顯示 **One step left**，表示還沒有可用的工具。點選 **Continue setup**，登入其中一個。

下一步：[按用量使用 OpenStep 的模型](/zh-tw/desktop/openstep-models/)。
