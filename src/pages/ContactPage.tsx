import { Contact } from '../components/Contact';
import { Faq } from '../components/Faq';
import { usePageMeta } from '../hooks/usePageMeta';
import { contactMeta } from '../lib/seo';

export function ContactPage() {
  usePageMeta(contactMeta);
  return (
    <>
      <Contact />
      <Faq />
      <div className="page-end" />
    </>
  );
}
