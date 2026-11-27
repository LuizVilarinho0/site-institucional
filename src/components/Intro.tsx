import { company, intro } from '../data/content';
import { MonoBar, Sheet, TwoTone } from './ui';

export function Intro() {
  return (
    <Sheet id="sobre-kairos" labelledBy="intro-title" next="#clientes" className="intro">
      <div className="container">
        <MonoBar left="Sobre" center={company.name} right={company.city} />

        <div className="intro-body reveal">
          <TwoTone id="intro-title" lines={intro.title} className="display-md" />
          <p className="intro-text">{intro.text}</p>
        </div>
      </div>

      <div className="since" data-progress="view" aria-hidden="true">
        <span className="since-text">{intro.since}</span>
      </div>
    </Sheet>
  );
}
