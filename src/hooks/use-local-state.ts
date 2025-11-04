
'use client';

import { useState, useEffect } from 'react';

export function useLocalState<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(initial);
  
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        setV(JSON.parse(raw));
      }
    } catch {}
  }, [key]);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  
  return [v, setV] as const;
}
