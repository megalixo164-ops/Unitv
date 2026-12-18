import React from 'react';
import { SHOWROOM_HERO_IMAGE, WHATSAPP_STORE_URL } from '../data/mockData';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Star } from 'lucide-react';

interface HeroProps {
  whatsappUrl?: string;
}

export const Hero: React.FC<HeroProps> = ({
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  return (
    <section
      id="hero"
      className="relative bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 overflow-x-clip border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Retail Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">
              TVs Usadas e Seminovas · Revisão Técnica de Bancada
            </p>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-slate-950 tracking-tight leading-[1.08] mb-4 sm:mb-5 text-balance">
              Smart TVs Usadas e Seminovas com Garantia Real
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-7">
              Modelos selecionados de <strong className="text-slate-900 font-semibold">32&quot; a 55&quot; em LED, 4K UHD e QLED</strong>, testados item por item antes da venda. Veja vídeos reais da TV ligada e retire testando na hora com <strong className="text-slate-900 font-semibold">90 dias de garantia</strong>.
            </p>

            {/* Primary + Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-7">
              <a
                id="hero-catalog-cta-button"
                href="#catalogo"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 active:scale-[0.99] transition-all duration-150 whitespace-nowrap"
              >
                <span>Ver TVs Disponíveis</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                id="hero-whatsapp-cta-button"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Consultar Estoque no WhatsApp</span>
              </a>
            </div>

            {/* Clean Unboxed Trust Line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600 font-medium pt-4 border-t border-slate-100">
              <div className="flex items-center gap-1">
                <div className="flex" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-slate-900 font-bold tabular-nums ml-1">4.9/5</span>
                <span className="text-slate-500">avaliação média</span>
              </div>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                Garantia escrita de 90 dias
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                Teste completo na retirada
              </span>
            </div>
          </div>

          {/* Right Column: Clean 16:9 / Full-Height Showroom Showcase Photo */}
          <div className="lg:col-span-6 min-w-0 flex">
            <div className="relative w-full aspect-video lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/90">
              <picture className="w-full h-full block">
                <source
                  srcSet="/assets/aistudio/hero-tv-480.webp?v=3 480w, /assets/aistudio/hero-tv-672.webp?v=3 672w, /assets/aistudio/hero-tv-1024.webp?v=3 1024w"
                  sizes="(max-width: 1024px) calc(100vw - 32px), 640px"
                  type="image/webp"
                />
                <img
                  src={SHOWROOM_HERO_IMAGE}
                  alt="Smart TV 4K seminova revisada instalada em sala moderna"
                  width={960}
                  height={540}
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center select-none"
                />
              </picture>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white">
                <p className="text-xs font-semibold text-white/90">
                  Samsung · LG · TCL · Philips
                </p>
                <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                  Aparelhos higienizados, revisados e com controle original
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Metric Proof Strip Below the Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 bg-slate-50 border border-slate-200/90 rounded-2xl tabular-nums">
          <div className="p-4 sm:p-5">
            <p className="text-xl sm:text-2xl font-extrabold text-slate-950">32&quot; a 55&quot;</p>
            <p className="text-xs text-slate-600 mt-0.5">Modelos LED, Full HD, 4K e QLED</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xl sm:text-2xl font-extrabold text-slate-950">90 dias</p>
            <p className="text-xs text-slate-600 mt-0.5">Garantia escrita de funcionamento</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xl sm:text-2xl font-extrabold text-slate-950">12 pontos</p>
            <p className="text-xs text-slate-600 mt-0.5">Inspeção de tela, HDMI, Wi-Fi e fonte</p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xl sm:text-2xl font-extrabold text-slate-950">Pix ou Cartão</p>
            <p className="text-xs text-slate-600 mt-0.5">Pagamento após conferir a TV ligada</p>
          </div>
        </div>
      </div>
    </section>
  );
};
