---
title: 常見問題
description: 闔上筆電會怎樣、檔案在哪裡、沒有付費方案能不能用 Desktop，以及連不上時怎麼辦。
sidebar:
  order: 7
---

**闔上筆電，工作會停嗎？**  
不會。工作在你的雲端電腦上執行，不在你的 Mac 上。再次打開 Desktop，就能看到進度。

**我的檔案在哪裡？**  
在你的雲端電腦上，位於你的個人資料夾 `/home/user`，不在你的 Mac 上。想帶入已有的程式碼，請在終端機裡從 GitHub 或其他 Git 主機複製（clone）下來。想帶走，就推送回去。

**我可以安裝其他程式嗎？**  
可以，在終端機裡安裝。請盡量裝在你的個人資料夾裡。OpenStep 更新你的雲端電腦時，個人資料夾會保留，裝在其他地方的東西可能會被移除。

**我的雲端電腦什麼時候會重新啟動？**  
更改方案時，以及有時在 OpenStep 更新或維修它的時候。重新啟動會中斷正在執行的工作，你的檔案會保留。

**我應該自己留一份備份嗎？**  
應該。請經常把程式碼推送到 Git 主機。OpenStep 的備份是用來修復故障機器的，你無法自己開啟。

**沒有付費方案，可以使用 Desktop 嗎？**  
不可以。Desktop 需要雲端電腦，只有付費方案才有。沒有方案時，你可以使用 [OpenStep Studio](/zh-tw/start/what-is/) 的全部功能，用多少付多少。各方案列在 [OpenStep Desktop 是什麼](/zh-tw/desktop/what-is/#哪些方案包含它)。

**方案要怎麼付款？**  
用信用卡，或用你購買的 SSU，每個月付一次，直到你取消為止。購買時，頁面會顯示你可以使用哪一種。見 [選擇方案並連線](/zh-tw/desktop/connect/#選擇方案)。

**可以在兩台 Mac 上使用嗎？**  
可以。在兩台上登入同一個帳號，它們會開啟同一台雲端電腦，檔案和對話都一樣。

**有 Windows 版嗎？**  
目前沒有。見 [安裝 OpenStep Desktop](/zh-tw/desktop/install/)。

**我需要 Claude、ChatGPT 或 Google 帳號嗎？**  
目前需要：Desktop 使用 Claude Code、Codex、Antigravity 或 Grok Build，並用你自己的帳號登入。[OpenStep 的模型](/zh-tw/desktop/openstep-models/)不需要其他帳號，但尚未開放。

**OpenStep 看得到我的 Claude、ChatGPT 或 Google 登入資料嗎？**  
OpenStep 不會替你登入，也不會讀取這些登入資料。見 [使用你自己的 AI 工具](/zh-tw/desktop/own-tools/#openstep-做什麼不做什麼)。

**為什麼我的訊息沒有送出？**  
訊息從對話送出之前，OpenStep 會依使用規定檢查文字，明顯違反規定的會被攔下。OpenStep 不會保留這段文字。你在終端機裡輸入的內容不會被檢查。規定寫在 [服務條款](/zh-tw/legal/terms/#你不可以做的事)，你的資料會如何處理寫在 [私隱政策](/zh-tw/legal/privacy/)。

**Desktop 說連不上我的工作區（Can't reach your workspace）。**  
請檢查網路連線，再點選 **Try again**。如果沒有用，請結束 Desktop 再重新打開，它會重新查詢你的雲端電腦在哪裡。如果它正在運作，[Billing 頁面](https://builder.openstep.academy/plan) 的標題旁邊會顯示 **Running**。

**OpenStep Desktop 是誰做的？**  
OpenStep。它是以 T3 Code 原始碼為基礎的非官方版本，與 T3 Tools Inc. 沒有關聯，也未獲其認可。
