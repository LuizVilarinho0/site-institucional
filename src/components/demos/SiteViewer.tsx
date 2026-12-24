import { useEffect, useState } from 'react';
import { asset } from '../../data/content';
import { Tabs } from './Tabs';

const TELAS = [
  { id: 'computador', label: 'No computador' },
  { id: 'celular', label: 'No celular' },
] as const;
type Tela = (typeof TELAS)[number]['id'];

/** O site do cliente em uma janela que rola por dentro. */
export function SiteViewer() {
  const [tela, setTela] = useState<Tela>('computador');

  // No telefone, começa pela versão que o visitante consegue ler.
  useEffect(() => {
    if (window.matchMedia('(max-width: 700px)').matches) setTela('celular');
  }, []);

  return (
    <div className="viewer">
      <Tabs label="Tela" options={TELAS} value={tela} onChange={setTela} />
      <div className={`win viewer-win viewer-win--${tela}`}>
        <p className="viewer-bar" aria-hidden="true">
          gruponobrebrasil.com
        </p>
        <div key={tela} className="viewer-scroll" tabIndex={0} role="group" aria-label="Site da indústria. Role para ver a página.">
          {tela === 'computador' ? (
            <img src={asset('/img/cases/nobre-computador.webp')} width={1280} height={4082} alt="Página inicial do site da Nobre Brasil no computador: apresentação, números, clientes, soluções e marcas" />
          ) : (
            <img src={asset('/img/cases/nobre-celular.webp')} width={390} height={4771} alt="Página inicial do site da Nobre Brasil no celular" />
          )}
        </div>
      </div>
    </div>
  );
}
