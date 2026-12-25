'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string }) => void };
  }
}

/**
 * Counts client-side navigation. count.js counts the page a visitor lands on by
 * itself; after that no new document loads, so each route change is sent here.
 */
export default function PageViews() {
  const pathname = usePathname();
  const last = useRef(pathname);

  useEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    window.goatcounter?.count?.({ path: location.host + location.pathname });
  }, [pathname]);

  return null;
}
