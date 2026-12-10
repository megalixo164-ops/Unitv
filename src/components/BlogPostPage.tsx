import React, { useEffect } from 'react';
import {
  BlogPost,
  formatBlogDatePtBr,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '../data/blogPosts';
import { buildBlogPostJsonLd, useSeo } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';
import { WHATSAPP_TRIAL_URL } from '../data/mockData';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';

interface BlogPostPageProps {
  post: BlogPost;
  onNavigate: (to: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  post,
  onNavigate,
}) => {
  const relatedPosts = getRelatedBlogPosts(post, 3);

  useEffect(() => {
    if (post.redirectTo) {
      onNavigate(post.redirectTo);
    }
  }, [post.redirectTo, onNavigate]);

  useSeo({
    title: post.seoTitle,
    description: post.metaDescription,
    canonicalPath: `/blog/${post.slug}`,
    robots: post.noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large',
    ogType: 'article',
    ogImage: post.coverImageJpg,
    ogImageAlt: post.coverImageAlt,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || undefined,
    section: post.category,
    jsonLd: buildBlogPostJsonLd(post),
  });

  if (post.redirectTo) {
    return null;
  }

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
    if (target.startsWith('#')) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="bg-white w-full min-w-0 overflow-x-clip">
      <article className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-20 min-w-0">
        {/* Breadcrumb */}
        <nav
          aria-label="Trilha de navegação"
          className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500 mb-6 min-w-0"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="hover:text-pink-600 transition-colors"
          >
            Início
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className="hover:text-pink-600 transition-colors"
          >
            Blog
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="text-slate-900 line-clamp-1 min-w-0 break-words" aria-current="page">
            {post.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mb-7 min-w-0">
          <p className="text-xs font-semibold text-slate-600 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-bold text-pink-700">{post.category}</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>
              Publicado em{' '}
              <time dateTime={post.publishedAt}>
                {formatBlogDatePtBr(post.publishedAt)}
              </time>
            </span>
            {post.updatedAt && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>
                  Atualizado em{' '}
                  <time dateTime={post.updatedAt}>
                    {formatBlogDatePtBr(post.updatedAt)}
                  </time>
                </span>
              </>
            )}
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span>{post.readingTimeMinutes} min de leitura</span>
          </p>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-950 tracking-tight leading-[1.15] mb-5 text-balance break-words">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium break-words">
            {post.intro}
          </p>
        </header>

        {/* Cover Image (exact native aspect ratio so zero banner text is cropped) */}
        <figure className="mb-7 w-full min-w-0">
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs">
            <picture className="w-full block">
              <source
                srcSet={`${post.coverImageWebp480} 480w, ${post.coverImageWebp960} ${post.coverImageWidth || 752}w`}
                sizes="(max-width: 768px) 94vw, 720px"
                type="image/webp"
              />
              <img
                src={post.coverImageJpg}
                alt={post.coverImageAlt}
                width={post.coverImageWidth || 752}
                height={post.coverImageHeight || 396}
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto block"
              />
            </picture>
          </div>
          <figcaption className="mt-2.5 text-xs text-slate-500 break-words">
            {post.coverImageAlt}
          </figcaption>
        </figure>

        {/* Top WhatsApp Quick Contact Bar */}
        <div className="mb-9 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-semibold text-slate-700 min-w-0">
            Precisa de orientação para o seu aparelho ou quer solicitar seu teste grátis?
          </p>
          <a
            href={WHATSAPP_TRIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Table of Contents (clean unboxed hairline block) */}
        {post.sections.length > 2 && (
          <nav
            aria-label="Neste artigo"
            className="mb-10 pb-6 border-b border-slate-200"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-3">
              Neste artigo
            </p>
            <ol className="space-y-1.5 text-sm text-slate-600 list-decimal list-inside">
              {post.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="hover:text-pink-600 transition-colors"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Article Body Sections */}
        <div className="space-y-10 text-[15px] sm:text-base text-slate-700 leading-[1.8] min-w-0 break-words">
          {post.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight leading-snug pt-1">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pl-5 list-disc marker:text-pink-600">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.subsections && section.subsections.length > 0 && (
                <div className="space-y-6 pt-2">
                  {section.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="space-y-2.5">
                      <h3 className="text-lg font-extrabold text-slate-900 tracking-tight leading-snug">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs.map((subPara, spIdx) => (
                        <p key={spIdx}>{subPara}</p>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {section.note && (
                <aside className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 leading-relaxed">
                  <strong className="font-extrabold text-slate-900">
                    Orientação prática:{' '}
                  </strong>
                  {section.note}
                </aside>
              )}

              {section.ctaLabel && (
                <div className="pt-1">
                  <a
                    href={WHATSAPP_TRIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs active:scale-98 transition-all text-center sm:whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{section.ctaLabel}</span>
                  </a>
                </div>
              )}

              {section.links && section.links.length > 0 && (
                <div className="pt-1 space-y-1.5 text-sm">
                  {section.links.map((link) => (
                    <p key={link.href}>
                      <span className="text-slate-500">Leia também: </span>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="font-bold text-slate-900 hover:text-pink-600 underline underline-offset-4 decoration-slate-300 hover:decoration-pink-500 transition-colors"
                      >
                        {link.label}
                      </a>
                    </p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Bottom WhatsApp Support & Free Trial Card */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-lg min-w-0">
            <p className="text-base font-extrabold text-slate-950 mb-1">
              Ficou com alguma dúvida ou quer solicitar seu teste grátis?
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Consulte as{' '}
              <a
                href="/#planos"
                onClick={(e) => handleLinkClick(e, '/#planos')}
                className="font-bold text-slate-900 hover:text-pink-600 underline underline-offset-4"
              >
                opções de planos na página inicial
              </a>{' '}
              ou chame a equipe da Leandro TV+ no WhatsApp (47) 99273-3349.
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

        {/* Return Navigation */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-sm font-bold">
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className="inline-flex items-center gap-1.5 text-slate-700 hover:text-pink-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Todos os artigos do blog</span>
          </a>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-slate-600 hover:text-pink-600 transition-colors"
          >
            Ir para a página inicial
          </a>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-slate-200 bg-slate-50/70 py-12 sm:py-16 overflow-x-clip">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950 tracking-tight">
                Continue lendo no blog
              </h2>
              <a
                href={WHATSAPP_TRIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-fit inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-extrabold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {relatedPosts.map((related) => (
                <article key={related.slug} className="flex flex-col min-w-0">
                  <a
                    href={`/blog/${related.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${related.slug}`)}
                    className="flex items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white aspect-[11/5] mb-3.5 group"
                  >
                    <picture className="w-full h-full flex items-center justify-center">
                      <source
                        srcSet={`${related.coverImageWebp480} 480w, ${related.coverImageWebp960} ${related.coverImageWidth || 752}w`}
                        sizes="(max-width: 768px) 94vw, 360px"
                        type="image/webp"
                      />
                      <img
                        src={related.coverImageJpg}
                        alt={related.coverImageAlt}
                        width={related.coverImageWidth || 752}
                        height={related.coverImageHeight || 328}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    </picture>
                  </a>

                  <p className="text-xs font-semibold text-slate-600 mb-1.5">
                    <span>{related.category}</span>
                    <span className="mx-1.5 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={related.publishedAt}>
                      {formatBlogDatePtBr(related.publishedAt)}
                    </time>
                  </p>

                  <h3 className="text-base font-extrabold text-slate-950 leading-snug mb-2">
                    <a
                      href={`/blog/${related.slug}`}
                      onClick={(e) => handleLinkClick(e, `/blog/${related.slug}`)}
                      className="hover:text-pink-600 transition-colors"
                    >
                      {related.title}
                    </a>
                  </h3>

                  <a
                    href={`/blog/${related.slug}`}
                    onClick={(e) => handleLinkClick(e, `/blog/${related.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-slate-800 hover:text-pink-600 transition-colors mt-auto pt-1 w-fit"
                  >
                    <span>Ler artigo</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export const BlogPostRoute: React.FC<{
  slug: string;
  currentPath: string;
  onNavigate: (to: string) => void;
}> = ({ slug, currentPath, onNavigate }) => {
  const hasNestedSlash = slug.includes('/');
  const post = !hasNestedSlash ? getBlogPostBySlug(slug) : undefined;
  if (!post) {
    return <NotFoundPage currentPath={currentPath} onNavigate={onNavigate} />;
  }
  return <BlogPostPage post={post} onNavigate={onNavigate} />;
};

export default BlogPostRoute;
