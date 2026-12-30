/** Endereço público do site (sem barra no fim), definido no build pelo vite.config a partir de SITE_URL. */
declare const __SITE_URL__: string;
/** Códigos das contas de medição (vite.config, variáveis GA4_ID, GOOGLE_ADS_ID, GOOGLE_ADS_CONTATO e META_PIXEL_ID). */
declare const __TRACKING__: { ga: string; ads: string; adsLabel: string; pixel: string };
