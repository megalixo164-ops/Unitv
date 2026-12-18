import React from 'react';
import { Logo } from './Logo';
import { WHATSAPP_STORE_URL } from '../data/mockData';
import {
  ShieldCheck,
  MessageCircle,
  CreditCard,
  ArrowUp,
  CheckCircle2,
  Truck,
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (to: string) => void;
  whatsappUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    onNavigate(target);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="main-footer"
      className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-14 pb-10 relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pb-10 border-b border-slate-800/80 text-center md:text-left">
          {/* Brand Column (2 cols) */}
          <div className="lg:col-span-2 flex flex-col items-center md:items-start space-y-4 min-w-0">
            <Logo variant="dark" size="sm" showSubtitle={true} />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Compra segura de TVs usadas e seminovas revisadas em bancada. Modelos de 32&quot; a 55&quot; das principais marcas com teste presencial e 90 dias de garantia escrita.
            </p>

            <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-600 transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp (47) 99273-3349</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <nav aria-label="Navegação do rodapé" className="flex flex-col items-center md:items-start">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-3.5">
              Navegação
            </h2>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-white transition-colors"
                >
                  Início
                </a>
              </li>
              <li>
                <a
                  href="/#catalogo"
                  onClick={(e) => handleLinkClick(e, '/#catalogo')}
                  className="hover:text-white transition-colors"
                >
                  TVs à Venda
                </a>
              </li>
              <li>
                <a
                  href="/#garantia"
                  onClick={(e) => handleLinkClick(e, '/#garantia')}
                  className="hover:text-white transition-colors"
                >
                  Revisão e Garantia
                </a>
              </li>
              <li>
                <a
                  href="/#como-comprar"
                  onClick={(e) => handleLinkClick(e, '/#como-comprar')}
                  className="hover:text-white transition-colors"
                >
                  Como Comprar
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLinkClick(e, '/#faq')}
                  className="hover:text-white transition-colors"
                >
                  Perguntas Frequentes
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleLinkClick(e, '/blog')}
                  className="hover:text-white transition-colors"
                >
                  Blog e Guias
                </a>
              </li>
            </ul>
          </nav>

          {/* Categories Column */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-3.5">
              Modelos em Estoque
            </h2>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>Smart TVs 32&quot; Compactas</li>
              <li>Smart TVs 43&quot; Full HD</li>
              <li>Smart TVs 50&quot; 4K UHD</li>
              <li>Smart TVs 55&quot; Crystal e QLED</li>
              <li>Samsung, LG, TCL e Philips</li>
            </ul>
          </div>

          {/* Guarantee & Payment Column */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-3.5">
              Compra Segura
            </h2>
            <div className="space-y-2.5 text-xs flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Garantia escrita de 90 dias</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Teste completo ao vivo</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pix à vista ou Cartão</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Retirada ou entrega local</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} Leandro TV · Venda de TVs Usadas e Seminovas Revisadas. Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
