import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const ROOT_DIR = path.resolve(__dirname, '..');

const DEFAULT_FALLBACK_SITE_URL =
  'https://ais-pre-xnurna4w7hdm53725aca4s-527666146817.us-east1.run.app';

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const BRAND = {
  name: 'Leandro TV',
  locale: 'pt_BR',
  language: 'pt-BR',
  homeTitle: 'Leandro TV | TVs Usadas e Seminovas Revisadas com Garantia',
  homeDescription:
    'Compre Smart TVs usadas e seminovas de 32" a 55" revisadas em bancada na Leandro TV. Imagem testada sem defeitos, garantia de 90 dias e atendimento rápido no WhatsApp.',
  blogTitle: 'Blog Leandro TV | Guias Para Comprar TV Usada e Seminova',
  blogDescription:
    'Dicas práticas para testar TV usada antes de comprar, comparar painéis LED, 4K e QLED e escolher a polegada certa com garantia de 90 dias.',
  defaultOgImage: '/assets/aistudio/og-cover.jpg',
  defaultOgImageAlt:
    'Leandro TV — Smart TV seminova 4K revisada e testada em sala moderna',
  logoPath: '/favicon-192x192.png',
  phoneE164: '+55-47-99273-3349',
  whatsappUrl: 'https://wa.me/5547992733349',
};

const HOME_PRODUCTS = [
  {
    name: 'Smart TV Samsung QLED 55" 4K UHD',
    brand: 'Samsung',
    description: 'Smart TV Samsung QLED 55" 4K UHD seminova revisada com 90 dias de garantia.',
    price: '2190.00',
  },
  {
    name: 'Smart TV LG 50" 4K UHD HDR10',
    brand: 'LG',
    description: 'Smart TV LG 50" 4K UHD seminova revisada em bancada com 90 dias de garantia.',
    price: '1690.00',
  },
  {
    name: 'Smart TV TCL 50" 4K Google TV HDR',
    brand: 'TCL',
    description: 'Smart TV TCL 50" 4K Google TV seminova revisada com 90 dias de garantia.',
    price: '1580.00',
  },
  {
    name: 'Smart TV TCL 43" Full HD Borda Fina',
    brand: 'TCL',
    description: 'Smart TV TCL 43" Full HD usada revisada com controle remoto e garantia de 90 dias.',
    price: '1120.00',
  },
  {
    name: 'Smart TV Philips 32" LED HD Compacta',
    brand: 'Philips',
    description: 'Smart TV Philips 32" LED compacta revisada para quarto ou escritório com garantia.',
    price: '790.00',
  },
  {
    name: 'Smart TV Samsung 55" Crystal UHD 4K',
    brand: 'Samsung',
    description: 'Smart TV Samsung 55" Crystal UHD 4K seminova testada em bancada com 90 dias de garantia.',
    price: '1890.00',
  },
];

const HOME_FAQ = [
  {
    question: 'As TVs usadas têm garantia mesmo sendo seminovas?',
    answer:
      'Sim! Todas as TVs vendidas na Leandro TV passam por revisão completa de bancada antes de irem para o estoque e acompanham garantia escrita de 90 dias cobrindo placa principal, fonte, tela e sistema.',
  },
  {
    question: 'Posso testar a TV ligada antes de concluir a compra?',
    answer:
      'Com certeza. Se você retirar presencialmente, deixamos a TV ligada pronta para testar imagem em fundo claro/escuro, som, Wi-Fi e entradas HDMI. Para envios ou entregas na região, gravamos vídeo contínuo no WhatsApp mostrando o aparelho exato e o número de série em funcionamento.',
  },
  {
    question: 'Quais itens acompanham a TV?',
    answer:
      'Todas as unidades saem completas para uso: cabo de força, controle remoto funcional (original ou compatível dedicado, sempre informado no anúncio), base/pés de apoio e nosso termo de garantia de 90 dias.',
  },
  {
    question: 'As TVs possuem riscos na tela, manchas ou marcas de uso graves?',
    answer:
      'Não trabalhamos com telas trincadas, com listras ou manchas de umidade. Quando alguma moldura traseira tem pequeno detalhe estético normal de uso, informamos com fotos em close e transparência total antes da reserva.',
  },
  {
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos pagamento via Pix à vista, dinheiro na retirada e cartão de crédito (com opção de parcelamento conforme simulação combinada diretamente no WhatsApp).',
  },
  {
    question: 'Vocês fazem entrega ou apenas retirada?',
    answer:
      'Trabalhamos com retirada agendada e também realizamos entrega na região de Joinville e cidades próximas (consulte taxa e disponibilidade para o seu bairro pelo WhatsApp).',
  },
  {
    question: 'Como sei se a TV escolhida serve no meu suporte de parede?',
    answer:
      'Cada anúncio informa a polegada e compatibilidade VESA. Basta nos chamar no WhatsApp com a medida do seu painel ou modelo do seu suporte de parede que confirmamos a furação na hora.',
  },
];

