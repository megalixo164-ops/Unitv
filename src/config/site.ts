export const DEFAULT_FALLBACK_SITE_URL =
  'https://ais-pre-xnurna4w7hdm53725aca4s-527666146817.us-east1.run.app';

export function normalizeBaseUrl(rawUrl: string): string {
  return rawUrl.trim().replace(/\/+$/, '');
}

export function getSiteUrl(): string {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env
      ? (import.meta.env.VITE_SITE_URL as string | undefined)
      : undefined;

  if (envUrl && envUrl.trim().startsWith('http')) {
    return normalizeBaseUrl(envUrl);
  }

  if (typeof window !== 'undefined' && window.location?.origin?.startsWith('http')) {
    return normalizeBaseUrl(window.location.origin);
  }

  return DEFAULT_FALLBACK_SITE_URL;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  const base = getSiteUrl();
  return normalizedPath === '/' ? `${base}/` : `${base}${normalizedPath}`;
}

export const SITE_CONFIG = {
  brandName: 'Leandro TV',
  locale: 'pt_BR',
  language: 'pt-BR',
  defaultTitle: 'Leandro TV | TVs Usadas e Seminovas Revisadas com Garantia',
  defaultDescription:
    'Compre Smart TVs usadas e seminovas de 32" a 55" revisadas em bancada na Leandro TV. Imagem testada sem defeitos, garantia de 90 dias e atendimento rápido no WhatsApp.',
  defaultOgImage: '/assets/aistudio/og-cover.jpg',
  defaultOgImageAlt: 'Leandro TV — Smart TV seminova 4K revisada e testada em sala moderna',
  logoPath: '/favicon-192x192.png',
  phoneDisplay: '(47) 99273-3349',
  phoneE164: '+55-47-99273-3349',
  whatsappUrl: 'https://wa.me/5547992733349',
} as const;
