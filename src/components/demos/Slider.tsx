import type { CSSProperties } from 'react';

/** Controle deslizante grande, com área de toque confortável no celular. */
export function Slider({
  label,
  text,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  /** O valor em palavras, para leitores de tela. */
  text: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <input
      type="range"
      className="slider"
      min={min}
      max={max}
      step={step}
      value={value}
      style={{ '--at': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
      aria-label={label}
      aria-valuetext={text}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
