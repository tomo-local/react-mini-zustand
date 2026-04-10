import { create } from './mini-zustand/create';

type CounterStore = {
  count: number;
  text: string;
  increment: () => void;
  decrement: () => void;
  setText: (text: string) => void;
};

export const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  text: 'Hello',
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  setText: (text) => set({ text }),
}));
