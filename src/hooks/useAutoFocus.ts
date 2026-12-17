import { useEffect, useRef } from 'react';

export function useAutoFocus<T extends HTMLElement>(selector: string) {
  const ref = useRef<T>(null);
  useEffect(() => ref.current?.querySelector<HTMLElement>(selector)?.focus(), [selector]);
  return ref;
}
