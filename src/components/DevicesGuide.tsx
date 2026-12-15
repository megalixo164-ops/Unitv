import React, { useRef, useState, useEffect, useCallback } from 'react';
import { UNITV_LOGO_SRC, WHATSAPP_TRIAL_URL } from '../data/mockData';
import {
  MessageCircle,
  Download,
  Tv,
  Check,
  ArrowRight,
  Play,
} from 'lucide-react';

interface InstallStep {
  number: string;
  title: string;
  subtitle: string;
  timeTag: string;
  icon: React.FC<{ className?: string }>;
  activeBg: string;
  activeBorder: string;
}

const INSTALL_STEPS: InstallStep[] = [
  {
    number: '01',
    title: 'Chame no WhatsApp',
    subtitle: 'Solicite seu acesso no (47) 99273-3349 com 1 clique.',
    timeTag: 'Imediato',
    icon: MessageCircle,
    activeBg: 'from-[#FF8A00] to-[#FF1E56]',
    activeBorder: 'border-orange-400/80 shadow-orange-500/10',
  },
  {
    number: '02',
    title: 'Baixe o App Oficial UniTV',
    subtitle: 'Enviamos o link direto e código Downloader para sua TV ou Box.',
    timeTag: '2 min',
    icon: Download,
    activeBg: 'from-[#FF1E56] to-[#7928CA]',
    activeBorder: 'border-pink-500/80 shadow-pink-500/10',
  },
  {
    number: '03',
    title: 'Solicite e Aproveite Seu Teste Grátis em 4K!',
    subtitle: 'Canais ao vivo, esportes, filmes e séries liberados na hora.',
    timeTag: 'Liberado',
    icon: Tv,
    activeBg: 'from-[#7928CA] to-[#0099FF]',
    activeBorder: 'border-purple-500/80 shadow-purple-500/10',
  },
];

interface DevicesGuideProps {
  whatsappUrl?: string;
}

