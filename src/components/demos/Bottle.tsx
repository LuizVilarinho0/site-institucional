import { useId } from 'react';

/** Garrafa térmica desenhada em código: o produto de exemplo da página de marketplaces. */
export function Bottle({ className = '' }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 120 320" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`}>
          <stop offset="0" stopColor="#1f4a47" />
          <stop offset=".22" stopColor="#4f8f88" />
          <stop offset=".45" stopColor="#2f6863" />
          <stop offset="1" stopColor="#133331" />
        </linearGradient>
        <linearGradient id={`${id}b`}>
          <stop offset="0" stopColor="#8b8d90" />
          <stop offset=".25" stopColor="#f5f6f7" />
          <stop offset=".55" stopColor="#b4b7ba" />
          <stop offset="1" stopColor="#6b6e72" />
        </linearGradient>
      </defs>
      <rect x="36" y="4" width="48" height="46" rx="9" fill={`url(#${id}b)`} />
      <path d="M40 17h40M40 27h40M40 37h40" stroke="#000" strokeOpacity=".14" strokeWidth="2" />
      <path d="M38 50h44v14c0 14 24 18 24 42v190c0 11-8 18-18 18H32c-10 0-18-7-18-18V106c0-24 24-28 24-42Z" fill={`url(#${id}a)`} />
      <path d="M38 50h44v9H38z" fill={`url(#${id}b)`} />
      <path d="M14 286h92v10c0 11-8 18-18 18H32c-10 0-18-7-18-18Z" fill={`url(#${id}b)`} />
      <path d="M30 108c0-12 8-18 14-24" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 124v130" stroke="#fff" strokeOpacity=".28" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
