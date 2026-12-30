import { useEffect, useState } from 'react';
import { getChoice, setChoice, trackersOf, trackingOn, type Choice } from '../lib/tracking';
import { Button } from './ui';

const OPEN = 'kairos:medicao';

/**
 * Aviso de medição: aparece uma vez, com as duas respostas do mesmo tamanho. No celular fica curto, para não
 * cobrir o botão do WhatsApp na primeira tela.
 */
export function Consent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!trackingOn) return;
    // Só no navegador: o HTML pronto do build não sabe o que a pessoa já respondeu.
    if (!getChoice()) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  if (!open) return null;
  const answer = (c: Choice) => {
    setOpen(false);
    setChoice(c);
  };
  return (
    <section className="consent" aria-label="Cookies de medição">
      <p>
        Podemos usar cookies {trackersOf} para saber qual anúncio trouxe você?{' '}
        <span className="consent-more">O site funciona igual se você recusar. </span>
        <a href="/privacidade/#cookies">Saiba mais</a>
      </p>
      <div className="consent-actions">
        <Button variant="outline" onClick={() => answer('nao')}>
          Recusar
        </Button>
        <Button variant="outline" onClick={() => answer('sim')}>
          Aceitar
        </Button>
      </div>
    </section>
  );
}

/** No rodapé: reabre o aviso para mudar a resposta. */
export function ConsentLink() {
  if (!trackingOn) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))}>
      Cookies
    </button>
  );
}
