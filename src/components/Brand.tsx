import { useId } from 'react';
import {
  MARK_ARM,
  MARK_DROP,
  MARK_FRAME,
  MARK_GLASS,
  MARK_H,
  MARK_SAND_BOTTOM,
  MARK_SAND_TOP,
  MARK_W,
} from './kairosMarkPaths';

/**
 * Símbolo da Kairos: um K desenhado como ampulheta. Barras, haste e braço formam
 * a moldura; a areia caindo marca o tempo (kairós: o momento certo de agir).
 */
export function KairosMark({
  height = 32,
  frame = 'var(--mark-frame)',
  sand = 'var(--mark-sand)',
  className = '',
  title,
}: {
  height?: number;
  frame?: string;
  sand?: string;
  className?: string;
  title?: string;
}) {
  const clip = useId();
  return (
    <svg
      className={className}
      viewBox={`0 0 ${MARK_W} ${MARK_H}`}
      height={height}
      width={Math.round((MARK_W / MARK_H) * height)}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <clipPath id={clip}>
        <path d={MARK_GLASS} />
      </clipPath>
      <g fill={frame}>
        {MARK_FRAME.map((r) => (
          <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.width} height={r.height} rx={r.rx} />
        ))}
        <path d={MARK_ARM} />
      </g>
      <g fill={sand} clipPath={`url(#${clip})`}>
        <path d={MARK_SAND_TOP} />
        <rect x="103" y="236" width="8" height="52" rx="4" />
        <path d={MARK_SAND_BOTTOM} />
      </g>
      <g fill={sand}>
        <path d={MARK_DROP} />
        <circle cx="107" cy="340" r="4.5" />
      </g>
    </svg>
  );
}

/** Logo horizontal (símbolo + KAIROS), do arquivo oficial da marca. */
export function Logo() {
  return (
    <span className="logo">
      <img src="/brand/kairos-logo-para-fundo-escuro.svg" alt="Kairos" width={77} height={26} />
    </span>
  );
}
