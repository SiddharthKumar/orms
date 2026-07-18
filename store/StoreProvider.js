'use client';

/**
 * StoreProvider — wraps the application with a Redux Provider.
 * Uses a ref to create the store once per component lifecycle
 * (required for Next.js App Router SSR compatibility).
 */

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore } from './index';

export default function StoreProvider({ children }) {
  const storeRef = useRef(null);

  if (storeRef.current === null) {
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
