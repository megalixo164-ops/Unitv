import React, { useState } from 'react';
import { FAQ_ITEMS, WHATSAPP_STORE_URL } from '../data/mockData';
import { ChevronDown, MessageCircle } from 'lucide-react';

interface FaqProps {
  onNavigate?: (to: string) => void;
  whatsappUrl?: string;
}

export const Faq: React.FC<FaqProps> = ({
  onNavigate,
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="py-14 sm:py-20 bg-white border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            Tire Suas Dúvidas
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2.5 text-balance">
            Perguntas Frequentes Sobre Nossas TVs Usadas
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Entenda como funciona nossa revisão técnica, garantia de 90 dias, pagamentos e retirada.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className={`rounded-2xl border transition-colors duration-150 overflow-hidden ${
                  isOpen
                    ? 'bg-slate-50 border-slate-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <h3 className="m-0 font-sans">
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-4 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-950 min-w-0 flex-1">
                      {item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-150 ${
                        isOpen
                          ? 'bg-slate-950 text-white rotate-180'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="px-4 sm:px-6 pb-4 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm text-slate-600">
          Quer aprender como avaliar tela, conexões e escolher o melhor modelo usado?{' '}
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
            className="font-bold text-slate-900 hover:text-emerald-700 underline underline-offset-4 decoration-slate-300 hover:decoration-emerald-600 transition-colors"
          >
            Leia os guias do Blog Leandro TV
          </a>
          .
        </p>

        <div className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-bold text-slate-950 text-sm sm:text-base mb-1">
              Ficou com alguma dúvida sobre um modelo ou entrega?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Chame no WhatsApp (47) 99273-3349 que enviamos fotos, medidas e vídeo da TV em funcionamento.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto justify-center whitespace-nowrap shrink-0 px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-700 hover:bg-emerald-800 flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
