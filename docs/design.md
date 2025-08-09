- ## Web アプリ設計図（Todo フロントエンド）
-
- ### 1. アーキテクチャ概要
- - 技術: React 18, TypeScript, Vite, CSS Modules + CSS 変数
- - データ永続化: `localStorage`
- - 状態管理: `useReducer` + Context（`TodoContext`）
- - ルーティング: なし（単一ページ）
- - テスト: Vitest + React Testing Library
-
- ### 2. コンポーネント構成（ツリー）
- ```mermaid

  ```
- graph TD
- A[AppShell] --> B[Header]
- A --> C[Card - Main]
- C --> D[TodoInput]
- C --> E[TodoFilter]
- C --> F[TodoList]
- F --> F1[TodoItem * n]
- C --> G[StatsBar]
- ```

  ```
-
- - `AppShell`: レイアウト/テーマ適用
- - `Header`: アプリタイトル
- - `Card`: 共通コンテナ。入力/リストを包む
- - `TodoInput`: 新規追加
- - `TodoFilter`: フィルタ切替（All/Active/Completed）
- - `TodoList`: リスト表示/空状態
- - `TodoItem`: チェック/編集/削除
- - `StatsBar`: 残件数/一括削除
-
- ### 3. データモデル
- ```ts

  ```
- export type TodoId = string;
- export interface Todo {
- id: TodoId;
- title: string;
- completed: boolean;
- createdAt: number;
- updatedAt: number;
- }
- ```

  ```
-
- ### 4. アクション/Reducer 設計
- ```ts

  ```
- export type FilterType = 'all' | 'active' | 'completed';
-
- export type TodoAction =
- | { type: 'add'; title: string }
- | { type: 'toggle'; id: TodoId }
- | { type: 'edit'; id: TodoId; title: string }
- | { type: 'remove'; id: TodoId }
- | { type: 'clearCompleted' };
- ```

  ```
-
- - バリデーション: 追加/編集時に`trim()`、空と 100 文字超を拒否
- - タイムスタンプ: `createdAt`/`updatedAt`は Reducer 内で更新
-
- ### 5. 状態/データフロー
- ```mermaid

  ```
- flowchart LR
- UI[UI 操作] -->|dispatch| R[Reducer]
- R -->|state 更新| CTX[TodoContext]
- CTX --> VIEW[コンポーネント再レンダ]
- R -->|保存| LS[(localStorage)]
- LS -->|初期化/復元| INIT[初期状態ロード]
- ```

  ```
-
- - ストレージキー: `todo.app.v1`
- - 立ち上げ時: `localStorage`から復元（失敗時は空配列）
- - 保存タイミング: state 変更毎（軽量のため即時保存）
-
- ### 6. デザインシステム/トークン
- ```css

  ```
- :root {
- --color-bg: #0B1020;
- --color-surface: #121933;
- --color-primary: #6C8BFF;
- --color-primary-strong: #4C6BFF;
- --color-text: #E7ECFF;
- --color-text-muted: #AAB4E6;
- --color-border: #273159;
- --color-success: #36C88A;
- --color-danger: #FF6B6B;
- --radius-sm: 6px;
- --radius-md: 10px;
- --shadow-sm: 0 1px 2px rgba(0,0,0,.2);
- --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px; --space-6: 32px;
- --font-xs: 12px; --font-sm: 14px; --font-md: 16px; --font-lg: 20px; --font-xl: 24px;
- }
- ```

  ```
- - 直接の色/サイズ指定は禁止。必ずトークン参照
- - フォーカスリング: `outline: 2px solid var(--color-primary)`
-
- ### 7. UI コンポーネント指針（Props 例）
- - `Button`: `variant`(primary/ghost), `size`(sm/md), `disabled`, `onClick`
- - `IconButton`: `aria-label`, `onClick`
- - `TextField`: `value`, `onChange`, `placeholder`, `maxLength`, `error`
- - `Checkbox`: `checked`, `onChange`, `aria-label`
- - `Chip`: `selected`, `onClick`, `aria-pressed`
-
- ### 8. アクセシビリティ
- - ラベル/`aria-*`の適切な付与
- - キー操作: 追加(Enter)、編集(Enter/Esc)、トグル(Space)
- - フォーカス可視化（キーボード操作で常に見えるリング）
-
- ### 9. CSS 戦略
- - CSS Modules でスコープ化
- - レイアウト/余白はトークンのスケールにスナップ
- - コンポーネント最小限のスタイルと`Card`で統一感
-
- ### 10. ディレクトリ構成
- ```

  ```
- src/
- app/
-      App.tsx
-      providers/ThemeProvider.tsx
- components/
-      ui/{Button,IconButton,TextField,Checkbox,Card,Chip}.tsx
- features/
-      todo/
-        components/{TodoInput,TodoFilter,TodoList,TodoItem,StatsBar}.tsx
-        state/{todoReducer.ts,todoContext.ts}
-        types.ts
-        storage.ts
- styles/
-      tokens.css
- main.tsx
- index.css
- ```

  ```
-
- ### 11. ストレージ同期
- - `storage.ts` に `loadTodos()` / `saveTodos()` を定義
- - 例外時は握りつぶしてメモリのみで継続
-
- ### 12. テスト計画
- - Reducer: add/edit/remove/toggle/clearCompleted
- - フィルタ: all/active/completed の表示件数
- - バリデーション: trim/空/100 文字超
- - ストレージ: load/save（モック）
-
- ### 13. パフォーマンス
- - 1,000 件程度を想定。単純リストで OK
- - 将来必要なら仮想化（react-virtualized 等）
-
- ### 14. 将来拡張
- - `?filter=active` などのクエリ同期（URL と状態を双方向）
- - 並び替え、タグ、期限、検索
-
- ### 15. 受け入れ基準（再掲）
- - 主要操作（追加/完了/編集/削除/フィルタ/一括削除）が可能
- - リロード後も状態保持
- - アクセシブルで操作一貫
- - デザイントークンのみでスタイリング
-
