'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Nomad IPTV mark: a dark "N" with a travel dot on a mint rounded square.
 * Same drawing as public/brand/nomad-mark.svg (scripts/generate-assets.mjs).
 */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nm-logo__mark">
      <rect width="64" height="64" rx="16" fill="#5fe0b4" />
      <path d="M19 46V19l26 26V18" fill="none" stroke="#3b0f22" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="50" r="3.5" fill="#3b0f22" />
    </svg>
  );
}

/** Nomad IPTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nm-logo" aria-label="Nomad IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="nm-logo__text">
        <span className="nm-logo__name">Nomad</span>
        <span className="nm-logo__sub">&nbsp;IPTV</span>
      </span>
    </Link>
  );
}
