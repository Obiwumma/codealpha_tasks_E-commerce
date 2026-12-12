import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * True only after hydration. Persisted stores (cart, wishlist, auth) read
 * localStorage on the client, so render them only once mounted to avoid
 * server/client markup mismatches.
 */
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
