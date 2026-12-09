import React from 'react';
import {
  formatBlogDatePtBr,
  getPublishedBlogPosts,
} from '../data/blogPosts';
import { WHATSAPP_TRIAL_URL } from '../data/mockData';
import { buildBlogIndexJsonLd, useSeo } from '../utils/seo';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';

interface BlogListPageProps {
  onNavigate: (to: string) => void;
}

export const BlogListPage: React.FC<BlogListPageProps> = ({ onNavigate }) => {
  const posts = getPublishedBlogPosts();
  const [featuredPost, ...otherPosts] = posts;

  useSeo({
    title: 'Blog Leandro TV+ | Guias sobre UNITV, IPTV e Compatibilidade',
    description:
      'Artigos informativos sobre como funciona o UNITV, compatibilidade de aplicativos IPTV em Smart TVs e TV Box, dúvidas frequentes e boas práticas de streaming.',
    canonicalPath: '/blog',
    ogType: 'website',
    ogImage: featuredPost?.coverImageJpg,
    ogImageAlt: featuredPost?.coverImageAlt,
    jsonLd: buildBlogIndexJsonLd(posts),
  });

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="bg-white w-full min-w-0 overflow-x-clip">
      {/* Header / Editorial Intro */}
      <section className="border-b border-slate-200/80 bg-slate-50/70 pt-8 pb-10 sm:pt-12 sm:pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Trilha de navegação"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600 mb-6 min-w-0"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-pink-600 transition-colors"
            >
              Início
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            <span className="text-slate-900" aria-current="page">
              Blog
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] bg-clip-text text-transparent mb-2.5">
                Guias e Orientações
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12] mb-4 text-balance break-words">
                Blog Leandro TV+
              </h1>
              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                Conteúdo informativo para tirar dúvidas sobre o aplicativo UNITV, verificar compatibilidade de dispositivos IPTV e melhorar a estabilidade do streaming em casa.
              </p>
            </div>

            <div className="shrink-0 w-full sm:w-auto">
              <a
                href={WHATSAPP_TRIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs active:scale-98 transition-all sm:whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Listing */}
      <section className="py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {featuredPost && (
            <article className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-10 sm:pb-14 mb-10 sm:mb-14 border-b border-slate-200/80">
              <a
                href={`/blog/${featuredPost.slug}`}
                onClick={(e) => handleLinkClick(e, `/blog/${featuredPost.slug}`)}
                className="lg:col-span-7 min-w-0 block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs group"
              >
                <picture className="w-full block">
                  <source
                    srcSet={`${featuredPost.coverImageWebp480} 480w, ${featuredPost.coverImageWebp960} ${featuredPost.coverImageWidth || 748}w`}
                    sizes="(max-width: 1024px) 94vw, 660px"
                    type="image/webp"
                  />
                  <img
                    src={featuredPost.coverImageJpg}
                    alt={featuredPost.coverImageAlt}
                    width={featuredPost.coverImageWidth || 748}
                    height={featuredPost.coverImageHeight || 396}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-auto block group-hover:scale-[1.015] transition-transform duration-300"
                  />
                </picture>
              </a>

              <div className="lg:col-span-5 min-w-0 flex flex-col justify-center">
                <p className="text-xs font-semibold text-slate-600 mb-3 flex flex-wrap items-center gap-y-1">
                  <span className="font-bold text-pink-700">
                    {featuredPost.category}
                  </span>
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <time dateTime={featuredPost.publishedAt}>
                    {formatBlogDatePtBr(featuredPost.publishedAt)}
                  </time>
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span>{featuredPost.readingTimeMinutes} min de leitura</span>
                </p>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-snug mb-3 text-balance break-words">
                  <a
                    href={`/blog/${featuredPost.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${featuredPost.slug}`)}
                    className="hover:text-pink-600 transition-colors"
                  >
                    {featuredPost.title}
                  </a>
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 break-words">
                  {featuredPost.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`/blog/${featuredPost.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${featuredPost.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 hover:text-pink-600 transition-colors"
                  >
                    <span>Ler artigo completo</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={WHATSAPP_TRIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Falar no WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          )}

          {otherPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {otherPosts.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col min-w-0 border-b border-slate-200/70 pb-8 md:border-b-0 md:pb-0"
                >
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${post.slug}`)}
                    className="flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs aspect-[11/5] mb-4 group"
                  >
                    <picture className="w-full h-full flex items-center justify-center">
                      <source
                        srcSet={`${post.coverImageWebp480} 480w, ${post.coverImageWebp960} ${post.coverImageWidth || 752}w`}
                        sizes="(max-width: 768px) 94vw, 540px"
                        type="image/webp"
                      />
                      <img
                        src={post.coverImageJpg}
                        alt={post.coverImageAlt}
                        width={post.coverImageWidth || 752}
                        height={post.coverImageHeight || 328}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    </picture>
                  </a>

                  <p className="text-xs font-semibold text-slate-500 mb-2">
                    <span className="font-bold text-purple-700">
                      {post.category}
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={post.publishedAt}>
                      {formatBlogDatePtBr(post.publishedAt)}
                    </time>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>{post.readingTimeMinutes} min de leitura</span>
                  </p>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight leading-snug mb-2.5 text-balance">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => handleLinkClick(e, `/blog/${post.slug}`)}
                      className="hover:text-pink-600 transition-colors"
                    >
                      {post.title}
                    </a>
                  </h2>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => handleLinkClick(e, `/blog/${post.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 hover:text-pink-600 transition-colors"
                    >
                      <span>Ler artigo</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href={WHATSAPP_TRIAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom WhatsApp Support & Free Trial Banner */}
          <div className="mt-14 rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <div className="max-w-xl min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 mb-1.5">
                Quer solicitar seu teste grátis ou tirar uma dúvida agora?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Fale diretamente com o atendimento da Leandro TV+ pelo WhatsApp (47) 99273-3349 para receber orientações de instalação e acesso de teste.
              </p>
            </div>

            <a
              href={WHATSAPP_TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs active:scale-98 transition-all shrink-0 text-center sm:whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Solicitar Teste Grátis</span>
            </a>
          </div>

          {/* Back to Home footer navigation */}
          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-pink-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Voltar para a página inicial</span>
            </a>

            <a
              href="/#planos"
              onClick={(e) => handleLinkClick(e, '/#planos')}
              className="text-sm font-bold text-slate-900 hover:text-pink-600 underline underline-offset-4 decoration-slate-300 hover:decoration-pink-500 transition-colors"
            >
              Conferir planos e recargas UNITV
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogListPage;