function normalizeBaseUrl(raw) {
  return String(raw || '')
    .trim()
    .replace(/\/+$/, '');
}

export function resolveSiteUrl(overrideUrl) {
  const candidates = [
    overrideUrl,
    process.env.SITE_URL,
    process.env.VITE_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
    process.env.APP_URL,
    DEFAULT_FALLBACK_SITE_URL,
  ];

  for (const candidate of candidates) {
    const clean = normalizeBaseUrl(candidate);
    if (clean && /^https?:\/\//i.test(clean) && !clean.includes('MY_APP_URL')) {
      return clean;
    }
  }

  return DEFAULT_FALLBACK_SITE_URL;
}

function toAbsoluteUrl(baseUrl, routePath) {
  if (/^https?:\/\//i.test(routePath)) return routePath;
  const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (cleanPath === '/') return `${baseUrl}/`;
  return `${baseUrl}${cleanPath.replace(/\/+$/, '')}`;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function isValidIsoDate(value) {
  if (typeof value !== 'string' || !ISO_DATE_RE.test(value.trim())) {
    return false;
  }
  const parsed = Date.parse(`${value.trim()}T00:00:00Z`);
  return !Number.isNaN(parsed);
}

function sanitizeSlug(slug) {
  return String(slug || '')
    .trim()
    .replace(/^\/+|\/+$/g, '');
}

export function loadSeoSources() {
  const routesPath = path.join(ROOT_DIR, 'src/data/seoRoutes.json');
  const postsPath = path.join(ROOT_DIR, 'src/data/blogPosts.json');

  const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
  const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));

  return { routes, posts };
}

export function getIndexablePosts(posts) {
  return posts.filter((post) => {
    const slug = sanitizeSlug(post.slug);
    return (
      Boolean(slug) &&
      !slug.includes('/') &&
      post.status === 'published' &&
      post.noindex !== true &&
      !post.redirectTo
    );
  });
}

export function getLatestPostDate(posts) {
  const dates = posts
    .map((post) => {
      if (isValidIsoDate(post.updatedAt)) return post.updatedAt.trim();
      if (isValidIsoDate(post.publishedAt)) return post.publishedAt.trim();
      return null;
    })
    .filter(Boolean)
    .sort();

  return dates.length > 0 ? dates[dates.length - 1] : null;
}

