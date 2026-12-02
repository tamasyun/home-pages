# Home Pages 日本語対応版

このフォークは [Home Pages](https://github.com/jepicaju862-lab/home-pages) に日本語・英語の表示を追加するものです。

Obsidian本体の表示言語に合わせて、自動的に日本語・英語・中国語を選択します。言語変更後はObsidianを再起動してください。ノート本文、外部サービスから受信したデータ、利用者が入力した名称、連携に使う識別子や既存のファイルパスは原則として翻訳・変更しません。

## 導入

Obsidian 1.8.7以降が必要です。

1. 既存のVaultと .obsidian/plugins/home-pages/data.json をバックアップしてください。
2. 公式のHome Pagesを無効化します（既存の設定ファイルは削除しないでください）。
3. [Releases](https://github.com/tamasyun/home-pages/releases) から main.js、manifest.json、styles.css を取得し、Vault内の .obsidian/plugins/home-pages/ に配置します。data.json は上書きしません。
4. Obsidianを再起動し、Home Pagesを有効化します。
5. 更新はこのフォークから取得してください。公式版と同一のプラグインIDを使うため、公式版の更新で上書きしないようにしてください。

BRATを利用する場合は、このフォークのリポジトリを追加し、公開済みリリースを選択してください。公式版と同時には利用できません。既存の設定が保持されることを確認してから切り替えてください。

## 開発

Node.js 20以上で以下を実行します。

```sh
npm ci
npm run build
npm run lint
node scripts/test-i18n.mjs
npm test
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run test:sorting
```

外部ストレスVaultを使う既存のテストは HOME_PAGES_TEST_VAULT を指定して実行できます。指定がなければ、そのVaultが必要な項目のみスキップします。

公開にはビルド・テストの成功が必要です。Mac・iPhone上での動作は別途確認してください。

本家のGPL-3.0ライセンスを維持します。
