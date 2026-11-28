import { DROP_PATH, DROP_RATIO, DROP_VIEWBOX, LOGO_DROP, LOGO_VIEWBOX, LOGO_WORD } from './kairosLogoPaths';

/**
 * Marca Kairos: "kairos" em minúsculas com uma gota dourada no lugar do pingo do "i".
 * A gota é o instante decisivo (kairós: o momento certo de agir).
 */

/** Só a gota (card "Sobre", ícones). */
export function KairosDrop({
  height = 32,
  fill = 'var(--gold)',
  className = '',
}: {
  height?: number;
  fill?: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox={DROP_VIEWBOX}
      height={height}
      width={Math.round(DROP_RATIO * height)}
      aria-hidden="true"
    >
      <path d={DROP_PATH} fill={fill} />
    </svg>
  );
}

/** Logo completo (palavra + gota). A palavra herda a cor do texto, a gota é dourada. */
export function Wordmark({
  className = '',
  word = 'currentColor',
  drop = 'var(--gold)',
  title,
}: {
  className?: string;
  word?: string;
  drop?: string;
  title?: string;
}) {
  return (
    <svg
      className={className}
      viewBox={LOGO_VIEWBOX}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={LOGO_WORD} fill={word} />
      <path d={LOGO_DROP} fill={drop} />
    </svg>
  );
}

/** Logo do cabeçalho. */
export function Logo() {
  return (
    <span className="logo">
      <Wordmark />
    </span>
  );
}
