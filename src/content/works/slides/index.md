---
title: slides.su8ru.dev
description: 登壇スライドのための Marp テーマと公開環境
date: "2026-06-03"
type: 趣味
links:
  - https://slides.su8ru.dev/
  - https://github.com/su8ru/slides
images:
  - src: ./slides.png
    alt: これまでの登壇スライド
  - src: ./slides-code.png
    alt: React のコード例
  - src: ./slides-chart.png
    alt: Vega-Lite でグラフもレンダリング
---

勉強会やカンファレンスで使ったスライドを slides.su8ru.dev で公開しています。
Marp のデフォルトテーマをベースに自分用のテーマを作り、シンタックスハイライトには Shiki を使っています。

以前はスライドの一覧も Marp で作っていて、登壇のたびに手でリンクを足していました。
このサイトに Talks を作ったのを機に、スライドの Markdown から一覧を自動生成するようにしました。

スライドのビルド時に frontmatter からタイトルや登壇日、イベント名を読み取り、スライドと表紙画像の URL と一緒に `talks.json` に書き出します。
この JSON をポートフォリオのビルド時に Astro の Content Loader で読み込んでいます。
たとえば frontmatter の `talk` に `work: hupass` を追加すると、Talks に加えて Hupass の作品ページにもそのスライドへのリンクが載ります。
