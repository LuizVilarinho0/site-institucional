import { useEffect, useRef, type ReactNode } from 'react';
import { lenis } from '../hooks/useSmoothScroll';
import { CloseIcon } from './Icons';

/**
 * Mini janela de prévia (serviços e trabalhos). Abre quando `open` é verdadeiro,
 * fecha com Esc, clique fora ou no X, e pausa a rolagem suave da página enquanto aberta.
 */
export function PreviewDialog({
  open,
  onClose,
  labelledBy,
  cover,
  coverClassName = '',
  aside,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  cover: ReactNode;
  coverClassName?: string;
  /** Conteúdo curto que fica embaixo da imagem, na coluna fixa (stack, botões). */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lenis?.stop();
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  // "Saiba mais" troca de página com a janela aberta: devolve a rolagem ao sair.
  useEffect(() => () => lenis?.start(), []);

  return (
    <dialog
      ref={ref}
      className="case-modal"
      aria-labelledby={labelledBy}
      data-lenis-prevent
      onClose={() => {
        lenis?.start();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
    >
      {open && (
        <article className="cm">
          <button type="button" className="cm-close" onClick={() => ref.current?.close()} aria-label="Fechar">
            <CloseIcon />
          </button>
          <div className="cm-side">
            <div className={`cm-cover ${coverClassName}`}>{cover}</div>
            {aside && <div className="cm-aside">{aside}</div>}
          </div>
          <div className="cm-body">{children}</div>
        </article>
      )}
    </dialog>
  );
}
