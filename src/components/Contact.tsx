import { useId, useState, type FormEvent } from 'react';
import { company, contactForm, messages, whatsappLink } from '../data/content';
import { trackContact, withOrigin } from '../lib/tracking';
import { MailIcon, WhatsAppIcon } from './Icons';
import { Button, LinkButton, TwoTone } from './ui';

/** Página Contato: o convite de um lado e o formulário do outro. */
export function Contact() {
  const id = useId();
  const [form, setForm] = useState({
    nome: '',
    empresa: '',
    servico: contactForm.services[0],
    faturamento: contactForm.revenue[1],
    mensagem: '',
  });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá! Sou ${form.nome.trim()}${form.empresa.trim() ? `, da ${form.empresa.trim()}` : ''}.`,
      `Interesse: ${form.servico}`,
      `Faturamento mensal: ${form.faturamento}`,
      form.mensagem.trim() && `\n${form.mensagem.trim()}`,
    ].filter(Boolean);
    window.open(withOrigin(whatsappLink(lines.join('\n'))), '_blank', 'noopener,noreferrer');
    trackContact('formulario');
  };

  return (
    <section id="contato" className="contact" aria-labelledby="contato-title">
      <div className="container contact-grid">
        <div className="contact-head">
          <TwoTone as="h1" id="contato-title" lines={['Vamos', 'conversar.']} className="display-lg" />
          <p>
            Conte como está sua operação ou o seu projeto. A primeira conversa é gratuita e respondemos em até 1 dia útil.
          </p>
          <div className="contact-actions">
            <LinkButton href={whatsappLink(messages.geral)} icon={<WhatsAppIcon size={18} />} size="lg">
              Chamar no WhatsApp
            </LinkButton>
            <LinkButton href={`mailto:${company.email}`} variant="outline" icon={<MailIcon size={18} />} size="lg">
              E-mail
            </LinkButton>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <h2 className="contact-form-label">Ou envie os detalhes</h2>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor={`${id}-nome`}>Nome</label>
              <input id={`${id}-nome`} required autoComplete="name" value={form.nome} onChange={set('nome')} />
            </div>
            <div className="form-field">
              <label htmlFor={`${id}-empresa`}>Empresa</label>
              <input id={`${id}-empresa`} autoComplete="organization" value={form.empresa} onChange={set('empresa')} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor={`${id}-servico`}>Serviço de interesse</label>
              <select id={`${id}-servico`} value={form.servico} onChange={set('servico')}>
                {contactForm.services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor={`${id}-fat`}>Faturamento mensal</label>
              <select id={`${id}-fat`} value={form.faturamento} onChange={set('faturamento')}>
                {contactForm.revenue.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-field">
            <label htmlFor={`${id}-msg`}>
              Contexto <span className="mono field-hint">opcional</span>
            </label>
            <textarea
              id={`${id}-msg`}
              rows={4}
              placeholder="Canais em que vende, principal desafio, prazo do projeto…"
              value={form.mensagem}
              onChange={set('mensagem')}
            />
          </div>
          <Button type="submit" size="lg" className="btn--block" icon={<WhatsAppIcon size={18} />}>
            Enviar pelo WhatsApp
          </Button>
          <p className="form-note">
            A mensagem abre pronta no WhatsApp. Nenhum dado é armazenado neste site. Veja a{' '}
            <a href="/privacidade/">Política de Privacidade</a>.
          </p>
        </form>
      </div>
    </section>
  );
}
