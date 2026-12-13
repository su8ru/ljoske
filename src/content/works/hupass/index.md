---
title: Hupass
description: 成績分布も調べられる北大生向け時間割アプリ
date: "2026-10-01"
type: 趣味
role: フロントエンド・バックエンド・インフラ
images:
  - src: ./hupass.png
    alt: 時間割、授業検索、成績分布への入口をまとめたトップページ
  - src: ./hupass-courses.png
    alt: 曜日や時限で授業を絞り込み、検索結果から時間割に追加できる
  - src: ./hupass-inazo.png
    alt: 過去の成績分布を授業名や教員名から検索できる iNAZO
---

北海道大学のシラバスから授業を探して、自分の時間割を組めるアプリです。授業の詳細から [iNAZO](https://hupass.app/inazo) を開くと、その授業の過去の成績分布や GPA を確認できます。

2023年8月、Hupass に障害が起きました。後期も Hupass で時間割を組みたくて、開発・運用を担っていた4年生2人に連絡を取り、チームに加わりました。翌月には復旧し、後期の開講に間に合いました。

2026年10月1日、後期の初日に Hupass をリニューアルし、成績分布検索サービスの iNAZO を統合しました。フロントエンドを React と TanStack Start で作り直し、API を Django から Hono に移行しました。

Cloudflare Workers での運用環境の構築と、旧版からのデータ移行も担当しました。学生が時間割に登録していた授業は延べ約15万件。以前と同じ Google アカウントでログインすれば、作った時間割をそのまま使えます。

[Hupass を開く](https://hupass.app/)
