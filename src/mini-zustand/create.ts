import { useSyncExternalStore } from 'react';
import { createStore, StoreApi } from './store';

type SetState<T> = (
  partial: T | Partial<T> | ((state: T) => T | Partial<T>)
) => void;

type StateCreator<T> = (set: SetState<T>, get: () => T) => T;

export function create<T extends object>(
  initializer: StateCreator<T>
): { (): T; <U>(selector: (state: T) => U): U } & StoreApi<T> {
  const api = createStore(initializer);

  // セレクタなし: ストア全体を返す
  function useStore(): T;
  // セレクタあり: 選択したスライスを返す
  function useStore<U>(selector: (state: T) => U): U;
  function useStore<U>(selector?: (state: T) => U): T | U {
    return useSyncExternalStore(
      api.subscribe,
      selector ? () => selector(api.getState()) : (api.getState as () => T | U)
    );
  }

  // StoreのAPIをhookに直接生やして useStore.getState() などで使えるようにする
  return Object.assign(useStore, api);
}
