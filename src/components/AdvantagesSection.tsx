import React from "react";
import {
  Zap,
  Maximize2,
  Layers,
  TrendingDown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { ADVANTAGES_LIST, type AdvantageItem } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";

function AdvantageIcon({ name }: { name: AdvantageItem["iconName"] }) {
  const props = { className: "h-6 w-6", "aria-hidden": true as const };
  switch (name) {
    case "zap":
      return <Zap {...props} />;
    case "maximize-2":
      return <Maximize2 {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "trending-down":
      return <TrendingDown {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "shield-check":
      return <ShieldCheck {...props} />;
  }
}

export function AdvantagesSection() {
  return (
    <section
      id="vantagens"
      aria-labelledby="heading-vantagens"
      className="relative scroll-mt-20 overflow-hidden bg-petrol-deep py-16 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-blueprint-dark opacity-60 pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <Reveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
            <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
            <span>Eficiência Estrutural &amp; Econômica</span>
          </div>
          <h2
            id="heading-vantagens"
            className="mt-3 text-2xl font-bold tracking-normal text-slate-50 sm:text-3xl sm:font-extrabold sm:tracking-[-0.015em] lg:text-4xl"
          >
            Vantagens da Protensão na Sua Obra
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Ganhos diretos de engenharia, velocidade de cronograma e redução de
            custo global para empreendimentos verticais, comerciais e
            industriais.
          </p>
        </Reveal>

        {/* Grid Escaneável 3x2 Desktop / 2-col Tablet */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES_LIST.map((item, index) => (
            <Reveal key={item.title} delayMs={(index % 3) * 70}>
              <article className="group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#112836]/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand-cyan/60 hover:bg-[#132E3E]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan transition-colors group-hover:bg-brand-cyan group-hover:text-white">
                      <AdvantageIcon name={item.iconName} />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-wide text-sky-200">
                      {item.metricTag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base sm:text-lg font-semibold leading-snug tracking-normal text-slate-50">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
