---
title: 使用你電腦上的檔案、軟體和效能
description: AI 可以用你的電腦做哪些事、每件事一句可以照著送出的話，以及怎樣用你自己的 Blender 算繪 3D 動畫。
sidebar:
  label: 使用你的電腦
  order: 5
---

AI 在它自己的電腦上工作，也就是你方案裡的雲端電腦。需要你的檔案、某個網頁或電腦的效能時，它會伸手到你的電腦上來做。

## AI 詢問你的時候

AI 第一次需要用到電腦上的東西時，輸入框上方會出現一張藍色卡片。它可能想瀏覽網頁、讀取 **Documents**、**Desktop** 和 **Downloads** 資料夾，或執行某個軟體。要執行軟體時，問題下面會寫出軟體的名稱。

![輸入框上方的藍色卡片，詢問 AI 可否讀取 Documents、Desktop 和 Downloads 資料夾裡的檔案，下面有三個按鈕。](/images/desktop/ask-folders.webp)

| 按鈕 | 作用 |
| --- | --- |
| **Always allow** | 以後 AI 都可以做這件事。 |
| **Allow in this thread** | AI 在這個對話裡可以做這件事，直到你結束 App 為止。 |
| **Deny** | AI 不能做這件事。改變主意的話，在同一個對話裡告訴 AI 可以做，它就會再問你。其他對話要過一小時，或重新打開 App 之後，才會再問。 |

如果提出要求的是另一個對話，問題上方會顯示它的名稱。macOS 也可能問 OpenStep Desktop 可否使用某個資料夾，點選 **Allow**。

想收回 **Deny**，或更改其他答覆：

1. 點選左下角的齒輪，打開 **Settings**。
2. 打開 **This Mac · Advanced**。
3. 打開或關閉開關：**Browser**、**Folders** 或 **Run programs**。
4. 如果 AI 之前停下來了，把下面這句話送給它。

```text
我打開了，繼續。
```

![Settings 裡的 This Mac · Advanced，Browser、Folders 和 Run programs 各有一個開關。](/images/desktop/this-mac-settings.webp)

## 試試看

把句子照樣送出就可以。

### 打開 App 或網頁

```text
在 Safari 打開 YouTube。
```

```text
打開計算機。
```

**你會看到：** Safari 或計算機在你的電腦上打開。AI 不會先問你。這個版本還不能在你的 App 裡面點按。

### 看看你的檔案

```text
我的桌面上有什麼？
```

卡片詢問資料夾時，點選 **Always allow**。

**你會看到：** 電腦桌面上的東西列成一張清單。

### 修改試算表，再改回來

1. 建立一個 Project，做法見 [快速開始](/zh-tw/desktop/start/#5-建立一個-project)。
2. 把一個 Excel 檔案複製到 Project 的資料夾裡。資料夾在 **Documents** 裡的 **OpenStep** 底下。
3. 在這個 Project 裡送出下面這句話。

```text
加一欄總計。
```

**你會看到：** 在電腦上打開檔案，多了一欄，原本的版面樣式還在。

想拿回原本的檔案，送出這句話。

```text
把那個檔案改回原本的樣子。
```

**你會看到：** 檔案回到原本的樣子。

### 詢問網路上的影片

把一支 YouTube 影片的網址貼到輸入框，加上下面這句話，一起送出。影片要有字幕才行。

```text
這支影片在講什麼？回答之前先打開它，讀一讀字幕。
```

如果出現卡片詢問瀏覽網頁，點選 **Always allow**。

**你會看到：** 影片的重點。

如果某個網站要求登入，對話裡會出現 **Sign in** 按鈕。點選它，在對話旁邊的網頁裡自己登入。AI 不會輸入任何密碼。

## 用你自己的軟體算繪

AI 可以執行你安裝的軟體，例如 Blender。軟體在你的電腦上工作，所以用得到電腦的繪圖晶片和記憶體。

1. 安裝軟體，並打開一次。在 Mac 上，它要放在**應用程式**裡。
2. 在 [Project](/zh-tw/desktop/start/#5-建立一個-project) 裡說出它的名字，例如「用我 Mac 上的 Blender」。不要在 Agent 裡做。
3. 卡片會問 **Allow AI to run programs on this Mac?**，下面寫著軟體名稱。點選 **Always allow**。

![輸入框上方有一行，顯示 Blender、已執行的時間和 Stop 按鈕。](/images/desktop/blender-working.webp)

**你會看到：** 輸入框上方有一行，寫著軟體名稱、時間和 **Stop**。這段時間不要讓電腦休眠，也不要結束 OpenStep Desktop。

想從頭到尾試一次，見 [做一段 3D 動畫](/zh-tw/examples/3d-animation/)。

## 你的檔案會怎樣

Project 的資料夾在你的電腦上，位置是 **Documents** 裡的 **OpenStep**。

| 發生什麼事 | 結果 |
| --- | --- |
| 你和 AI 同一時間改了同一個檔案 | 你的檔案保留原名。AI 的版本放在旁邊，檔名帶有日期。 |
| AI 刪除了 Project 裡的檔案 | 檔案會進到電腦的垃圾桶。 |
| AI 蓋掉了 Project 裡的檔案 | 舊版本保留 30 天。請 AI 把檔案改回來。 |
| 檔案超過 200 MB | 只留在你的電腦上。電腦上的軟體直接在那裡使用它。 |
| Project 裡有 Git 儲存庫 | 你和 AI 的提交，在你的電腦和雲端電腦上都一樣。 |
| 檔案在 Project 外面 | AI 只讀取，絕不修改。它把自己的版本存到 Project 裡。表格裡的中國內地手機號碼、身分證號碼和銀行卡號，AI 看到的是代碼。其他號碼，例如香港電話，會照原樣傳給 AI。 |

有幾千個檔案的 Project，第一次要等幾分鐘。改完最後一處後，等幾秒再結束 App。

如果你的「文件」放在 iCloud，按住 Control 鍵並點一下「文件」裡的 **OpenStep** 資料夾，選擇[「保留已下載項目」](https://support.apple.com/zh-tw/guide/mac-help/mchl1a02d711/mac)，檔案就會留在你的 Mac 上。

## 電腦休眠或關機時

這些照常進行：

- AI 在雲端電腦上自己做的工作。
- 網頁版，用任何瀏覽器都可以。

這些要等電腦醒來：

- 讀取你的檔案。
- 查看電腦上的網頁。
- 打開 App 和瀏覽器。
- 執行你的軟體。正在執行的軟體會暫停。

讓電腦休眠和結束 App 不一樣。如果結束 App，電腦上正在執行的軟體就會停止，不會再繼續。

下一步：[加入工具](/zh-tw/desktop/add-tools/)。
