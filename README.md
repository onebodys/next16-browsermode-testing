# next16-browsermode-testing

Next.js 16 と Vitest Browser Mode の組み合わせを検証するためのリポジトリです。Playwright（Chromium限定）をプロバイダに採用し、ブラウザ上でのシナリオテストとコンポーネント単位のユニットテストを併存させる構成になっています。

## プロジェクト構成
- `app/` : Next.js App Router のページ群。`app/page.tsx` がエントリーポイントで、CSS モジュールはページと同階層に配置します。
- `tests/browser/` : Vitest のブラウザモードで実行する結合テスト。ページ遷移やリンク表示など、UI シナリオを Chromium 上で検証します。
- `vitest-example/` : `vitest-browser-react` を利用したユニットテスト例。`HelloWorld.test.tsx` は個別コンポーネントの描画ロジックを扱います。
- `vitest.config.ts` : ブラウザモードを有効化し、Chromium インスタンスを設定した Vitest 設定ファイル。

## セットアップ
ローカルに Node.js (v18 以上推奨) と Playwright が必要です。依存関係は以下でインストールします。

```bash
bun install
```

Chromium は `bunx playwright install chromium` などで事前に取得しておいてください。

## 主要コマンド
- `bun run dev` : 開発サーバーを起動し、http://localhost:3000 でプレビューします。
- `bun run build` : 本番ビルドを作成します。
- `bun run start` : ビルド成果物をローカルで実行します。
- `bun run lint` : Biome による静的解析とフォーマット確認を実行します。
- `bunx vitest --browser=chromium` : ブラウザモードの結合テストを Chromium で実行します。

## テスト戦略
1. **ユニットテスト（コンポーネントレベル）**
   `vitest-example/` 配下に追加し、`vitest-browser-react` を用いてレンダリング結果を検証します。コンポーネントのプロップや状態遷移を細かく確認する目的で利用してください。
2. **シナリオテスト（ページレベル）**
   `tests/browser/` に追加します。`@vitest/browser/context` が提供する `page` や `userEvent` を活用し、ページ全体の表示要素やインタラクションを検証します。

コードを修正した場合は必ず該当テストを実行し、緑色であることを確認してからプルリクエストを作成してください。t-wada の提唱する TDD の流れ（赤→緑→リファクタリング）を前提にした運用をおすすめします。

## 開発ポリシー補足
- コミット前に `bun run lint` とテストの完走をチェックし、CI 相当の品質を保ちます。
- `AGENTS.md` には出力言語やコメントの記述ルールが記載されています。コントリビューション前に必ず目を通してください。
