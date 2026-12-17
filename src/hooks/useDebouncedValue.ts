import { useEffect, useState } from 'react';

export const DEFAULT_SEARCH_DEBOUNCE_MS = 400;

/**
 * Returns a debounced copy of `value` after `delayMs` of inactivity.
 * When `value` is a blank string, it resets immediately so clearing search
 * updates the UI without waiting for the debounce timer.
 */
export function useDebouncedValue<T>(
  value: T,
  delayMs: number = DEFAULT_SEARCH_DEBOUNCE_MS
): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    if (typeof value === 'string' && value.trim().length === 0) {
      setDebouncedValue(value);
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delayMs]);

  return debouncedValue;
}
