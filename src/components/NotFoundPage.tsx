import React from 'react';
import { useSeo } from '../utils/seo';
import { ArrowLeft, BookOpen } from 'lucide-react';

interface NotFoundPageProps {
  currentPath: string;
  onNavigate: (to: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  currentPath,
  onNavigate,
}) => {
  useSeo({
    title: 'Página não encontrada (404) | Leandro TV+',
    description:
      'A página solicitada não foi encontrada na Leandro TV+. Volte para a página inicial ou acesse os artigos do blog.',
    canonicalPath: currentPath || '/',
    robots: 'noindex, follow',
    ogType: 'website',
    jsonLd: [],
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
    <section className="py-20 sm:py-28 bg-white w-full min-w-0 overflow-x-clip">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] bg-clip-text text-transparent mb-3">
          Erro 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4 text-balance">
          Página não encontrada
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
          O endereço acessado pode ter sido movido, removido ou digitado incorretamente. Use os links abaixo para continuar navegando.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-extrabold text-white bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao início</span>
          </a>

          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, '/blog')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Acessar o Blog</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
