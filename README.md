# Linked Pasts Japan

https://linkedpastsjapan.org のソースです。`main` にpushすると、GitHub PagesがJekyllで自動的にビルドして公開します。

## 更新方法

| 内容 | 編集する場所 |
|---|---|
| お知らせ | `_data/news.yml` の一番上に追加 |
| イベント | `_data/events.yml` の一番上に追加 |
| メンバー | `_data/members.yml` |
| ブログ記事 | `_drafts/example-post.md` を `_posts/YYYY-MM-DD-英数字の名前.md` としてコピーして編集 |
| About本文 | `_includes/background.html`, `_includes/mission.html` |
| メニュー | `_data/nav.yml` |

ブログ記事は日英両方で書けます（書き方はひな形を参照）。片方の言語だけの場合は、`title_en`、`description_en` と `<div>` の行を削除してください。

`_drafts/` に置いた下書きは、ひな形の `example-post.md` を除いて `.gitignore` の対象です。GitHubには送られないため、バックアップは各自で行ってください。

## フォルダ構成

- `_layouts/`, `_includes/` : 共通レイアウトと部品
- `_data/` : お知らせ、イベント、メンバー、メニューのデータ
- `about/`, `news/`, `events/`, `blog/` : 各ページ
- `assets/` : CSS、JavaScript、画像
- `_source/` : 元画像（公開サイトには含まれません）
- `CNAME` : 独自ドメインの設定（削除しないでください）
