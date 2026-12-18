import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { CheckCircle2, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="depoimentos"
      className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Compact Quantitative Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
              Avaliações de Quem Já Comprou
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2.5 text-balance">
              O Que Nossos Clientes Dizem Sobre as TVs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Compradores reais que testaram e levaram TVs usadas e seminovas revisadas na Leandro TV.
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-200 bg-white border border-slate-200/90 rounded-xl px-2 py-3 tabular-nums shrink-0">
            <div className="px-3 sm:px-4 text-center">
              <p className="text-base sm:text-xl font-extrabold text-slate-950">4.9/5</p>
              <p className="text-[11px] text-slate-600">Avaliação</p>
            </div>
            <div className="px-3 sm:px-4 text-center">
              <p className="text-base sm:text-xl font-extrabold text-slate-950">90 dias</p>
              <p className="text-[11px] text-slate-600">Garantia</p>
            </div>
            <div className="px-3 sm:px-4 text-center">
              <p className="text-base sm:text-xl font-extrabold text-slate-950">100%</p>
              <p className="text-[11px] text-slate-600">Testadas</p>
            </div>
          </div>
        </div>

        {/* 3-Column Verified Buyer Reviews Grid (zero pill badges or pulsing dots) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-0.5" aria-label={`Nota ${item.rating} de 5`}>
                    {[...Array(item.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">{item.date}</span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{item.comment}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3 min-w-0">
                <picture className="shrink-0">
                  <source
                    srcSet={item.avatar.replace(/\.jpg(\?.*)?$/, '.webp$1')}
                    type="image/webp"
                  />
                  <img
                    src={item.avatar}
                    alt={`Foto de ${item.name}`}
                    width={42}
                    height={42}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                </picture>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-slate-950 text-sm truncate">
                      {item.name}
                    </h3>
                    <CheckCircle2
                      className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {item.city}, {item.state} · {item.purchasedModel}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