export function buildSitemapEntries(baseUrl) {
  const { routes, posts } = loadSeoSources();
  const indexablePosts = getIndexablePosts(posts);
  const latestPostDate = getLatestPostDate(indexablePosts);

  const seenLocs = new Set();
  const entries = [];

  for (const route of routes) {
    if (
      route.status !== 'published' ||
      route.noindex === true ||
      Boolean(route.redirectTo)
    ) {
      continue;
    }

    const loc = toAbsoluteUrl(baseUrl, route.path);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);

    let lastmod = null;
    if (route.lastmod === 'auto') {
      lastmod = latestPostDate;
    } else if (isValidIsoDate(route.lastmod)) {
      lastmod = route.lastmod.trim();
    }

    entries.push({
      loc,
      lastmod,
      changefreq: route.changefreq || null,
      priority: route.priority || null,
    });
  }

  for (const post of indexablePosts) {
    const slug = sanitizeSlug(post.slug);
    const loc = toAbsoluteUrl(baseUrl, `/blog/${slug}`);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);

    let lastmod = null;
    if (isValidIsoDate(post.updatedAt)) {
      lastmod = post.updatedAt.trim();
    } else if (isValidIsoDate(post.publishedAt)) {
      lastmod = post.publishedAt.trim();
    }

    entries.push({
      loc,
      lastmod,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  return entries;
}

export function buildSitemapXml(baseUrl) {
  const entries = buildSitemapEntries(baseUrl);
  const urlBlocks = entries.map((entry) => {
    const lines = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }
    if (entry.changefreq) {
      lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    }
    if (entry.priority) {
      lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
    }
    lines.push(`  </url>`);
    return lines.join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlBlocks,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(baseUrl) {
  return [
    '# robots.txt — Leandro TV',
    '# Gerado automaticamente a partir da configuração SEO do projeto.',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

function renderJsonLdScripts(schemas) {
  return schemas
    .map(
      (schema, idx) =>
        `    <script type="application/ld+json" data-seo-jsonld="static-${idx}">${JSON.stringify(schema)}</script>`
    )
    .join('\n');
}

export function buildHomeJsonLdScripts(baseUrl) {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Store',
      '@id': `${baseUrl}/#store`,
      name: BRAND.name,
      url: `${baseUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(baseUrl, BRAND.logoPath),
      },
      image: toAbsoluteUrl(baseUrl, BRAND.defaultOgImage),
      telephone: BRAND.phoneE164,
      priceRange: 'R$ 790 - R$ 2.190',
      areaServed: 'BR',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales and support',
          telephone: BRAND.phoneE164,
          availableLanguage: ['Portuguese'],
          areaServed: 'BR',
          url: BRAND.whatsappUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      name: BRAND.name,
      url: `${baseUrl}/`,
      inLanguage: BRAND.language,
      publisher: { '@id': `${baseUrl}/#store` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${baseUrl}/#webpage`,
      url: `${baseUrl}/`,
      name: BRAND.homeTitle,
      description: BRAND.homeDescription,
      inLanguage: BRAND.language,
      isPartOf: { '@id': `${baseUrl}/#website` },
      about: { '@id': `${baseUrl}/#catalog` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      '@id': `${baseUrl}/#catalog`,
      name: 'TVs Usadas e Seminovas Revisadas — Leandro TV',
      itemListElement: HOME_PRODUCTS.map((tv) => ({
        '@type': 'Product',
        name: tv.name,
        brand: {
          '@type': 'Brand',
          name: tv.brand,
        },
        description: tv.description,
        itemCondition: 'https://schema.org/UsedCondition',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'BRL',
          price: tv.price,
          itemCondition: 'https://schema.org/UsedCondition',
          availability: 'https://schema.org/InStock',
          url: `${baseUrl}/#catalogo`,
          seller: { '@id': `${baseUrl}/#store` },
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ];

  return renderJsonLdScripts(schemas);
}

function buildBlogIndexJsonLdScripts(baseUrl, publishedPosts) {
  const blogUrl = toAbsoluteUrl(baseUrl, '/blog');
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${blogUrl}#blog`,
      name: `Blog ${BRAND.name}`,
      description: BRAND.blogDescription,
      url: blogUrl,
      inLanguage: BRAND.language,
      publisher: {
        '@type': 'Organization',
        name: BRAND.name,
        url: `${baseUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: toAbsoluteUrl(baseUrl, BRAND.logoPath),
        },
      },
      blogPost: publishedPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        url: toAbsoluteUrl(baseUrl, `/blog/${post.slug}`),
        datePublished: post.publishedAt,
        ...(isValidIsoDate(post.updatedAt) ? { dateModified: post.updatedAt } : {}),
        image: toAbsoluteUrl(baseUrl, post.coverImageJpg),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl },
      ],
    },
  ];
  return renderJsonLdScripts(schemas);
}

function buildBlogPostJsonLdScripts(baseUrl, post) {
  const postUrl = toAbsoluteUrl(baseUrl, `/blog/${post.slug}`);
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': postUrl,
      },
      headline: post.title,
      description: post.metaDescription,
      image: [toAbsoluteUrl(baseUrl, post.coverImageJpg)],
      datePublished: post.publishedAt,
      dateModified: isValidIsoDate(post.updatedAt)
        ? post.updatedAt
        : post.publishedAt,
      inLanguage: BRAND.language,
      articleSection: post.category,
      author: {
        '@type': 'Organization',
        name: BRAND.name,
        url: `${baseUrl}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: BRAND.name,
        url: `${baseUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: toAbsoluteUrl(baseUrl, BRAND.logoPath),
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${baseUrl}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: toAbsoluteUrl(baseUrl, '/blog'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: postUrl,
        },
      ],
    },
  ];

  if (Array.isArray(post.faqSchema) && post.faqSchema.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqSchema.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }

  return renderJsonLdScripts(schemas);
}

export function renderGscMetaTag(token = process.env.VITE_GSC_VERIFICATION) {
  const clean = String(token || '').trim();
  if (!clean) return '';
  return `<meta name="google-site-verification" content="${escapeHtmlAttr(clean)}" />`;
}

function replaceMetaInHtml(html, options) {
  let out = html;

  out = out.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(options.title)}</title>`
  );

  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(options.description)}" />`
  );

  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtmlAttr(options.robots)}" />`
  );

  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(options.canonicalUrl)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtmlAttr(options.ogType)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(options.canonicalUrl)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(options.title)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(options.description)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(options.ogImageUrl)}" />`
  );

  out = out.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:width" content="${options.ogImageWidth}" />`
  );

  out = out.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:height" content="${options.ogImageHeight}" />`
  );

  out = out.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeHtmlAttr(options.ogImageAlt)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(options.title)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(options.description)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(options.ogImageUrl)}" />`
  );

  out = out.replace(
    /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image:alt" content="${escapeHtmlAttr(options.ogImageAlt)}" />`
  );

  out = out.replace(
    /\s*<!-- Preload ONLY the responsive LCP image[\s\S]*?<link[\s\S]*?rel="preload"[\s\S]*?as="image"[\s\S]*?\/>/i,
    options.imagePreloadHtml ? `\n${options.imagePreloadHtml}` : ''
  );

  out = out.replace(
    /\s*<script type="application\/ld\+json" data-seo-jsonld="static-\d+">[\s\S]*?<\/script>/g,
    ''
  );

  const extraHeadParts = [];
  if (options.extraMetaHtml) extraHeadParts.push(options.extraMetaHtml);
  if (options.jsonLdHtml) extraHeadParts.push(options.jsonLdHtml);

  if (extraHeadParts.length > 0) {
    out = out.replace('</head>', `${extraHeadParts.join('\n')}\n  </head>`);
  }

  return out;
}

