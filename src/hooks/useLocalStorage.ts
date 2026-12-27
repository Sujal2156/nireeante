"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { readStorage, writeStorage } from "@/lib/storage";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = () => callback();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function emptySubscribe() {
  return () => {};
}

export function useLocalStorage<T>(key: string, initial: T) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(`niraante:${key}`);
      } catch {
        return null;
      }
    },
    () => null,
  );

  const value = useMemo(() => {
    if (raw === null) return initial;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return initial;
    }
  }, [raw, initial]);

  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const current = readStorage<T>(key, initial);
      const resolved =
        typeof next === "function" ? (next as (p: T) => T)(current) : next;
      writeStorage(key, resolved);
      listeners.forEach((cb) => cb());
    },
    [key, initial],
  );

  return [value, set, hydrated] as const;
}
