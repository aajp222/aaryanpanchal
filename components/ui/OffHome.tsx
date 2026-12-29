'use client';

import { usePathname } from 'next/navigation';

/** Everything except the homepage, which is a full screen of its own and carries its own menu. */
export default function OffHome({ children }: { children: React.ReactNode }) {
  return usePathname() === '/' ? null : children;
}
