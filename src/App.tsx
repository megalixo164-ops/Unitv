import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import {
  ScrollProgressBar,
  ScrollReveal,
} from './components/ScrollytellingShowcase';
import { Pricing } from './components/Pricing';
import { ContentCatalog } from './components/ContentCatalog';
import { DevicesGuide } from './components/DevicesGuide';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WHATSAPP_STORE_URL, buildBlogWhatsappUrl } from './data/mockData';
import { SITE_CONFIG } from './config/site';
import { buildHomeJsonLd, useSeo } from './utils/seo';
import { MessageCircle, ShieldCheck } from 'lucide-react';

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
      <Hero whatsappUrl={whatsappUrl} />

      <ScrollReveal>
        <Pricing whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      <ScrollReveal>
        <ContentCatalog whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      <ScrollReveal>
        <DevicesGuide whatsappUrl={whatsappUrl} />
      </ScrollReveal>

      <ScrollReveal>
        <Suspense
          fallback={
            <section
              id="depoimentos"
              aria-hidden="true"
              className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200 min-h-[420px]"
            />
          }
        >
          <Testimonials />
        </Suspense>
      </ScrollReveal>

      {/* Pre-Footer Direct Consultation Banner */}
      <ScrollReveal>
        <section className="py-12 sm:py-16 bg-slate-950 text-white overflow-x-clip">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Revisão Técnica · 90 Dias de Garantia</span>
            </p>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 text-white text-balance">
              Quer Reservar Sua TV Seminova ou Receber Vídeo de Teste Agora?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-7">
              Fale direto com a Leandro TV pelo WhatsApp (47) 99273-3349, confira as unidades em estoque hoje e agende retirada ou entrega.
            </p>

            <div className="flex justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-slate-950 bg-white hover:bg-slate-100 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 sm:whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Consultar Estoque no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>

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
        : WHATSAPP_STORE_URL;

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
    <div className="min-h-screen w-full max-w-full bg-white text-slate-900 flex flex-col antialiased selection:bg-slate-900 selection:text-white overflow-x-clip">
      <ScrollProgressBar />

      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
        whatsappUrl={activeWhatsappUrl}
      />

      <main className="flex-1 w-full min-w-0">
        {pathname === '/' ? (
          content
        ) : (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-white">
                <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-emerald-700 animate-spin" />
              </div>
            }
          >
            {content}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={navigate} whatsappUrl={activeWhatsappUrl} />

      <WhatsAppButton whatsappUrl={activeWhatsappUrl} />
    </div>
  );
}
