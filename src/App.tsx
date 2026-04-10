import { useCounterStore } from './store';

const Counter = () => {
  // countだけを購読 → textが変わっても再レンダリングされない
  const count = useCounterStore((state) => state.count);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);

  console.log('[Counter] render');

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
      <button onClick={decrement}>-1</button>
    </div>
  );
};

const TextInput = () => {
  // textだけを購読 → countが変わっても再レンダリングされない
  const text = useCounterStore((state) => state.text);
  const setText = useCounterStore((state) => state.setText);

  console.log('[TextInput] render');

  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
};

export default function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>mini-zustand</h1>
      <Counter />
      <TextInput />
      <p style={{ color: 'gray', fontSize: '0.875rem', marginTop: '1rem' }}>
        コンソールでセレクタによる再レンダリング最適化を確認できます
      </p>
    </div>
  );
}
