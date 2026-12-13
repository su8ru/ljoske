---
title: su8ru.dev (2022)
description: Next.js と Chakra UI でつくったポートフォリオ
date: "2022-04-01"
type: 趣味
links:
  - https://github.com/su8ru/su8ru.dev
images:
  - src: ./su8ru-dev-old-hero.png
    alt: ファーストビュー
  - src: ./su8ru-dev-old-articles.png
    alt: Zenn や Qiita への投稿記事一覧
---

個人用ドメイン名を su8ru.dev に変更し、2022 年に制作したポートフォリオサイトです。Next.js と Chakra UI を使用しています。

Zenn や Qiita に投稿した技術記事を RSS を用いて取得し、ポートフォリオに組み込みました（[参考記事](https://zenn.dev/catnose99/articles/cb72a73368a547756862)）。

その後、Qiita の RSS に件数制限が付いたため、Qiita API から取得したデータを RSS に変換して読み込むようにしました。
