import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';

/**
 * Runs client-side persist rehydration once, then reports ready.
 * Required when `skipHydration: true` (fixes Expo static web / SSR white screens).
 */
export function usePersistHydration(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const done = () => {
      if (!cancelled) setReady(true);
    };

    void Promise.resolve(useStore.persist.rehydrate()).then(done).catch(done);

    const unsub = useStore.persist.onFinishHydration(done);
    return () => {
      cancelled = true;
      unsub();
    };
  }, []);

  return ready;
}
