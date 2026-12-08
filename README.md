# Minecraft Creator 日本語ガイド

Minecraft Bedrock Edition のアドオン開発を日本語で学ぶための、GitHub Pages対応の静的サイトです。

## GitHub Pagesで公開する手順

1. GitHubにログインし、右上の **New repository** を選択します。
2. Repository name を `minecraft-creator-jp` にします。
3. Public を選び、Create repository を押します。
4. このZIPを展開し、中にある `index.html`、`assets`、`README.md` をリポジトリ直下へアップロードします。
5. リポジトリの **Settings → Pages** を開きます。
6. Build and deployment の Source を **Deploy from a branch** にします。
7. Branch を **main**、フォルダーを **/(root)** にして Save を押します。
8. 数分後、Pages画面に表示されるURLで公開サイトを確認できます。

## 内容の追加・編集

- トップページ：`index.html`
- デザイン：`assets/style.css`
- 検索動作：`assets/app.js`

記事を増やすときは、`index.html` の `.doc` と同じ構造で記事を追加してください。カテゴリーカードの `href` と記事の `id` を対応させると移動できます。

## 翻訳・出典について

この配布物は、Microsoft公式ドキュメント全体を複製・自動翻訳したものではありません。掲載しているのは独自に整理した学習用の要約とサンプルです。最新の仕様・API・利用条件は必ず公式ドキュメントで確認してください。

公式サイト：
https://learn.microsoft.com/en-us/minecraft/creator/?view=minecraft-bedrock-stable

このサイトは非公式のファンメイド資料であり、MicrosoftまたはMojang Studiosとは提携・承認関係にありません。
