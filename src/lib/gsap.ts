import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registro único dos plugins, antes de qualquer animação.
gsap.registerPlugin(useGSAP, ScrollTrigger);

// No celular, a barra de endereço some e volta ao rolar e muda a altura da tela. Sem isto, cada
// mudança recalcula todas as animações de rolagem no meio do gesto (engasgo no iPhone).
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, useGSAP };
