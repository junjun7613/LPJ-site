---
title: 記事のタイトル
author: 著者名
---
ここに本文をMarkdownで書きます。最初の段落が一覧ページに抜粋として表示されます。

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
