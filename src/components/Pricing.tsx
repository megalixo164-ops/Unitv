import React, { useEffect, useState } from 'react';
import {
  USED_TV_CATALOG,
  WHATSAPP_STORE_URL,
  buildTvProductWhatsappUrl,
} from '../data/mockData';
import { TvSizeCategory, UsedTvProduct } from '../types';
import {
  Check,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Tv,
  X,
} from 'lucide-react';

interface CatalogProps {
  whatsappUrl?: string;
}

const FILTER_TABS: { id: TvSizeCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as TVs' },
  { id: 'compactas', label: '32" a 43"' },
  { id: 'grandes', label: '50" a 55"' },
  { id: '4k-qled', label: '4K e QLED' },
];

function formatBrl(value: number): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const Pricing: React.FC<CatalogProps> = ({
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<TvSizeCategory>('todas');
  const [selectedTv, setSelectedTv] = useState<UsedTvProduct | null>(null);

  const filteredTvs = USED_TV_CATALOG.filter((tv) => {
    if (selectedCategory === 'todas') return true;
    if (selectedCategory === '4k-qled') {
      return tv.resolution.includes('4K') || tv.panelType.includes('QLED');
    }
    if (selectedCategory === 'compactas') {
      return tv.inches <= 43;
    }
    if (selectedCategory === 'grandes') {
      return tv.inches >= 50;
    }
    return true;
  });

  useEffect(() => {
    if (!selectedTv) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedTv(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTv]);

  return (
    <section
      id="catalogo"
      className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Estoque Revisado e Pronta Entrega
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2.5 text-balance">
              TVs Usadas e Seminovas Disponíveis
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Todas as unidades são testadas na bancada e acompanham controle, base e garantia de 90 dias. Clique em qualquer modelo para ver a ficha completa.
            </p>
          </div>

          {/* Segmented Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar TVs por tamanho ou resolução"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200/90 rounded-xl overflow-x-auto max-w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Product Grid (Uniform 4:3 Imagery & Consistent Field Order) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredTvs.map((tv) => {
            const savings =
              tv.referenceNewPrice && tv.referenceNewPrice > tv.price
                ? tv.referenceNewPrice - tv.price
                : 0;

            return (
              <article
                key={tv.id}
                id={`tv-card-${tv.id}`}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  {/* Product Image Container (4:3 neutral pedestal framing) */}
                  <button
                    type="button"
                    onClick={() => setSelectedTv(tv)}
                    aria-label={`Ver ficha técnica de ${tv.title}`}
                    className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-700"
                  >
                    <img
                      src={tv.imageSrc}
                      alt={tv.imageAlt}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>

                  {/* Product Card Body (Uniform Hierarchy & Tabular Pricing) */}
                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1.5">
                      {tv.brand} <span aria-hidden="true">·</span> {tv.inches}&quot;{' '}
                      <span aria-hidden="true">·</span> {tv.resolution}
                    </p>

                    <h3 className="text-base sm:text-lg font-bold text-slate-950 leading-snug mb-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedTv(tv)}
                        className="text-left hover:text-emerald-700 transition-colors cursor-pointer"
                      >
                        {tv.title}
                      </button>
                    </h3>

                    <p className="text-xs text-slate-600 mb-4">
                      {tv.conditionGrade} <span aria-hidden="true">·</span> {tv.warranty}
                    </p>

                    {/* Tabular Price & Reference Economy */}
                    <div className="pt-4 border-t border-slate-100 flex items-baseline justify-between gap-2 tabular-nums">
                      <div>
                        <span className="text-xl sm:text-2xl font-extrabold text-slate-950">
                          R$ {formatBrl(tv.price)}
                        </span>
                        <span className="text-xs text-slate-500 block mt-0.5">
                          {tv.availabilityLabel}
                        </span>
                      </div>

                      {savings > 0 && (
                        <span className="text-xs font-semibold text-emerald-700 shrink-0">
                          Economia de R$ {Math.round(savings)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedTv(tv)}
                    className="py-3 px-3 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Ficha Técnica</span>
                  </button>

                  <a
                    id={`btn-whatsapp-${tv.id}`}
                    href={buildTvProductWhatsappUrl(tv)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Reservar</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Size Inquiry Row */}
        <div className="mt-10 bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center shrink-0">
              <Tv className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-950">
                Procura outra polegada ou marca específica?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Recebemos lotes novos semanalmente de 24&quot; a 65&quot;. Consulte as unidades que entraram hoje na loja.
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-slate-950 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Consultar Novas Chegadas</span>
          </a>
        </div>
      </div>

      {/* Product Specification Quick-View Dialog */}
      {selectedTv && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tv-modal-title"
          onClick={() => setSelectedTv(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-3xl bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 overflow-hidden shadow-xl max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide truncate">
                  {selectedTv.brand} · {selectedTv.inches}&quot; · {selectedTv.panelType}
                </p>
                <h3
                  id="tv-modal-title"
                  className="text-base sm:text-lg font-extrabold text-slate-950 truncate"
                >
                  {selectedTv.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTv(null)}
                aria-label="Fechar detalhes da TV"
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-4">
                <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={selectedTv.imageSrc}
                    alt={selectedTv.imageAlt}
                    width={640}
                    height={480}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 tabular-nums">
                  {selectedTv.referenceNewPrice && (
                    <p className="text-xs text-slate-500 line-through">
                      Referência nova: R$ {formatBrl(selectedTv.referenceNewPrice)}
                    </p>
                  )}
                  <p className="text-2xl font-extrabold text-slate-950">
                    R$ {formatBrl(selectedTv.price)}
                  </p>
                  <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{selectedTv.warranty} · Sistema {selectedTv.smartSystem}</span>
                  </p>
                </div>
              </div>

              <div className="md:col-span-7 space-y-5 text-sm">
                <div>
                  <h4 className="font-bold text-slate-950 mb-2">
                    Destaques da Revisão
                  </h4>
                  <ul className="space-y-1.5 text-slate-600 text-xs sm:text-sm">
                    {selectedTv.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-slate-950 mb-1.5">
                    Conexões Testadas
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {selectedTv.connectivity.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-slate-950 mb-1.5">
                    O que acompanha a TV
                  </h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-600">
                    {selectedTv.includedItems.map((acc) => (
                      <li key={acc}>• {acc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <p className="text-xs text-slate-600">
                Solicite vídeo real desta unidade ligada pelo WhatsApp antes de fechar.
              </p>
              <a
                href={buildTvProductWhatsappUrl(selectedTv)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pedir Vídeo e Reservar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
