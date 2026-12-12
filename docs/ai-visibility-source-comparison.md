# 保存済み回答の出典比較

同じ日・エンジン・モデルで保存した回答について、出典に現れた件数と、説明の根拠として使われた件数を分けて集計します。同じ回答で同じホストが複数回出た場合は1件です。未計測項目は「×」に含めません。モデルをまたいだ順位や施策の因果効果を示すものではありません。

ローカルで実行し、集計元・任意の出典分類表・出力ファイルはリポジトリ外に保管してください。新しいAI検索や外部通信は行いません。

```sh
node scripts/ai-visibility/competitors.mjs /path/to/private/observations /path/to/private/registry.json > /path/to/private/report.md
node --test scripts/ai-visibility/competitors.test.mjs
```

第1引数は `YYYY-MM-DD.jsonl` を格納したディレクトリ、第2引数は任意のJSON配列です。省略時は各出典を「未分類」と表示します。`questions.json` にある既存の設問のみを扱い、測定条件の異なる回答は合算しません。

分類用データの架空例：`[{"host":"example.org","role":"刊行物"}]`。実在の相手先、個別の評価・方針、測定結果は掲載しません。
