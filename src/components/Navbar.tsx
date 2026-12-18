import React, { useEffect, useState } from 'react';
import { WHATSAPP_STORE_URL } from '../data/mockData';
import { Menu, X, MessageCircle } from 'lucide-react';

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (to: string) => void;
  whatsappUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath = '/',
  onNavigate,
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const isHome = currentPath === '/';
  const isBlog = currentPath === '/blog' || currentPath.startsWith('/blog/');

  const navLinks = [
    { label: 'Início', href: isHome ? '#hero' : '/', target: '/' },
    { label: 'TVs à Venda', href: isHome ? '#catalogo' : '/#catalogo', target: '/#catalogo' },
    { label: 'Garantia', href: isHome ? '#garantia' : '/#garantia', target: '/#garantia' },
    { label: 'Como Comprar', href: isHome ? '#como-comprar' : '/#como-comprar', target: '/#como-comprar' },
    { label: 'Dúvidas', href: isHome ? '#faq' : '/#faq', target: '/#faq' },
    { label: 'Blog', href: '/blog', target: '/blog', isBlogLink: true },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      !onNavigate
    ) {
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xs border-b border-slate-200/90"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Clean Single-Line Brand Title */}
        <a
          href={isHome ? '#hero' : '/'}
          onClick={(e) => handleLinkClick(e, '/')}
          className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded"
          aria-label="Leandro TV Início"
        >
          Leandro<span className="text-emerald-700">TV</span>
        </a>

        {/* Zone 2: Single-Line Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = Boolean(link.isBlogLink && isBlog);
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.target)}
                className={`text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 py-1 hover:underline underline-offset-8 decoration-2 decoration-emerald-600 ${
                  isActive
                    ? 'text-emerald-700 underline'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden sm:flex items-center shrink-0">
          <a
            id="nav-whatsapp-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-950 hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>

        {/* Mobile Compact Action + Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-slate-950 hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-slate-900"
            aria-label={mobileMenuOpen ? 'Fechar Menu' : 'Abrir Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-dropdown"
          className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-3 shadow-md"
        >
          <nav aria-label="Menu móvel" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = Boolean(link.isBlogLink && isBlog);
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.target)}
                  className={`px-3 py-3 font-semibold rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-emerald-700'
                      : 'text-slate-800 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100">
            <a
              id="mobile-nav-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-700 hover:bg-emerald-800 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Consultar TVs no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
