import React, { useRef, useState, useEffect, useCallback } from 'react';
import { WHATSAPP_STORE_URL } from '../data/mockData';
import {
  MessageCircle,
  Video,
  ShieldCheck,
  Check,
  ArrowRight,
} from 'lucide-react';

interface PurchaseStep {
  number: string;
  title: string;
  subtitle: string;
  timeTag: string;
  icon: React.FC<{ className?: string }>;
}

const PURCHASE_STEPS: PurchaseStep[] = [
  {
    number: '01',
    title: 'Escolha o Tamanho Ideal ou Peça Indicação',
    subtitle:
      'Veja os modelos de 32" a 55" disponíveis ou informe sua necessidade no WhatsApp (47) 99273-3349.',
    timeTag: 'Catálogo',
    icon: MessageCircle,
  },
  {
    number: '02',
    title: 'Receba Fotos Reais e Vídeo da TV Ligada',
    subtitle:
      'Mostramos tela uniforme, carcaça, controle original, entradas HDMI e conexão Wi-Fi em tempo real.',
    timeTag: 'Transparência',
    icon: Video,
  },
  {
    number: '03',
    title: 'Retire Testando na Hora ou Receba com Garantia',
    subtitle:
      'Pague apenas após conferir o aparelho funcionando e leve com termo escrito de 90 dias de garantia.',
    timeTag: '90 dias',
    icon: ShieldCheck,
  },
];

interface DevicesGuideProps {
  whatsappUrl?: string;
}

export const DevicesGuide: React.FC<DevicesGuideProps> = ({
  whatsappUrl = WHATSAPP_STORE_URL,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstIconRef = useRef<HTMLDivElement>(null);
  const lastIconRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const railHeightRef = useRef<number>(190);

  const [activeStep, setActiveStep] = useState<number>(1);
  const [railBounds, setRailBounds] = useState<{ top: number; height: number }>({
    top: 44,
    height: 190,
  });

  const updateRailBounds = useCallback(() => {
    const trackEl = trackRef.current;
    const firstEl = firstIconRef.current;
    const lastEl = lastIconRef.current;
    if (!trackEl || !firstEl || !lastEl) return;

    const trackRect = trackEl.getBoundingClientRect();
    const firstRect = firstEl.getBoundingClientRect();
    const lastRect = lastEl.getBoundingClientRect();

    const startY = Math.max(
      0,
      Math.round(firstRect.top - trackRect.top + firstRect.height / 2)
    );
    const endY = Math.round(lastRect.top - trackRect.top + lastRect.height / 2);
    const height = Math.max(40, endY - startY);

    railHeightRef.current = height;
    setRailBounds((prev) =>
      prev.top === startY && prev.height === height
        ? prev
        : { top: startY, height }
    );
  }, []);

  useEffect(() => {
    let measureRaf = 0;
    let scrollRaf = 0;
    let isVisible = false;

    const scheduleMeasure = () => {
      if (measureRaf) return;
      measureRaf = window.requestAnimationFrame(() => {
        measureRaf = 0;
        updateRailBounds();
      });
    };

    const updateProgress = () => {
      scrollRaf = 0;
      const trackEl = trackRef.current;
      if (!trackEl) return;

      const rect = trackEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const start = vh * 0.8;
      const end = vh * 0.58 - rect.height;
      const span = start - end;
      const raw = span > 0 ? (start - rect.top) / span : 0;
      const clamped = Math.min(1, Math.max(0, raw));

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${clamped})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(-50%, ${clamped * railHeightRef.current}px)`;
      }

      const nextStep = clamped >= 0.88 ? 3 : clamped >= 0.42 ? 2 : 1;
      setActiveStep((prev) => (prev === nextStep ? prev : nextStep));
    };

    const scheduleScroll = () => {
      if (!isVisible || scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(updateProgress);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) {
          scheduleMeasure();
          if (!scrollRaf) {
            scrollRaf = window.requestAnimationFrame(updateProgress);
          }
        }
      },
      { rootMargin: '250px 0px' }
    );

    const ro = new ResizeObserver(scheduleMeasure);
    if (trackRef.current) {
      io.observe(trackRef.current);
      ro.observe(trackRef.current);
    }

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      if (measureRaf) window.cancelAnimationFrame(measureRaf);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleMeasure);
    };
  }, [updateRailBounds]);

  return (
    <section
      id="como-comprar"
      className="py-14 sm:py-20 bg-white border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
            Compra Segura e Sem Surpresas
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-2.5 text-balance">
            Como Comprar Sua TV Usada em 3 Passos
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Processo simples, direto pelo WhatsApp, com demonstração ao vivo do aparelho antes do pagamento.
          </p>
        </div>

        <div ref={trackRef} className="min-w-0 relative pl-12 sm:pl-16">
          <div
            aria-hidden="true"
            style={{
              top: `${railBounds.top}px`,
              height: `${railBounds.height}px`,
            }}
            className="absolute left-5 sm:left-6.5 -translate-x-1/2 w-1.5 rounded-full bg-slate-100"
          >
            <div
              ref={fillRef}
              style={{ transform: 'scaleY(0)' }}
              className="w-full h-full origin-top rounded-full bg-emerald-600 will-change-transform transition-transform duration-150 ease-out"
            />
            <span
              ref={dotRef}
              style={{ transform: 'translate(-50%, 0px)' }}
              className="pointer-events-none absolute -top-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-emerald-700 will-change-transform transition-transform duration-150 ease-out"
            />
          </div>

          <div className="space-y-4">
            {PURCHASE_STEPS.map((step, index) => {
              const stepNum = index + 1;
              const isReached = activeStep >= stepNum;
              const IconComponent = step.icon;

              return (
                <div key={step.number} className="relative">
                  <div
                    ref={
                      stepNum === 1
                        ? firstIconRef
                        : stepNum === 3
                          ? lastIconRef
                          : undefined
                    }
                    className={`absolute -left-12 sm:-left-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                      isReached
                        ? 'bg-slate-950 text-white shadow-sm scale-100'
                        : 'bg-slate-100 border border-slate-200 text-slate-500 scale-95'
                    }`}
                  >
                    <IconComponent className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    {isReached && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div
                    aria-hidden="true"
                    className={`absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 h-0.5 w-2 sm:w-5 transition-colors duration-200 ${
                      isReached ? 'bg-emerald-600/60' : 'bg-slate-200'
                    }`}
                  />

                  <div
                    className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isReached
                        ? 'bg-white border-slate-300 shadow-xs'
                        : 'bg-slate-50 border-slate-200/90'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-500 mb-1 tabular-nums">
                        <span className={isReached ? 'text-emerald-700' : 'text-slate-600'}>
                          Passo {step.number}
                        </span>
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{step.timeTag}</span>
                      </p>

                      <h3 className="text-base font-bold text-slate-950 leading-snug mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>

                    {stepNum === 3 && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors whitespace-nowrap"
                      >
                        <span>Chamar no WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
