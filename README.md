# react-mini-zustand

[zustand](https://github.com/pmndrs/zustand) の核となる仕組みを最小限のコードで再実装した学習用プロジェクトです。

[zenn](https://zenn.dev/tomo_local/articles/react-mini-zustand)

## 概要

状態と購読者を持つストアと、React の `useSyncExternalStore` を使い、zustand スタイルのセレクタ付きの状態管理を実現しています。

### 提供する API

| API | 説明 |
|-----|------|
| `createStore(initializer)` | ストアを作る(`getState` / `setState` / `subscribe`) |
| `create(initializer)` | ストアを作り、それを読む Hook を返す。Hook にはセレクタを渡せる |

## 使い方

```tsx
import { create } from './mini-zustand/create';

type CounterStore = {
  count: number;
  increment: () => void;
};

// ストアを作成
const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}));

// コンポーネント内で使用
const Counter = () => {
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
};
```

セレクタで選んだ値だけを購読するので、ほかの値が変わってもこのコンポーネントは再レンダリングされません。

## セットアップ

```bash
npm install
npm run dev
```

## スクリプト

| コマンド | 説明 |
|----------|------|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | TypeScript チェック & プロダクションビルド |
| `npm run preview` | ビルド結果をプレビュー |

## 技術スタック

- React 19
- TypeScript
- Vite
