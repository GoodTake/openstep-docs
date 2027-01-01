---
title: 作業ページ
description: 左にチャット、右にサイト、ヘッダーに Publish と Console があります。
sidebar:
  order: 2
---

どの agent にも作業ページがあり、時間の多くはここで過ごします。左で AI と話し、右でサイトを見ます。agent を始めるとすぐに開き、あとからは **My agents**、または左レールの **RECENT AGENTS** から戻れます。

![The Cozy Coffee Table の作業ページ。左に AI の返信、右にサイトのリアルタイムのプレビュー。](/images/build/work-page-1.webp)

1. ヘッダー。左から順に、**My agents / The Cozy Coffee Table**（**My agents** をクリックすると一覧に戻ります）、App 切り替え、**Publish**、**Console** です。agent は複数の App を持てます。App 切り替えで、右側に表示する App と、Console の **Code** と **Environment** が対象にする App を選びます。このページでは、左レールがアイコンだけに縮みます。
2. 左側のチャット。あなたのメッセージと AI の返信が、1 ステップ 1 行で並び、各返信の下にステータス行があります。一番下が入力ボックスです。**+** はファイルを添付し、チップ（たとえば **Auto · Build**）はモデルとモードを選びます。AI が作業している間、送信の矢印は赤い停止ボタンに変わります。
3. 右側の App ビュー。**Preview** と **Data** のタブに、ヘッダーで選んだ App が表示されます。**Contract** はスマートコントラクトを持つ App にだけ表示されます。Preview のツールバーには、再読み込みボタン、ページ選択（**Home**、**Menu**、**Book a table**）、デバイス選択、**Edit mode** 用の鉛筆、サイトを別タブで開く **Open** があります。
4. Console。ヘッダーの **Console** をクリックすると App ビューの上に開き、✕ で閉じます。セクションは次のとおりです。

## Console にあるもの

- **Overview**：agent の製品、開ける人、あなたのロール、公開されているか、そして App の一覧です。その下に、名前、画像、言語と、移動、複製、譲渡、削除のボタンがあります。[agent を管理する](/ja/agent/manage-agents/) を参照してください。
- **Build**：承認済みの計画に沿った構築のタスク、計画、App です。そのような構築がある agent に表示されます。[構築を見守る](/ja/agent/watch-build/) を参照してください。
- **Code**：App のファイルを読み取り専用で表示します。[コードを見る](/ja/build/code/) を参照してください。
- **Files**：AI に参考として渡せる、PDF、PowerPoint、Word のファイル（任意）です。その下の **Memory** は、agent が記録した内容です。
- **Environment**：App が読み取る値で、開発用と本番用に分けて保持されます。[環境値](/ja/build/environment-values/) を参照してください。
- **Plugins & connections**：agent の製品に組み込まれた機能と、ほかのサービスのあなたのアカウントです。[コネクター](/ja/build/connectors/) を参照してください。
- **Scheduled tasks**：App が決まった時刻に実行するジョブです。[サイトでできること](/ja/build/what-your-site-can-do/) を参照してください。
- **Deployments**：公開中のもの、そのバージョン、そして **Unpublish** です。[公開する](/ja/build/go-live/) を参照してください。その下の **Domains** には、App の Web アドレスと自分のドメインがあります。[ドメイン](/ja/build/domains/) を参照してください。
- **Store page**：agent をほかの人に紹介する画像と文章です。
- **People**：共同作業者、agent を開ける人、そして参加した人たち（学習者やコースがある agent の場合）です。[公開と共有](/ja/agent/publish-and-share/) を参照してください。
- **Analytics**：訪問数、学習者、収入、費用です。オーナーだけに表示されます。

## 知っておくこと

- **Publish** は、AI が作業している間と、公開するものがまだない間はグレー表示になります。
- できることはロールによって変わります。オーナーは **Publish**、本番の **Environment** 値、**Domains** を含め、すべてできます。エディターはチャットと構築ができます。ビューアーは見るだけです。[他の人と作業する](/ja/agent/work-with-others/) を参照してください。

次へ：[Build と Brainstorm](/ja/build/modes/)。
