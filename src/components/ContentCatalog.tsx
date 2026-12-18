import React from 'react';
import {
  INSPECTION_BENCH_IMAGE,
  INSPECTION_POINTS,
  WHATSAPP_STORE_URL,
} from '../data/mockData';
import { CreditCard, MessageCircle, ShieldCheck, Truck } from 'lucide-react';

interface GuaranteeProps {
  whatsappUrl?: string;
}

export const ContentCatalog: React.FC<GuaranteeProps> = ({
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  return (
    <section
      id="garantia"
      className="py-14 sm:py-20 bg-white border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: Bench Inspection Photography + Editorial Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12 sm:mb-14">
          <div className="lg:col-span-6 min-w-0 flex">
            <div className="relative w-full aspect-video lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[320px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90">
              <img
                src={INSPECTION_BENCH_IMAGE}
                alt="Técnico realizando revisão de painel, calibração de cores e portas HDMI em TV usada na bancada"
                width={960}
                height={540}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Critério de Qualidade Leandro TV
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4 text-balance">
              Toda TV Passa por Revisão Completa em Bancada Antes da Venda
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Comprar TV usada não precisa ser sorte ou risco. Conferimos cada componente interno, painel, fonte e entradas para entregar um aparelho limpo, silencioso e pronto para anos de uso — com garantia escrita de 90 dias.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-slate-200">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-slate-950">Garantia de 90 dias</p>
                  <p className="text-xs text-slate-600 mt-0.5">Cobertura em recibo</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CreditCard className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-slate-950">Pix e Cartão</p>
                  <p className="text-xs text-slate-600 mt-0.5">Parcelamento disponível</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Truck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-slate-950">Retirada ou Entrega</p>
                  <p className="text-xs text-slate-600 mt-0.5">Teste na entrega/balcão</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Point Inspection Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSPECTION_POINTS.map((point) => (
            <div
              key={point.id}
              className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6"
            >
              <p className="text-xs font-bold text-emerald-700 tabular-nums mb-1.5">
                {point.code}. Inspeção Técnica
              </p>
              <h3 className="text-base font-bold text-slate-950 mb-2">
                {point.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        {/* Direct Consultation CTA */}
        <div className="mt-10 rounded-2xl bg-slate-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-xl">
            <h3 className="text-lg sm:text-xl font-bold mb-1">
              Quer conferir o vídeo de teste da TV antes de decidir?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Gravamos a TV escolhida ligada com imagem colorida, fundo branco e entradas HDMI testadas para você comprar com tranquilidade.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>Solicitar Vídeo da TV</span>
          </a>
        </div>
      </div>
    </section>
  );
};
