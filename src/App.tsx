import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  ScrollProgressBar,
  ScrollReveal,
} from './components/ScrollytellingShowcase';
import { Pricing } from './components/Pricing';
import { ContentCatalog } from './components/ContentCatalog';
import { Features } from './components/Features';
import { DevicesGuide } from './components/DevicesGuide';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  WHATSAPP_TRIAL_URL,
  UNITV_LOGO_SRC,
  buildBlogWhatsappUrl,
} from './data/mockData';
import { SITE_CONFIG } from './config/site';
import { buildHomeJsonLd, useSeo } from './utils/seo';
import { MessageCircle } from 'lucide-react';

// Code-split motion/react (Testimonials) and blog data/views out of the critical Home entry bundle
const Testimonials = lazy(() =>
  import('./components/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const BlogListPage = lazy(() => import('./components/BlogListPage'));
const BlogPostRoute = lazy(() => import('./components/BlogPostPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

function normalizePathname(rawPath: string): string {
  const cleaned = rawPath.split('?')[0].split('#')[0] || '/';
  if (cleaned === '/index.html') return '/';
  if (cleaned.endsWith('/index.html')) {
    const stripped = cleaned.slice(0, -'/index.html'.length);
    return stripped || '/';
  }
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    return cleaned.replace(/\/+$/, '');
  }
  return cleaned;
}

const HomeLandingView: React.FC<{
  onNavigate: (to: string) => void;
  whatsappUrl: string;
}> = ({ onNavigate, whatsappUrl }) => {
  useSeo({
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.defaultDescription,
    canonicalPath: '/',
    ogType: 'website',
    ogImage: SITE_CONFIG.defaultOgImage,
    ogImageAlt: SITE_CONFIG.defaultOgImageAlt,
    jsonLd: buildHomeJsonLd(),
  });

  return (
    <>
      {/* Hero Section with Official Logo, Compact UniTV Badge & Direct Trial WhatsApp CTA */}
      <Hero whatsappUrl={whatsappUrl} />

      {/* Pricing Plans (UniTV Mensal, Trimestral, Semestral, Anual) */}
      <ScrollReveal>
        <Pricing whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      {/* Streaming Platforms Catalog Included in UniTV */}
      <ScrollReveal>
        <ContentCatalog whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      {/* Why Choose Leandro TV+ & UniTV */}
      <ScrollReveal>
        <Features />
      </ScrollReveal>

      {/* Supported Devices and Quick UniTV Installation Guide */}
      <ScrollReveal>
        <DevicesGuide whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      {/* Customer Testimonials and Social Proof Rating (lazy-loaded with zero-CLS placeholder) */}
      <ScrollReveal>
        <Suspense
          fallback={
            <section
              id="depoimentos"
              aria-hidden="true"
              className="py-10 sm:py-14 bg-slate-50 border-b border-slate-200 min-h-[520px]"
            />
          }
        >
          <Testimonials />
        </Suspense>
      </ScrollReveal>

      {/* High-Impact Pre-Footer Conversion Banner */}
      <ScrollReveal>
        <section className="py-12 sm:py-16 bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] via-50% to-[#7928CA] text-white overflow-x-clip">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1 rounded-xl bg-white/95 text-slate-900 text-xs font-extrabold mb-4 max-w-full">
              <img
                src={UNITV_LOGO_SRC}
                alt="Logo do aplicativo UniTV"
                width={18}
                height={18}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-4.5 h-4.5 object-contain shrink-0"
              />
              <span>APP OFICIAL UNITV · SOLICITAR TESTE GRÁTIS</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 sm:mb-4 text-white text-balance">
              Solicite Agora Seu Teste Grátis no WhatsApp!
            </h2>

            <p className="text-sm sm:text-lg text-white/90 max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">
              Sem fidelidade e sem precisar cadastrar cartão. Clique no botão abaixo e receba seu acesso imediato pelo WhatsApp.
            </p>

            <div className="flex justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-slate-950 bg-white hover:bg-slate-100 shadow-lg active:scale-98 transition-transform flex items-center justify-center gap-2.5 text-center sm:whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>SOLICITAR TESTE GRÁTIS</span>
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Frequently Asked Questions (Accordion) */}
      <ScrollReveal>
        <Faq onNavigate={onNavigate} whatsappUrl={whatsappUrl} />
      </ScrollReveal>
    </>
  );
};

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePathname(window.location.pathname);
  });
  const [blogOriginSubject, setBlogOriginSubject] = useState<string | null>(null);

  // Canonicalize trailing slashes and /index.html in the address bar without duplicate history entries
  useEffect(() => {
    const raw = window.location.pathname;
    const normalized = normalizePathname(raw);
    if (raw !== normalized) {
      window.history.replaceState(
        null,
        '',
        `${normalized}${window.location.search}${window.location.hash}`
      );
      setPathname(normalized);
    }

    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePathname(rawPath || '/');
    const currentNormalized = normalizePathname(window.location.pathname);
    const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;

    if (currentNormalized !== targetPath) {
      window.history.pushState(null, '', nextUrl);
      setPathname(targetPath);
    } else if (hash) {
      window.history.replaceState(null, '', nextUrl);
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: currentNormalized !== targetPath ? 'auto' : 'smooth',
      });
    }
  }, []);

  const isBlogPostPath = pathname.startsWith('/blog/');
  const isBlogListPath = pathname === '/blog';
  const activeWhatsappUrl = isBlogPostPath
    ? buildBlogWhatsappUrl(blogOriginSubject ?? undefined)
    : isBlogListPath
      ? buildBlogWhatsappUrl()
      : blogOriginSubject
        ? buildBlogWhatsappUrl(blogOriginSubject)
        : WHATSAPP_TRIAL_URL;

  // Resolve active route
  let content: React.ReactNode;
  if (pathname === '/') {
    content = (
      <HomeLandingView
        onNavigate={navigate}
        whatsappUrl={activeWhatsappUrl}
      />
    );
  } else if (pathname === '/blog') {
    content = <BlogListPage onNavigate={navigate} />;
  } else if (pathname.startsWith('/blog/')) {
    const slug = decodeURIComponent(pathname.slice('/blog/'.length));
    content = (
      <BlogPostRoute
        slug={slug}
        currentPath={pathname}
        onNavigate={navigate}
        onBlogSubjectChange={setBlogOriginSubject}
      />
    );
  } else {
    content = <NotFoundPage currentPath={pathname} onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen w-full max-w-full bg-white text-slate-900 flex flex-col antialiased selection:bg-pink-600 selection:text-white overflow-x-clip">
      {/* Top Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Sticky Navigation Bar */}
      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
        whatsappUrl={activeWhatsappUrl}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full min-w-0">
        {pathname === '/' ? (
          content
        ) : (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-white">
                <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-pink-600 animate-spin" />
              </div>
            }
          >
            {content}
          </Suspense>
        )}
      </main>

      {/* Footer with Payment & Trust Badges */}
      <Footer onNavigate={navigate} whatsappUrl={activeWhatsappUrl} />

      {/* Floating WhatsApp Contact Button */}
      <WhatsAppButton whatsappUrl={activeWhatsappUrl} />
    </div>
  );
}
