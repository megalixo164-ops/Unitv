import { useEffect } from 'react';
import { SITE_CONFIG, getSiteUrl, toAbsoluteUrl } from '../config/site';
import { FAQ_ITEMS, PLANS_1_SCREEN } from '../data/mockData';
import type { BlogPost } from '../data/blogPosts';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  jsonLd?: Record<string, unknown>[];
}

const DYNAMIC_LD_ATTR = 'data-seo-jsonld';

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attrName: 'name' | 'property', key: string) {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${key}"]`);
  if (el) el.remove();
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo(config: SeoConfig) {
  const jsonLdSerialized = JSON.stringify(config.jsonLd ?? []);

  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(config.canonicalPath);
    const ogImageUrl = toAbsoluteUrl(config.ogImage || SITE_CONFIG.defaultOgImage);
    const ogImageAlt = config.ogImageAlt || SITE_CONFIG.defaultOgImageAlt;
    const robots = config.robots || 'index, follow, max-image-preview:large';
    const ogType = config.ogType || 'website';

    document.title = config.title;
    document.documentElement.lang = SITE_CONFIG.language;

    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', robots);

    // Open Graph
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', SITE_CONFIG.locale);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:image', ogImageUrl);
    upsertMeta('property', 'og:image:alt', ogImageAlt);

    if (ogType === 'article' && config.publishedTime) {
      upsertMeta('property', 'article:published_time', config.publishedTime);
      if (config.modifiedTime) {
        upsertMeta('property', 'article:modified_time', config.modifiedTime);
      } else {
        removeMeta('property', 'article:modified_time');
      }
      if (config.section) {
        upsertMeta('property', 'article:section', config.section);
      }
    } else {
      removeMeta('property', 'article:published_time');
      removeMeta('property', 'article:modified_time');
      removeMeta('property', 'article:section');
    }

    // Twitter Cards
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', ogImageUrl);
    upsertMeta('name', 'twitter:image:alt', ogImageAlt);

    // Replace existing structured data scripts managed by static build or runtime
    document.head
      .querySelectorAll(`script[type="application/ld+json"][${DYNAMIC_LD_ATTR}]`)
      .forEach((node) => node.remove());

    const parsedSchemas = JSON.parse(jsonLdSerialized) as Record<string, unknown>[];
    parsedSchemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(DYNAMIC_LD_ATTR, `runtime-${index}`);
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [
    config.title,
    config.description,
    config.canonicalPath,
    config.robots,
    config.ogType,
    config.ogImage,
    config.ogImageAlt,
    config.publishedTime,
    config.modifiedTime,
    config.section,
    jsonLdSerialized,
  ]);
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: SITE_CONFIG.brandName,
    url: `${siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteUrl(SITE_CONFIG.logoPath),
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: SITE_CONFIG.phoneE164,
        availableLanguage: ['Portuguese'],
        areaServed: 'BR',
        url: SITE_CONFIG.whatsappUrl,
      },
    ],
  };
}

export function buildHomeJsonLd(): Record<string, unknown>[] {
  const siteUrl = getSiteUrl();
  const organization = buildOrganizationSchema();

  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: SITE_CONFIG.brandName,
    url: `${siteUrl}/`,
    inLanguage: SITE_CONFIG.language,
    publisher: {
      '@id': `${siteUrl}/#organization`,
    },
  };

  const webpage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteUrl}/#webpage`,
    url: `${siteUrl}/`,
    name: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    inLanguage: SITE_CONFIG.language,
    isPartOf: {
      '@id': `${siteUrl}/#website`,
    },
    about: {
      '@id': `${siteUrl}/#service`,
    },
  };

  const service: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/#service`,
    name: 'Planos e Recarga UniTV — Leandro TV+',
    description:
      'Planos e recargas UniTV com suporte via WhatsApp e orientações de instalação para TV Box, Fire TV Stick, Smart TVs e dispositivos Android.',
    serviceType: 'Planos e recargas de aplicativo de streaming UniTV',
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
    provider: {
      '@id': `${siteUrl}/#organization`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Planos UniTV (1 tela)',
      itemListElement: PLANS_1_SCREEN.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        description: `${plan.name} (${plan.period}) — acesso completo ao aplicativo UniTV.`,
        priceCurrency: 'BRL',
        price: plan.price.toFixed(2),
        url: `${siteUrl}/#planos`,
        availability: 'https://schema.org/InStock',
      })),
    },
  };

  const faqPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return [organization, website, webpage, service, faqPage];
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildBlogIndexJsonLd(posts: BlogPost[]): Record<string, unknown>[] {
  const siteUrl = getSiteUrl();
  const blogUrl = toAbsoluteUrl('/blog');

  const collection: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${blogUrl}#blog`,
    name: `Blog ${SITE_CONFIG.brandName}`,
    description:
      'Guias práticos e informativos sobre UniTV, compatibilidade de aplicativos IPTV, escolha consciente de planos e boas práticas de streaming.',
    url: blogUrl,
    inLanguage: SITE_CONFIG.language,
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(SITE_CONFIG.logoPath),
      },
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: toAbsoluteUrl(`/blog/${post.slug}`),
      datePublished: post.publishedAt,
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      image: toAbsoluteUrl(post.coverImageJpg),
    })),
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return [collection, breadcrumb];
}

export function buildBlogPostJsonLd(post: BlogPost): Record<string, unknown>[] {
  const siteUrl = getSiteUrl();
  const postUrl = toAbsoluteUrl(`/blog/${post.slug}`);

  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    headline: post.title,
    description: post.metaDescription,
    image: [toAbsoluteUrl(post.coverImageJpg)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: SITE_CONFIG.language,
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${siteUrl}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${siteUrl}/`,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(SITE_CONFIG.logoPath),
      },
    },
  };

  const breadcrumb = buildBreadcrumbSchema([
    { name: 'Início', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const schemas: Record<string, unknown>[] = [article, breadcrumb];

  if (post.faqSchema && post.faqSchema.length > 0) {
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

  return schemas;
}
