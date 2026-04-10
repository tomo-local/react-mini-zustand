type SetState<T> = (
  partial: T | Partial<T> | ((state: T) => T | Partial<T>)
) => void;
type GetState<T> = () => T;
type Listener = () => void;

export type StoreApi<T> = {
  getState: GetState<T>;
  setState: SetState<T>;
  subscribe: (listener: Listener) => () => void;
};

type StateCreator<T> = (set: SetState<T>, get: GetState<T>) => T;

export function createStore<T extends object>(
  initializer: StateCreator<T>
): StoreApi<T> {
  let state: T;
  const listeners = new Set<Listener>();

  const setState: SetState<T> = (partial) => {
    // 関数形式（prev => next）にも対応
    const nextPartial =
      typeof partial === 'function'
        ? (partial as (state: T) => T | Partial<T>)(state)
        : partial;

    // オブジェクトなら既存の状態にマージ、プリミティブなら置き換え
    const nextState =
      typeof nextPartial === 'object' && nextPartial !== null
        ? Object.assign({}, state, nextPartial)
        : (nextPartial as T);

    if (Object.is(state, nextState)) return; // 変化なければ通知しない
    state = nextState;
    listeners.forEach((l) => l());
  };

  const getState: GetState<T> = () => state;

  const subscribe = (listener: Listener): (() => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  // initializerを実行して初期状態を生成
  state = initializer(setState, getState);

  return { getState, setState, subscribe };
}
