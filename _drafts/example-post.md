---
title: 記事のタイトル
title_en: Post title
description: 一覧ページに表示される短い紹介文です。
description_en: A short summary shown in the blog list.
author: 著者名
---
<div class="ja" lang="ja" markdown="1">

ここに日本語の本文をMarkdownで書きます。一覧ページには、上の `description` が表示されます。

## 見出し

[リンク](https://linkedpastsjapan.org)や箇条書きも使えます。

## コード

文中では `skos:Concept` のように書きます。複数行のコードは、言語名を付けて囲むと色分けされます。

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix ex: <http://example.org/> .

# コメント
ex:kyoto a skos:Concept ;
    skos:prefLabel "京都"@ja , "Kyoto"@en .
```

```sparql
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

SELECT ?concept ?label
WHERE {
  ?concept a skos:Concept ;
           skos:prefLabel ?label .
  FILTER(LANG(?label) = "ja")
}
LIMIT 10
```

```python
def greet(name):
    # コメント
    return f"Hello, {name}! {1 + 2}"
```

</div>

<div class="en" lang="en" markdown="1">

Write the English text here in Markdown. The blog list shows the `description_en` above.

## Heading

You can also use [links](https://linkedpastsjapan.org) and lists.

## Code

Write inline code like `skos:Concept`. Fenced code blocks with a language name are syntax highlighted.

```turtle
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix ex: <http://example.org/> .

# Comment
ex:kyoto a skos:Concept ;
    skos:prefLabel "京都"@ja , "Kyoto"@en .
```

```sparql
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

SELECT ?concept ?label
WHERE {
  ?concept a skos:Concept ;
           skos:prefLabel ?label .
  FILTER(LANG(?label) = "en")
}
LIMIT 10
```

```python
def greet(name):
    # Comment
    return f"Hello, {name}! {1 + 2}"
```

</div>
