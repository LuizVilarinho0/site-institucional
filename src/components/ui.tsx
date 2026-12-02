import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

type Variant = 'solid' | 'outline' | 'ghost' | 'dark' | 'light' | 'glass';

/**
 * Texto que rola para cima no hover. A segunda cópia vem do CSS (::after com data-text), fora do
 * HTML: buscadores, IAs e leitores de tela leem o rótulo uma vez só.
 */
function Roll({ children }: { children: ReactNode }) {
  if (typeof children === 'string') {
    return (
      <span className="roll" data-text={children}>
        <span className="roll-a">{children}</span>
      </span>
    );
  }
  return (
    <span className="roll">
      <span className="roll-a">{children}</span>
      <span className="roll-b" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}

type LinkBtnProps = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; icon?: ReactNode; size?: 'md' | 'lg' };

export function LinkButton({ variant = 'solid', icon, size = 'md', className = '', children, ...rest }: LinkBtnProps) {
  const external = rest.href?.startsWith('http');
  return (
    <a
      className={`btn btn--${variant} btn--${size} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      <Roll>{children}</Roll>
    </a>
  );
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; icon?: ReactNode; size?: 'md' | 'lg' };

export function Button({ variant = 'solid', icon, size = 'md', className = '', children, ...rest }: BtnProps) {
  return (
    <button className={`btn btn--${variant} btn--${size} ${className}`} {...rest}>
      {icon}
      <Roll>{children}</Roll>
    </button>
  );
}

/**
 * Divide o texto em letras para a animação de entrada. As letras são o próprio texto (sem cópia
 * escondida), então o HTML diz a palavra uma vez só.
 */
export function SplitText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={`split ${className}`}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="ch-mask">
          <span className="ch" style={{ '--i': i + delay } as CSSProperties}>
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Título em dois tons: primeira linha forte, segunda suave. */
export function TwoTone({
  lines,
  as: Tag = 'h2',
  id,
  className = '',
}: {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
}) {
  return (
    <Tag id={id} className={`two-tone ${className}`}>
      {lines.map((l, i) => (
        <span key={l} className={i === 0 ? 'tt-strong' : 'tt-soft'}>
          {l}
          {i < lines.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}

/** Linha de rótulos em mono: esquerda · centro · direita. */
export function MonoBar({ left, center, right }: { left: string; center?: string; right?: string }) {
  return (
    <div className="mono-bar">
      <span>{left}</span>
      {center && <span className="mono-bar-center">{center}</span>}
      {right && <span className="mono-bar-right">{right}</span>}
    </div>
  );
}

/** Bloco escuro com cantos arredondados. Ao entrar na tela, abre das laterais até a largura total. */
export function Sheet({
  id,
  labelledBy,
  className = '',
  children,
}: {
  id: string;
  labelledBy: string;
  /** Mantido por compatibilidade; o entalhe com seta foi removido. */
  next?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`sheet ${className}`} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
