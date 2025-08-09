+  ## Todo アプリ要件定義（フロントエンドのみ / React + TypeScript）
+
+  ### 目的・概要
+  - 軽量なフロントエンド単体のTodoアプリをReact + TypeScriptで構築
+  - 同一デザインポリシー（統一コンポーネント/トークン）でUIを共通化
+  - データはブラウザ永続化（`localStorage`）のみ。サーバー連携なし
+
+  ### 対象ユーザー・ユースケース
+  - 仕事/学習の簡易タスク管理を行いたいユーザー
+  - PC/スマホから素早く追加・完了・編集・削除・フィルタしたい
+
+  ### スコープ（MVP）
+  - **TodoのCRUD**
+    - 追加（Enterで追加、空白トリム、重複は許容、最大100文字）
+    - 完了/未完切替
+    - タイトルのインライン編集（Enter確定、Escキャンセル）
+    - 削除（行単位）
+  - **フィルタ**: All / Active / Completed
+  - **一括操作**: Completedの一括削除（Clear completed）
+  - **カウンタ**: Active件数表示（例: “3 items left”）
+  - **永続化**: `localStorage` に自動保存・復元
+  - **UI/UX**:
+    - モバイル/タブレット/デスクトップ対応（レスポンシブ）
+    - キーボード操作最適化（Enter/Esc/Tab/Space）
+    - アクセシビリティ（適切なラベル、フォーカスリング）
+
+  ### 非機能要件
+  - パフォーマンス: 1,000件程度でストレスなく操作可能
+  - アクセシビリティ: 主要操作はキーボード完結、コントラスト比WCAG AA相当
+  - ブラウザ: 最新のChrome/Edge/Safari/Firefox
+  - セキュリティ: 外部通信無し、危険なHTMLを挿入しない
+  - 国際化: 日本語UI固定（拡張可能）
+
+  ### データモデル（型）
+  ```ts
+  export type TodoId = string;
+
+  export interface Todo {
+    id: TodoId;
+    title: string;
+    completed: boolean;
+    createdAt: number; // epoch ms
+    updatedAt: number; // epoch ms
+  }
+  ```
+
+  ### 状態管理
+  - `useReducer`でTodo配列を集中管理
+  - `TodoContext`でアプリ全体に提供
+  - `useEffect`で`localStorage`と双方向同期
+  - IDは`crypto.randomUUID()`（未対応環境はフォールバック）
+
+  ### 画面/情報設計
+  - 単一ページ構成
+    - ヘッダー（アプリ名）
+    - 入力欄（プレースホルダー、Enterで追加）
+    - フィルタタブ（All/Active/Completed）
+    - Todoリスト（チェックボックス、タイトル、削除、インライン編集）
+    - ステータスバー（Active件数、Clear completedボタン）
+    - 空状態（Empty State）表示
+
+  ### コンポーネント構成（粒度）
+  - レイアウト
+    - `AppShell`（共通余白/幅、背景、テーマ適用）
+    - `Header`（タイトル）
+  - Todo領域
+    - `TodoInput`（新規追加フィールド）
+    - `TodoFilter`（All/Active/Completedの切替チップ）
+    - `TodoList`（リスト表示、空状態管理）
+    - `TodoItem`（チェック、タイトル、削除、編集モード）
+    - `StatsBar`（残件数、Clear completed）
+  - デザイン/共通UI
+    - `Button` / `IconButton`
+    - `TextField`
+    - `Checkbox`
+    - `Card`（リスト/入力の囲み）
+    - `Chip`（フィルタ用）
+    - `ThemeProvider`（デザイントークン適用）
+
+  ### デザインシステム（統一ポリシー）
+  - カラーパレット（CSS変数）
+    - `--color-bg`: #0B1020（背景）
+    - `--color-surface`: #121933（面）
+    - `--color-primary`: #6C8BFF
+    - `--color-primary-strong`: #4C6BFF
+    - `--color-text`: #E7ECFF
+    - `--color-text-muted`: #AAB4E6
+    - `--color-border`: #273159
+    - `--color-success`: #36C88A
+    - `--color-danger`: #FF6B6B
+    - フォーカスリング: `outline: 2px solid var(--color-primary)`
+  - タイポグラフィ
+    - フォント: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans JP"
+    - サイズ: xs(12), sm(14), md(16), lg(20), xl(24)
+    - 行間: 1.4〜1.6
+  - スペーシング（px）
+    - 4 / 8 / 12 / 16 / 24 / 32
+  - 角丸/影
+    - `--radius-sm: 6px`, `--radius-md: 10px`
+    - `--shadow-sm: 0 1px 2px rgba(0,0,0,.2)`
+  - コントロールサイズ
+    - Button: 高さ36px（md）, 44px（タッチ）
+    - TextField: 高さ40px、内側左右12px
+    - Checkbox: 18px
+  - 使用ルール
+    - 生のカラー/サイズを直書きせずCSS変数/トークン経由で参照
+    - 余白はスケールにスナップ（例: 8/12/16）
+
+  ### バリデーション/エラー
+  - 空/空白のみは追加不可（エラー表示）
+  - 最大100文字（超過は警告、追加/更新不可）
+  - 編集時は「現在の値を保持」「Escでキャンセル」
+
+  ### アクセシビリティ/操作性
+  - ラベル/`aria-*`適用（チェックボックス、入力、削除ボタン）
+  - キー操作
+    - 追加: Enter
+    - 編集開始: クリック/Enter（フォーカス中）
+    - 編集確定: Enter、キャンセル: Esc
+    - 完了切替: Space（チェックボックス）
+  - フォーカス可視化（キーボードフォーカスリング義務）
+
+  ### エンプティ/境界ケース
+  - 空リスト時: アイコン+短文ガイダンス
+  - すべて完了時: Clear completedの目立たせ
+  - `localStorage`読み取り失敗時はメモリのみで動作
+
+  ### ルーティング
+  - 単一ルート（URLパラメータは持たない）
+    - 将来拡張: `?filter=active`に対応可能な設計（任意）
+
+  ### テスト（最低限）
+  - Reducerユニットテスト（追加/編集/削除/切替/クリア）
+  - フィルタ動作テスト
+  - 文字列トリム・バリデーションテスト
+  - `localStorage`同期の入出力テスト（モック）
+
+  ### 受け入れ基準（DoD）
+  - 主要ブラウザの最新で正常動作
+  - タスクの追加/完了/編集/削除/フィルタ/一括削除が操作可
+  - ページリロード後も状態保持（`localStorage`）
+  - マウスとキーボードのみで全機能にアクセス可能
+  - UIは定義トークンのみを使用（直書きの色/サイズなし）
+  - 1000件程度でスクロール/操作がスムーズ
+
+  ### 将来拡張（v2以降、今回は非MVP）
+  - 並び替え（ドラッグ&ドロップ）
+  - 期限/タグ/検索
+  - ダーク/ライト切替（今はダーク寄り固定テーマ）
+  - エクスポート/インポート
+  - Undo/Redo
+
+  ### 次の実装方針（準備）
+  - Vite + React + TypeScriptで雛形作成
+  - CSSはCSS Modules + CSS変数でデザイントークン適用
+  - ディレクトリ
+    - `src/components/...`
+    - `src/features/todo/...`
+    - `src/styles/tokens.css`
+    - `src/app/App.tsx`, `src/app/providers/...`
+