export function generateSeoArtifacts({ includeDist = true, siteUrl = '' } = {}) {
  const baseUrl = resolveSiteUrl(siteUrl);
  const sitemapXml = buildSitemapXml(baseUrl);
  const robotsTxt = buildRobotsTxt(baseUrl);

  const publicDir = path.join(ROOT_DIR, 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

  const distDir = path.join(ROOT_DIR, 'dist');
  const distIndexPath = path.join(distDir, 'index.html');

  const generatedRoutes = [];

  if (includeDist && fs.existsSync(distIndexPath)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

    const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
    const { posts } = loadSeoSources();
    const publishedPosts = posts
      .filter((p) => p.status === 'published' && !p.redirectTo)
      .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)));

    const distBlogDir = path.join(distDir, 'blog');
    if (fs.existsSync(distBlogDir)) {
      fs.rmSync(distBlogDir, { recursive: true, force: true });
    }
    fs.mkdirSync(distBlogDir, { recursive: true });

    const featured = publishedPosts[0];
    const blogIndexHtml = replaceMetaInHtml(baseHtml, {
      title: BRAND.blogTitle,
      description: BRAND.blogDescription,
      robots: 'index, follow, max-image-preview:large',
      canonicalUrl: toAbsoluteUrl(baseUrl, '/blog'),
      ogType: 'website',
      ogImageUrl: toAbsoluteUrl(
        baseUrl,
        featured ? featured.coverImageJpg : BRAND.defaultOgImage
      ),
      ogImageWidth: featured ? (featured.coverImageWidth || 960) : 1200,
      ogImageHeight: featured ? (featured.coverImageHeight || 540) : 630,
      ogImageAlt: featured ? featured.coverImageAlt : BRAND.defaultOgImageAlt,
      imagePreloadHtml: featured
        ? `    <link rel="preload" as="image" href="${escapeHtmlAttr(featured.coverImageWebp480)}" imagesrcset="${escapeHtmlAttr(featured.coverImageWebp480)} 480w, ${escapeHtmlAttr(featured.coverImageWebp960)} ${featured.coverImageWidth || 960}w" imagesizes="(max-width: 1024px) 94vw, 660px" type="image/webp" fetchpriority="high" />`
        : '',
      jsonLdHtml: buildBlogIndexJsonLdScripts(baseUrl, publishedPosts),
    });
    fs.writeFileSync(path.join(distBlogDir, 'index.html'), blogIndexHtml, 'utf8');
    generatedRoutes.push('/blog');

    for (const post of posts) {
      const slug = sanitizeSlug(post.slug);
      if (!slug || slug.includes('/') || post.status !== 'published') {
        continue;
      }

      const postDir = path.join(distBlogDir, slug);
      fs.mkdirSync(postDir, { recursive: true });

      if (post.redirectTo) {
        const targetUrl = toAbsoluteUrl(baseUrl, post.redirectTo);
        const redirectHtml = replaceMetaInHtml(baseHtml, {
          title: `Redirecionando… | ${BRAND.name}`,
          description: post.metaDescription || BRAND.blogDescription,
          robots: 'noindex, follow',
          canonicalUrl: targetUrl,
          ogType: 'website',
          ogImageUrl: toAbsoluteUrl(baseUrl, BRAND.defaultOgImage),
          ogImageWidth: 1200,
          ogImageHeight: 630,
          ogImageAlt: BRAND.defaultOgImageAlt,
          extraMetaHtml: `    <meta http-equiv="refresh" content="0;url=${escapeHtmlAttr(targetUrl)}" />`,
          jsonLdHtml: '',
        });
        fs.writeFileSync(path.join(postDir, 'index.html'), redirectHtml, 'utf8');
        continue;
      }

      const articleMetaLines = [
        `    <meta property="article:published_time" content="${escapeHtmlAttr(post.publishedAt)}" />`,
        ...(isValidIsoDate(post.updatedAt)
          ? [
              `    <meta property="article:modified_time" content="${escapeHtmlAttr(post.updatedAt)}" />`,
            ]
          : []),
        `    <meta property="article:section" content="${escapeHtmlAttr(post.category)}" />`,
      ].join('\n');

      const postHtml = replaceMetaInHtml(baseHtml, {
        title: post.seoTitle || `${post.title} | ${BRAND.name}`,
        description: post.metaDescription || post.excerpt,
        robots: post.noindex
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large',
        canonicalUrl: toAbsoluteUrl(baseUrl, `/blog/${slug}`),
        ogType: 'article',
        ogImageUrl: toAbsoluteUrl(baseUrl, post.coverImageJpg),
        ogImageWidth: post.coverImageWidth || 960,
        ogImageHeight: post.coverImageHeight || 540,
        ogImageAlt: post.coverImageAlt,
        imagePreloadHtml: `    <link rel="preload" as="image" href="${escapeHtmlAttr(post.coverImageWebp480)}" imagesrcset="${escapeHtmlAttr(post.coverImageWebp480)} 480w, ${escapeHtmlAttr(post.coverImageWebp960)} ${post.coverImageWidth || 960}w" imagesizes="(max-width: 768px) 94vw, 720px" type="image/webp" fetchpriority="high" />`,
        extraMetaHtml: articleMetaLines,
        jsonLdHtml: buildBlogPostJsonLdScripts(baseUrl, post),
      });
      fs.writeFileSync(path.join(postDir, 'index.html'), postHtml, 'utf8');
      generatedRoutes.push(`/blog/${slug}`);
    }

    const notFoundHtml = replaceMetaInHtml(baseHtml, {
      title: `Página não encontrada (404) | ${BRAND.name}`,
      description:
        'A página solicitada não foi encontrada na Leandro TV. Volte para conferir as TVs usadas e seminovas disponíveis ou acesse o blog.',
      robots: 'noindex, follow',
      canonicalUrl: `${baseUrl}/`,
      ogType: 'website',
      ogImageUrl: toAbsoluteUrl(baseUrl, BRAND.defaultOgImage),
      ogImageWidth: 1200,
      ogImageHeight: 630,
      ogImageAlt: BRAND.defaultOgImageAlt,
      jsonLdHtml: '',
    });
    fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
  }

  return {
    baseUrl,
    urlCount: buildSitemapEntries(baseUrl).length,
    generatedRoutes,
  };
}

const isDirectExecution =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isDirectExecution) {
  const result = generateSeoArtifacts({ includeDist: true });
  console.log(
    `[SEO] sitemap.xml e robots.txt atualizados para ${result.baseUrl} (${result.urlCount} URLs indexáveis).`
  );
  if (result.generatedRoutes.length > 0) {
    console.log(
      `[SEO] HTML estático SEO gerado em dist/ para: ${result.generatedRoutes.join(', ')} (+ /404.html).`
    );
  }
}
