---
title: \u30f0世界情緒
publishedOn: "2026-12-14"
---

この記事は [ヰ組エンジニア Advent Calendar 2026](https://adventar.org/calendars/12922) DAY-14 の記事です。

こんにちは、すばるです。

突然ですが、ヰ組のみなさんは「ヰ」ってどうやって入力しているんでしょうか。

私は普段、

```js
String.fromCodePoint(0x30f0) // "ヰ"
```

嘘です。

ちなみに 1 つずれると偽物のヰ世界情緒が出てきます。気をつけましょう。

```js
String.fromCodePoint(0x30f1) + "世界情緒" // "ヱ世界情緒"
```

<blockquote class="twitter-tweet"><p lang="ja" dir="ltr">ヱ世界情緒「毎日蕎麦を食べます」</p>&mdash; mimifuwacc (@mimifuwacc) <a href="https://x.com/mimifuwacc/status/2105117741263081962?ref_src=twsrc%5Etfw">September 30, 2026</a></blockquote>
<script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

disclaimer: この記事は Node.js v26.15.0 を前提にしています。

## ゴミダスを分解する

今年のアドカレでは[ターミナル](https://mimifuwa.cc/posts/adventar2026/igumi-day-1/)や[メニューバー](https://note.com/k_kimusan/n/n5ecfc2a7b200)でゴミダスを飼うのが流行っているようなので、
私は **NFD**（Normalization Form D）で分解してみようと思います。

```js
const nfdasu = "ゴミダス".normalize("NFD")
console.log([...nfdasu].join(", "))
// コ, ゙, ミ, タ, ゙, ス
```

Unicode では「ゴ」を「ゴ」1 文字で表すことも、「コ」の後ろに濁点 `U+3099` を置いて表すこともできます。
見た目は同じでも、JavaScript でそのまま比較すると一致しません。

```js
"ゴ" === "コ\u3099" // false
```

こういうときに使えるのが [Unicode 正規化](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/normalize) です。
さっき使った NFD の D は Decomposition（分解）の D です。
逆に **NFC**（Normalization Form C）の C は Composition（合成）の C で、「コ」と濁点を「ゴ」に戻せます。

```js
nfdasu.normalize("NFC") === "ゴミダス" // true
```

せっかくなので、戻す前に濁点をひとつお借りします。

```js
const dakuten = nfdasu[1]
const komidasu = nfdasu.replace(dakuten, "").normalize("NFC")
komidasu // "コミダス"
```

借りた濁点を「ヰ」の後ろにくっつけて……

```js
const joucho = `ヰ${dakuten}世界情緒`.normalize("NFC")
joucho // "ヸ世界情緒"
```

どなた…？

## Anima Ⅳ

さて、[Anima Ⅳ](https://isekaijoucho.kamitsubaki.jp/contents/1132052) のオフィシャル２次抽選先行はこの記事が公開される 12/14 の 23:59 まで！ ※ この記事にはプロモーションを含みません。

公式サイトの「Anima Ⅳ」はローマ数字の「Ⅳ」1 文字。
アルファベットの I と V を並べると「Anima IV」。

どっちで検索しても出てきてほしいんですが、先ほどの NFC で正規化しても一致しません。

```js
const title = "Anima Ⅳ"
const query = "Anima IV"

title.normalize("NFC") === query.normalize("NFC") // false
```

ここで NFC に K をひとつ足して、**NFKC**（Normalization Form KC）にしてみます。

```js
title.normalize("NFKC") === query.normalize("NFKC") // true
```

K は Compatibility（互換性）のことです。
Composition と頭文字がかぶるので [K にしたらしい](https://www.unicode.org/reports/tr15/#Norm_Forms)（え？）

NFKC は「Ⅳ」と「IV」のように、Unicode で「互換等価」とされている表記も揃えてくれます。
例えば丸で囲まれた文字から丸を取ることもできます。

```js
"①".normalize("NFKC") // "1"
"㋼世界情緒".normalize("NFKC") // "ヰ世界情緒"
```

㋼ ← どこかで見たことあるような……たしか[大阪](https://www.ekimaru.com/)のほうだったような……

## 偽物のヰ世界情緒

で、さっきのヸ世界情緒にも `NFKC` を試してみます。

```js
"ヸ世界情緒".normalize("NFKC") // "ヸ世界情緒"
```

まあ勝手に濁点を取られても困りますからね。
でも検索するときくらいは、濁点の有無を大目に見てくれてもいい気がします。

そんなときは [`Intl.Collator`](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator) で、言語や用途に合わせて文字列を比較できます。

どの違いを区別するかは [`sensitivity`](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Intl/Collator/Collator#sensitivity) で指定します。
今回のように `"base"` を指定すると、ベース文字の一致のみを尊重して、大文字と小文字の違いやアクセントの有無を無視するので、「A」も「a」も「á」も同じ扱いです。

これで「ヰ世界情緒」と比較してみます。
`compare` が 0 を返したら、めでたくヰ世界情緒です。

```js
const collator = new Intl.Collator("ja", {
  usage: "search",
  sensitivity: "base",
})

const isJoucho = name => collator.compare(name, "ヰ世界情緒") === 0

isJoucho("ゐ世界情緒") // true
isJoucho("ヸ世界情緒") // true
isJoucho("ヱ世界情緒") // false
```

ひらがなでもカタカナでも、濁点がついていてもヰ世界情緒。
よかった、偽物のヰ世界情緒はちゃんと弾けるらしい。

では最後に、お借りした濁点をコミダスに返しておきます。

```js
const isGomidasu = name => collator.compare(name, "ゴミダス") === 0

isGomidasu(komidasu + dakuten); // true
```

:yoshi:

```js
isGomidasu(komidasu) // true
```

…あれ？

ちなみに JavaScriptCore (macOS 27.0.1) だと

```js
isGomidasu(komidasu + dakuten); // false
isGomidasu(komidasu) // false
```

となるので安心。

## おまけ㌤

```js
isGomidasu("ｺﾞﾐﾀﾞｽ") // true
isGomidasu("ｺﾞﾐ㌤") // false
isGomidasu("ｺﾞﾐ㌤".normalize("NFKC").replace("ー", "")) // true
```
