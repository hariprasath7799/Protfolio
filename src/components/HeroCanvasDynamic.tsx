'use client';

import dynamic from 'next/dynamic';

const HeroCanvas = dynamic(() => import('./HeroCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-44 w-44 animate-pulse rounded-full border border-[#0D9488]/40 bg-[#0D9488]/10" />
    </div>
  ),
});

export default function HeroCanvasDynamic() {
  return <HeroCanvas />;
}
