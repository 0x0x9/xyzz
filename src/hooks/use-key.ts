
'use client';

import React from 'react';

export function useKey(k: string, cb: () => void) {
  React.useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === k.toLowerCase()) {
        e.preventDefault();
        cb();
      }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [k, cb]);
}
