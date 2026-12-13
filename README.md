# ljoske

[su8ru.dev](https://su8ru.dev) の作品展示と活動記録。Astro で静的な HTML を生成する。作品とブログの原稿・画像はこのリポジトリで管理し、登壇資料は [slides](https://github.com/su8ru/slides) から取り込む。

## 手元で見る

Node.js のバージョンは [`.tool-versions`](.tool-versions)、pnpm は [`package.json`](package.json) の `packageManager` に合わせる。

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

[トップ](http://localhost:4321/)から各画面に移動できる。[ブログ一覧](http://localhost:4321/blog)には開発中だけ下書きも並ぶ。原稿を保存したら、開いているページで確認する。

| 直したい内容                       | 編集するファイル                                                              |
| ---------------------------------- | ----------------------------------------------------------------------------- |
| トップの自己紹介・外部リンク・装飾 | [Intro.astro](src/pages/_internal/Intro.astro)                                |
| 共通アイコンとファビコン           | [icon.png](src/images/icon.png) と [favicon.ico](public/favicon.ico)          |
| 共通・ブログの OGP 画像            | [ogp.ts](src/lib/ogp.ts)                                                      |
| アイコンの作者表記                 | [SiteLayout.astro](src/layouts/SiteLayout.astro)                              |
| 展示する作品と順番                 | [SelectedWorks.astro](src/pages/_internal/SelectedWorks.astro) の `selection` |
| 展示の列幅と上下のずらし方         | [SelectedWorks.css.ts](src/pages/_internal/SelectedWorks.css.ts)              |
| 作品名・説明・種別・担当・画像     | [src/content/works](src/content/works) の各ディレクトリ                       |
| 活動や外部記事                     | [activities.yaml](src/content/activities.yaml)                                |
| Talks と Timeline の登壇資料       | [slides](https://github.com/su8ru/slides) の各原稿の `title` と `talk`        |
| トップの Timeline に載せる項目     | 活動やブログの原稿に `featured: true` を指定                                  |
| ブログの原稿                       | [src/content/posts](src/content/posts) の各ディレクトリ                       |
| 基準色、文字組み・余白             | [palette.ts](src/styles/palette.ts)、[theme.css.ts](src/styles/theme.css.ts)  |
| Markdown 本文の組版                | [prose.css.ts](src/styles/prose.css.ts)                                       |

## ブログを書く

`src/content/posts/<id>/index.md` を作る。ディレクトリ名が `/blog/<id>` の末尾になるので、小文字の英数字とハイフンを使う。画像は記事と同じディレクトリに置き、相対パスで参照する。

```markdown
---
title: 時間割の小さなマスに何を入れるか
summary: 科目名と教室名の見せ方を考えた記録。
work: hupass
---

![時間割の画面](./timetable.png)
```

- 下書きでは `publishedOn` を省く。開発中の一覧と詳細にだけ表示する。下書き用の画像は `public/` に置かない。そこにあるファイルはすべて配信用にコピーされる。
- 公開時は冒頭の `---` で囲んだ範囲に `publishedOn: "2026-12-13"` のように日付を書く。日本時間で未来の日付を指定するとエラーになる。予約公開はしない。
- 公開した記事はブログ・Timeline・[RSS](http://localhost:4321/rss.xml) に反映される。トップにも載せるには `featured: true` を指定する。
- `work` は任意。作品のディレクトリ名を指定すると、記事と作品を相互にたどれる。

**公開リポジトリに push した原稿や画像は、下書きでも GitHub から読める。** 非公開にしたい間は手元にだけ置く。

## 作品と活動を追加する

作品は [Hupass](src/content/works/hupass/index.md) を例に、`src/content/works/<id>/` に `index.md` と画像を置く。`images` の先頭が一覧と詳細のメイン画像、2枚目以降がギャラリーになる。各画像の `alt` は拡大画面にも表示する。

`type` に作品の種別、`role` に自分が担当した範囲を書く。トップ・作品一覧・作品詳細に同じ内容が表示される。`role` を省くと種別だけが表示される。

作品一覧は日付の新しい順で、トップの掲載順は独立している。作品の追加や更新だけでは Timeline は変わらない。記録したい活動や外部記事を [activities.yaml](src/content/activities.yaml) に1件ずつ書く。ビルド時に Zenn や Qiita への問い合わせは発生しない。

```yaml
timetable-article:
  title: 時間割アプリの設計について書いた
  description: 時間割の小さなマスに、どの情報を残すかをまとめた。
  date: '2026-12-13'
  work: hupass
  url: https://example.com/article

pixiv-internship:
  title: PIXIV SUMMER BOOTCAMP 2024
  description: pixiv（イラスト・マンガ・小説）フロントエンドコース
  date: '2024-09'
  featured: true

hokkaido-university:
  title: 北海道大学 工学部
  date: '2023-04'
  endDate: '2027-03'
  featured: true
```

最上位のキーは重複しない ID にする。`date` には日付（`YYYY-MM-DD`）か年月（`YYYY-MM`）を書く。年月だけの記録は、同じ月の日付がある項目の後に並ぶ。`url` と `work` は省略できる。自サイトのブログ記事や登壇資料はここに転記しない。

`description` は任意。トップ、Timeline 一覧、作品詳細の「関連する活動」で、タイトルの下に説明文が表示される。複数行にしたいときは `description: |` と書き、次の行から説明文を一段下げて書く。本文はプレーンテキストで、改行はそのまま表示される。

`date` を `'2023-04'` とした場合、`endDate` の指定によって表示が変わる。

| `endDate` の指定     | 意味                                 | 表示例            |
| -------------------- | ------------------------------------ | ----------------- |
| 行を省略             | 単発の記録                           | 2023.04           |
| `endDate: null`      | 終了未定の経歴                       | 2023.04 – Now     |
| `endDate: '2027-03'` | 終了日または終了月が決まっている経歴 | 2023.04 – 2027.03 |

進行中の経歴は先頭の「Now」にまとめる。終了未定なら `null` を引用符なしで書く。開始前は「未定」と表示し、開始日から「Now」に切り替わる。

終了時期が決まったら `null` を開始日と同じ形式の日付に置き換える。未来の終了日は淡く表示し、終了日または終了月を過ぎたら開始年の欄に移る。判定はビルド時の日本時間に基づく。上の例では2027年4月以降に再ビルドすると、2023年の欄に移る。

Timeline 一覧には活動、公開記事、登壇資料が並ぶ。同日なら記事、登壇、活動の順に表示する。トップには活動と公開記事のうち `featured: true` を指定した項目だけが同じ順に並ぶ。件数に上限はない。トップから外すときは `featured` の行を削除する。

## 登壇資料を掲載する

[Talks](http://localhost:4321/talks) と [Timeline](http://localhost:4321/timeline) は [slides の原稿](https://github.com/su8ru/slides#readme) に書いた発表情報を使う。`talk.listed: false` を指定すると一覧から外せる。`talk.work` に [作品](src/content/works) のディレクトリ名を指定すると、作品詳細にも発表が並ぶ。

1. `slides` で `pnpm run cf:deploy` を実行し、資料・表紙・[talks.json](https://slides.su8ru.dev/talks.json) をまとめて公開する。
2. ljoske の次のビルドで一覧が更新される。すぐに反映する場合は [CI の Run workflow](https://github.com/su8ru/ljoske/actions/workflows/ci.yml) で `main` を選ぶ。

[一覧の取得](src/lib/talks.ts)は開発サーバー起動時とビルド時に行う。開発中に一覧を更新したらサーバーを再起動する。CI では取得失敗やデータの不備があれば公開前に停止する。

## 画面を調整する

[palette.ts](src/styles/palette.ts) では、`palette` に OKLCH の色相を指定し、各色の明度と彩度を `primary` または `accent` に渡す。`primary` はアイコンの縁・文字・リンク・罫線・背景・文字選択時の背景・Timeline の「Now」に、`accent` は見出し末尾の丸やナビのマーカーなどに使う。

共通部品は `src/components/`、ページ専用の部品やスタイルは各ページの `_internal/` に置く。親がリストの幅と間隔、子が画像とキャプションを管理する。Markdown の本文には `Prose` を使う。

ページや部品の `.css.ts` では `@/styles/design` から `type`、`sprinkles`、`style` を読み込む。色と余白は `sprinkles`、文字組みは `type` で選び、配置を `style` で指定する。

```ts
import { sprinkles, style, type } from '@/styles/design';

export const caption = style([
  type.small,
  sprinkles({ color: 'muted', gap: { base: 'sm', wide: 'base' } }),
  { display: 'flex', alignItems: 'baseline' },
]);
```

## OGP 画像を確認する

トップと各一覧には[共通画像](http://localhost:4321/og/site.png)、作品詳細には `images` の先頭の画像を使う。ブログ記事には `title` を入れた画像を自動生成する。開発中は `/og/blog/<id>.png` で確認できる（[記事の例](http://localhost:4321/og/blog/isekaijoucho.png)）。

共通画像と記事画像はビルド時に 1200 × 630 の PNG として生成する。長いタイトルは文字を小さくして収め、最小サイズでも5行を超える部分は省略する。下書きの画像は本番ビルドに含めない。

## 公開前に確認する

```sh
pnpm run check
pnpm run test
pnpm run build
pnpm run typecheck --noSync
pnpm run preview --port 4322
```

ビルド直後の型検査には `--noSync` を付けて、登壇資料の再取得を省く。型検査だけ実行するときは `pnpm run typecheck` を使う。

Vite+ で整形・Lint と単体テスト、Astro で型検査と静的生成を行う。`pnpm run format` でコードを整形できる。記事や作品の Markdown は自動整形の対象外。

[本番用プレビュー](http://localhost:4322/)は `dist/` の内容を表示する。下書きの URL が 404 になり、一覧や RSS にも出ないことを確認する。Workers と同じルーティングで確認するには、ビルド後に `pnpm exec wrangler dev` を実行する。

## Cloudflare Workers にデプロイする

[GitHub Actions](.github/workflows/ci.yml) は検査・ビルド・Wrangler のドライランに通った `dist/` を Workers Static Assets で配信する。

- **本番** — `main` への push で [ljoske.su8ru.workers.dev](https://ljoske.su8ru.workers.dev) に公開する。[CI の Run workflow](https://github.com/su8ru/ljoske/actions/workflows/ci.yml) から `main` を選んで再デプロイできる。
- **PR プレビュー** — 同じリポジトリ内の PR を開くと、PR ごとに公開 URL が発行される。たとえば PR #123 は `https://pr-123-ljoske.su8ru.workers.dev` で確認できる。追加の push で同じ URL を更新し、マージまたはクローズすると削除する。フォークや Dependabot からの PR はドライランまで行う。

### 初回設定

GitHub の [Settings → Environments](https://github.com/su8ru/ljoske/settings/environments) で、本番用の `production` と PR 用の `development` に次の2つを登録する。Cloudflare 側では対象アカウントの `workers.dev` サブドメインを `su8ru` に設定しておく。

| 種別                 | 名前                    | 値                                                                                                                            |
| -------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Environment variable | `CLOUDFLARE_ACCOUNT_ID` | デプロイ先の Cloudflare アカウント ID                                                                                         |
| Environment secret   | `CLOUDFLARE_API_TOKEN`  | 対象アカウントの [Workers Scripts 編集権限](https://developers.cloudflare.com/workers/previews/examples/) を持つ API トークン |

トークンは `gh secret set` の入力欄に貼り付ける。コマンドの引数やリポジトリのファイルには書かない。

```sh
gh secret set CLOUDFLARE_API_TOKEN --env production
gh secret set CLOUDFLARE_API_TOKEN --env development
```

### 独自ドメインに切り替える

1. Cloudflare で Worker `ljoske` に [カスタムドメイン](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) を接続する。[wrangler.jsonc](wrangler.jsonc) では現在 `workers.dev` のみを有効にしている。
2. GitHub の [Repository variables](https://github.com/su8ru/ljoske/settings/variables/actions) に `SITE_URL` を `https://su8ru.dev` として登録し、`main` で CI を再実行する。ビルドは `production` 環境の外で行うため、リポジトリに設定する。

[Astro の設定](astro.config.ts) は `SITE_URL` を canonical・OGP・RSS の絶対 URL に使う。未設定時は `https://ljoske.su8ru.workers.dev` になる。PR では常にその PR のプレビュー URL を使う。手元では `SITE_URL=https://su8ru.dev pnpm run build` で切り替え後の出力を確認できる。
