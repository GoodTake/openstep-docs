---
title: 卡住了怎麼辦
description: 找到你螢幕上的文字，看旁邊該怎麼做：購買、登入、檔案、網站和工具。
sidebar:
  order: 7
---

在這一頁搜尋你螢幕上看到的文字，照旁邊寫的做。

## 購買和連線

| 你看到什麼 | 怎麼做 |
| --- | --- |
| 該出現 **Pay** 的地方出現 **Top up** | 點選 **Top up** 購買 SSU，再點選 **Back to Billing**，然後點選 **Pay**。 |
| **Sold out** | 這個方案現在不開放購買。你不會被收費。 |
| **Waiting for a machine, opens by itself** | 等一下。一有空位，你的雲端電腦就會開好。 |
| **We are looking at it by hand** | 想詢問的話，點選旁邊的 **Contact us**。 |
| **Payment failed, we keep trying for two weeks** | 點選 **Change card**。見 [用信用卡付款時](/zh-tw/account/manage-plan/#用信用卡付款時)。 |
| **Overdue** | 點選 **Top up**，買足差的 SSU。見 [用你購買的 SSU 付款時](/zh-tw/account/manage-plan/#用你購買的-ssu-付款時)。 |
| 付款後，App 仍顯示 **Choose a plan** | 等 Billing 頁面顯示 **Running**，再點選 **Check again**。 |
| **Can't reach OpenStep** | 檢查網路連線，再點選 **Try again**。如果沒有用，結束 App 再重新打開。雲端電腦在運作時，[Billing 頁面](https://builder.openstep.academy/plan) 的標題旁邊會顯示 **Running**。 |
| macOS 說無法檢查這個 App，或說它已損毀 | 刪掉檔案，重新下載。 |
| macOS 問你是否要打開這個 App | 點選**打開**。 |

## 登入 OpenStep 和你的 AI

| 你看到什麼 | 怎麼做 |
| --- | --- |
| 登入時瀏覽器沒有打開 | 點選 **Open the page again**，或點選 **Copy link**，再用瀏覽器打開。 |
| **Requesting device** 不是你的電腦 | 直接關閉頁面，不要點 **Approve**。 |
| **Connecting…** | 等幾秒鐘。 |
| **One step left** | 點選 **Continue setup**，登入你的 AI。 |
| 模型選單裡，你的 AI 旁邊顯示 **Not signed in** | 點選打開它的按鈕，再[登入](/zh-tw/desktop/start/#4-登入你的-ai)。 |
| 網頁給你一組代碼 | 複製代碼，貼到 App 裡的 AI 工具。 |
| 已經登入 Codex，但網頁打不開 | 點選 **Signed in, but the page won't open?**。複製那個網頁的完整網址，貼到那裡，再點選 **Send**。 |
| 對話裡出現某個網站的 **Sign in** 按鈕 | 點選它，自己登入。AI 不會輸入任何密碼。 |

## AI 詢問你，或說某項功能關閉了

| 你看到什麼 | 怎麼做 |
| --- | --- |
| **Allow AI to browse the web on this Mac?** | 點選 **Always allow**。下面寫著 **localhost** 時，是 AI 想檢查自己做的網頁。 |
| **Allow AI to read files in these folders?** | 點選 **Always allow**，讓它讀取 **Documents**、**Desktop** 和 **Downloads**。**Allow in this thread** 只到你結束 App 為止。 |
| **Allow AI to run programs on this Mac?**，下面寫著你的軟體名稱，例如 **Blender** | 點選 **Always allow**。 |
| 同一個問題，下面寫著 `npx`，而你正在安裝外掛 | 點選 **Deny**。重新送出訊息，並確認裡面有「在你自己的 shell 裡」。然後照下面的步驟，把執行軟體重新打開。 |
| 寫著 **Question** 的卡片 | AI 想先問你一件事。點選一個答案，或自己打字回答，再點 **Submit**。 |
| 問題上方顯示另一個對話的名稱 | 是那個對話在問你。 |
| macOS 問 OpenStep Desktop 可否使用某個資料夾 | 點選 **Allow**。 |
| **Your Mac has "Running programs" turned off** | 你之前點過 **Deny**。照下面的步驟打開。 |

點了 **Deny** 之後，這個對話不會再問你。其他對話要過一小時，或重新打開 App 之後，才會再問。要自己重新打開：

1. 點選左下角的齒輪，打開 **Settings**。
2. 打開 **This Mac · Advanced**。
3. 打開 **Run programs**。如果是網頁或資料夾，打開 **Browser** 或 **Folders**。
4. 把下面這句話送給 AI。

```text
我打開了，繼續。
```

## 檔案

| 你看到什麼 | 怎麼做 |
| --- | --- |
| 找不到 Project 的檔案 | 打開 **Documents** 資料夾，再依序進入 **OpenStep**、和 Project 同名的資料夾。 |
| 出現兩個檔案，其中一個檔名帶有日期 | 你和 AI 同一時間改了這個檔案。帶日期的是 AI 的版本。 |
| AI 刪除檔案後找不到它 | 看看電腦的垃圾桶。 |
| AI 蓋掉了檔案，而你想要舊的 | 送出 `把那個檔案改回原本的樣子。` 舊版本保留 30 天。 |
| Project 外面的檔案沒有改變 | AI 只讀取它。到 Project 裡找 AI 的版本。 |
| 電話、身分證號碼或卡號變成代碼 | Project 外面的檔案裡，中國內地的手機號碼、身分證號碼和銀行卡號，AI 看到的是代碼。 |
| 超過 200 MB 的檔案 | 它只留在你的電腦上。電腦上的軟體直接在那裡使用它。 |
| **This folder is too big, choose a smaller one** | 改用檔案較少的資料夾。 |
| 網頁版不能附上影片 | 在 Desktop 把它放進 Project 的資料夾。 |

## 網站和 Agent

| 你看到什麼 | 怎麼做 |
| --- | --- |
| AI 做的是放在網路上的網站，不是電腦上的網頁 | 送出[「快速開始」裡的句子](/zh-tw/desktop/start/#6-送出第一則訊息)，保留「不要發布到任何地方」。 |
| 以 `http://localhost` 開頭的網址 | 別人打不開。要[發布 Agent](/zh-tw/agent/publish-and-share/#從-desktop-發布)。 |
| 新的 Agent 沒有出現在 **My agents** 底下 | 等幾分鐘。 |
| Agent 旁邊顯示 **Opening…** | 等一下。[第一次](/zh-tw/desktop/agents/#從瀏覽器到-desktop)最多要一分鐘。 |
| 想建立新的 Agent | 點 **My agents** 旁邊的 **＋**。見 [建立你的第一個 Agent](/zh-tw/start/create-agent/#在-desktop)。 |
| **Only you can provide this** | 提供 Agent 要的資料，或點選 **Not now**。剛開始可以[先用範例](/zh-tw/examples/website/#1-說出你要什麼)。 |
| 網站的修改等了很久 | 訊息裡寫上[「不用自己建置」](/zh-tw/examples/website/#3-換成你自己的價格)。 |
| Agent 沒有用你做好的影片 | [告訴它影片在哪個 Project 資料夾裡](/zh-tw/examples/website/#4-放上你的影片)。 |
| **This change didn't go in**，後面寫著「A file is too large, or its name is too long.」 | 點 **Let AI fix it**。網站上的檔案[最大 25 MB](/zh-tw/examples/website/#4-放上你的影片)。 |
| **Publish** 是灰色的 | 等 AI [做完](/zh-tw/agent/publish-and-share/#從-desktop-發布)。 |
| 發布時發現問題 | 等一下。網頁版的 AI 會[修好](/zh-tw/agent/publish-and-share/#從-desktop-發布)，按網頁版收費。 |
| 找不到網站的網址 | 把滑鼠移到右上角的 **Published** 上。見 [從 Desktop 發布](/zh-tw/agent/publish-and-share/#從-desktop-發布)。 |
| 訪客看不到你的修改 | [再點一次 **Publish**](/zh-tw/agent/publish-and-share/#從-desktop-發布)。 |

## 工具

| 你看到什麼 | 怎麼做 |
| --- | --- |
| 灰色的 **Sign in** 按鈕，旁邊寫著 **The MCP gateway is off, so you can't sign in here.** | 不用理這個按鈕。到 **Settings** 的 **Tools**，在 **Needs attention** 底下點選 **Sign in**。 |
| 齒輪上有橘色圓點，或顯示 **Codex needs a sign-in** | 打開 **Settings**，再打開 **Tools**，點選 **Sign in**。 |
| 核准工具後，網頁載入不了 | 複製那個網頁的完整網址，貼到 **Address of the page your browser opened** 底下，點選 **Finish sign-in**。 |
| AI 沒有用你加入的伺服器 | 開一個新對話。 |
| 登入另一個 AI 工具後，外掛不見了 | 再安裝一次，然後開新對話。 |
| 有一個你沒加過、名為 **this-mac** 的伺服器 | 留著它。它把 AI 和你的電腦接起來。 |
| 電腦上的工具加不進去 | 網址要以 `http://localhost` 或 `http://127.0.0.1` 開頭。 |

要加入或移除工具，見 [加入工具](/zh-tw/desktop/add-tools/)。

## 大家常問的問題

**電腦休眠時，工作會停嗎？**  
AI 自己的工作會繼續。需要你電腦的事要等它醒來：你的檔案、網頁、App 和軟體。如果結束 App，電腦上正在執行的軟體就會停止。

**AI 為什麼變慢？**  
好幾個對話可以同時進行，但每個都會慢一些。等其中一個做完就好。

**我的檔案在哪裡？**  
Project 的資料夾在你的電腦上，位置是 **Documents** 裡的 **OpenStep**。Agent 自己的資料夾不在你的電腦上。

**我需要 Claude 或 ChatGPT 帳號嗎？**  
使用 Desktop 需要，有一個 AI 帳號就夠了。Google 或 Grok 帳號也可以。網頁版用的是 OpenStep 提供的 AI，從你的 SSU 餘額扣款。

**沒有付費方案，可以用 Desktop 嗎？**  
不行。Desktop 需要雲端電腦，只有付費方案才有。沒有方案時，你可以在瀏覽器裡做所有的事，用多少付多少。見 [各方案包含什麼](/zh-tw/start/what-is/#各方案包含什麼)。

**方案怎麼付款？**  
用信用卡每個月付款，直到你取消為止，或用你購買的 SSU 付款。購買時，頁面會顯示你可以用哪一種。見 [選擇方案](/zh-tw/desktop/connect/#選擇方案)。

**可以安裝其他軟體嗎？雲端電腦什麼時候會重新啟動？**  
見 [你的雲端電腦](/zh-tw/desktop/cloud-computer/)。

**可以在兩台電腦上使用嗎？**  
可以。在兩台上登入同一個帳號，它們會開啟同一台雲端電腦，對話都一樣。一次用一台。

**有 Windows 版嗎？**  
目前沒有。支援的電腦見 [安裝 OpenStep Desktop](/zh-tw/desktop/install/)。

**OpenStep 看得到我的 AI 登入資料嗎？**  
OpenStep 不會替你登入。它不會讀取或複製 AI 工具存放登入資料的檔案，備份也不包含這些檔案。

**我需要自己留備份嗎？**  
需要，重要的作品請自己留一份。OpenStep 的備份是用來修復故障機器的，你無法自己開啟。

**為什麼我的訊息沒有送出？**  
訊息從對話送出之前，OpenStep 會依使用規定檢查文字，明顯違反規定的會被攔下。OpenStep 不會保留這段文字。你在終端機裡輸入的內容不會被檢查。規定寫在 [服務條款](/zh-tw/legal/terms/#你不可以做的事)，你的資料會如何處理寫在 [私隱政策](/zh-tw/legal/privacy/)。

**OpenStep Desktop 是誰做的？**  
OpenStep。它是以 T3 Code 原始碼為基礎的非官方版本，與 T3 Tools Inc. 沒有關聯，也未獲其認可。

## 找人幫忙

用瀏覽器打開 [OpenStep Studio](https://builder.openstep.academy)，點選頁面右下角的 **Feedback**。寫下你想做什麼，以及畫面上出現了什麼字。
