import React, { useState } from 'react';
import { FAQ_ITEMS, WHATSAPP_TRIAL_URL } from '../data/mockData';
import { ChevronDown, MessageCircle } from 'lucide-react';

interface FaqProps {
  onNavigate?: (to: string) => void;
  whatsappUrl?: string;
}

export const Faq: React.FC<FaqProps> = ({
  onNavigate,
  whatsappUrl = WHATSAPP_TRIAL_URL,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white border-b border-slate-200 overflow-x-clip">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] bg-clip-text text-transparent mb-2.5">
            Tire Suas Dúvidas
          </p>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-3 text-balance">
            Perguntas Frequentes Sobre o UniTV
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Confira como funciona o teste grátis, a instalação e as recargas na Leandro TV+.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className={`rounded-2xl border transition-colors duration-150 overflow-hidden ${
                  isOpen
                    ? 'bg-slate-50/90 border-pink-400'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <h3 className="m-0 font-sans">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-4 min-w-0 cursor-pointer focus:outline-hidden"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                  >
                    <span
                      className={`text-xs sm:text-base font-extrabold min-w-0 flex-1 transition-colors ${
                        isOpen ? 'text-pink-700' : 'text-slate-900'
                      }`}
                    >
                      {item.question}
                    </span>
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-150 ${
                        isOpen
                          ? 'bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] text-white rotate-180'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Discreet link to editorial blog guides */}
        <p className="mt-6 text-center text-xs sm:text-sm text-slate-500">
          Quer ler guias completos sobre compatibilidade e uso de aplicativos IPTV?{' '}
          <a
            href="/blog"
            onClick={(e) => {
              if (
                onNavigate &&
                !e.metaKey &&
                !e.ctrlKey &&
                !e.shiftKey &&
                !e.altKey &&
                e.button === 0
              ) {
                e.preventDefault();
                onNavigate('/blog');
              }
            }}
            className="font-bold text-slate-800 hover:text-pink-600 underline underline-offset-4 decoration-slate-300 hover:decoration-pink-500 transition-colors"
          >
            Acesse o Blog Leandro TV+
          </a>
          .
        </p>

        {/* Help Card */}
        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-3xl p-5 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-extrabold text-slate-900 text-sm sm:text-base mb-1">
              Quer solicitar seu teste grátis ou tirar uma dúvida?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Chame agora no WhatsApp (47) 99273-3349 que liberamos na hora para você.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto justify-center whitespace-nowrap shrink-0 px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-white bg-emerald-700 hover:bg-emerald-800 shadow-xs flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Solicitar Teste Grátis</span>
          </a>
        </div>
      </div>
    </section>
  );
};
