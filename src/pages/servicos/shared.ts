import { serviceUrl } from '../../components/Services';
import { cases, services } from '../../data/content';

/** Dados comuns de uma página de serviço: o serviço, os trabalhos ligados a ele e o próximo. */
export function serviceData(slug: string) {
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  const next = services[(index + 1) % services.length];
  return {
    service,
    cta: { label: service.cta, message: service.message },
    related: {
      title: 'Trabalhos deste serviço',
      items: service.related.map((r) => cases.find((c) => c.slug === r)).filter((c) => !!c),
    },
    next: { label: 'Próximo serviço', title: next.title, href: serviceUrl(next.slug) },
  };
}