export const DevicesGuide: React.FC<DevicesGuideProps> = ({
  whatsappUrl = WHATSAPP_TRIAL_URL,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstIconRef = useRef<HTMLDivElement>(null);
  const lastIconRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const railHeightRef = useRef<number>(190);

  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [railBounds, setRailBounds] = useState<{ top: number; height: number }>({
    top: 44,
    height: 190,
  });

  // Batch layout reads inside rAF with equality guard (zero forced reflow during initial commit)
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

    // Only measure & animate when section approaches the viewport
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
      id="aparelhos"
      className="py-10 sm:py-14 bg-white border-b border-slate-200 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-11">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200/90 mb-2.5">
            <img
              src={UNITV_LOGO_SRC}
              alt="Logo do aplicativo UniTV"
              width={18}
              height={18}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-4.5 h-4.5 object-contain"
            />
            <span className="text-[11px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] bg-clip-text text-transparent">
              Instalação Rápida UniTV
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mb-2 text-balance">
            Como Funciona em 3 Passos Simples
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Veja o aplicativo funcionando na prática e configure em TV Box, Fire Stick, Smart TV ou Celular em menos de 3 minutos.
          </p>
        </div>

        {/* Balanced 2-Column Responsive Layout: 3 Steps + Vertical 9:16 App Video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Scroll-Drawing Interactive Path Container */}
          <div ref={trackRef} className="lg:col-span-7 min-w-0 relative pl-12 sm:pl-16">
          {/* Rail strictly bounded between center of Icon 01 and center of Icon 03 (TV) */}
          <div
            aria-hidden="true"
            style={{
              top: `${railBounds.top}px`,
              height: `${railBounds.height}px`,
            }}
            className="absolute left-5 sm:left-6.5 -translate-x-1/2 w-1.5 rounded-full bg-slate-100"
          >
            {/* Pure GPU-Composited Scroll-Animated Gradient Path (scaleY, no layout thrash) */}
            <div
              ref={fillRef}
              style={{ transform: 'scaleY(0)' }}
              className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#FF8A00] via-[#FF1E56] to-[#7928CA] shadow-[0_0_10px_rgba(255,30,86,0.35)] will-change-transform transition-transform duration-150 ease-out"
            />
            {/* Glowing Traveler Dot anchored at the exact tip of the line */}
            <span
              ref={dotRef}
              style={{ transform: 'translate(-50%, 0px)' }}
              className="pointer-events-none absolute -top-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#FF1E56] shadow-[0_0_10px_rgba(255,30,86,0.75)] will-change-transform transition-transform duration-150 ease-out"
            />
          </div>

          {/* 3 Compact Connected Steps */}
          <div className="space-y-3 sm:space-y-3.5">
            {INSTALL_STEPS.map((step, index) => {
              const stepNum = index + 1;
              const isReached = activeStep >= stepNum;
              const IconComponent = step.icon;

              return (
                <div key={step.number} className="relative">
                  {/* Checkpoint Node on the Path */}
                  <div
                    ref={
                      stepNum === 1
                        ? firstIconRef
                        : stepNum === 3
                          ? lastIconRef
                          : undefined
                    }
                    className={`absolute -left-12 sm:-left-16 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isReached
                        ? `bg-gradient-to-br ${step.activeBg} text-white shadow-md scale-100`
                        : 'bg-slate-100 border border-slate-200 text-slate-500 scale-95'
                    }`}
                  >
                    <IconComponent className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                    {isReached && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-2xs">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  {/* Horizontal Connector Branch from Spine to Card */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 h-0.5 w-2 sm:w-5 transition-colors duration-300 ${
                      isReached ? 'bg-pink-500/60' : 'bg-slate-200'
                    }`}
                  />

                  {/* Compact Step Card */}
                  <div
                    className={`rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                      isReached
                        ? `bg-white ${step.activeBorder} shadow-sm`
                        : 'bg-slate-50 border-slate-200/90'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`text-[11px] font-black uppercase tracking-wider ${
                            isReached ? 'text-pink-700' : 'text-slate-600'
                          }`}
                        >
                          Passo {step.number}
                        </span>
                        <span className="text-slate-400" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[11px] font-bold text-slate-600">
                          {step.timeTag}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-extrabold text-slate-950 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>

                    {stepNum === 3 && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] hover:opacity-95 shadow-sm active:scale-98 transition-all text-center sm:whitespace-nowrap"
                      >
                        <span>Solicitar Teste Grátis</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

          {/* Right Column: Vertical 9:16 YouTube Short App Demonstration */}
          <div className="lg:col-span-5 min-w-0 flex flex-col items-center">
            <div className="w-full max-w-[265px] sm:max-w-[295px] aspect-[9/16] rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 shadow-lg relative">
              {isPlayingVideo ? (
                <iframe
                  className="w-full h-full border-0 block"
                  src="https://www.youtube.com/embed/262q5U-sIhg?autoplay=1&rel=0&playsinline=1"
                  title="Como funciona o aplicativo UniTV na prática"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label="Assistir vídeo: Como funciona o aplicativo UniTV na prática"
                  className="w-full h-full relative block group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-pink-500 text-left"
                >
                  <img
                    src="/assets/aistudio/unitv-app-demo-short.webp"
                    alt="Demonstração do aplicativo UniTV rodando na Smart TV"
                    width={480}
                    height={854}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />

                  {/* Contrast scrim for crisp button & text legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30 group-hover:from-black/85 transition-colors"
                  />

                  {/* Centered Play Trigger */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-16 h-16 rounded-full bg-gradient-to-r from-[#FF8A00] via-[#FF1E56] to-[#7928CA] text-white shadow-xl flex items-center justify-center group-hover:scale-108 transition-transform duration-200 ring-4 ring-white/25">
                      <Play className="w-7 h-7 fill-white translate-x-0.5" />
                    </span>
                  </span>

                  {/* Clean Bottom Caption (zero pill clutter) */}
                  <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white block">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-0.5">
                      Vídeo Demonstração
                    </span>
                    <span className="block text-sm font-extrabold leading-snug">
                      Veja o UniTV por dentro na Smart TV
                    </span>
                  </span>
                </button>
              )}
            </div>

            <p className="mt-2.5 text-xs text-slate-600 text-center">
              {isPlayingVideo
                ? 'Demonstração oficial do aplicativo UniTV'
                : 'Toque no vídeo para assistir'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
