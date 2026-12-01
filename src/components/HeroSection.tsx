import React from "react";
import { ArrowDownRight, ShieldCheck, MapPin, Award, Building2 } from "lucide-react";
import { company } from "@/config/company";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { withBasePath } from "@/lib/assets";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

export function HeroSection() {
  const whatsappHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  const metrics = [
    {
      value: `${company.founder.yearsOfExperience} Anos`,
      label: `Experiência do ${company.founder.name} na área`,
      icon: Award,
    },
    {
      value: `${company.founder.obrasExperience} Obras`,
      label: `No currículo do ${company.founder.name} (fundador)`,
      icon: Building2,
    },
    {
      value: "4 Estados",
      label: "Atendimento em PE, PB, AL e RN",
      icon: MapPin,
    },
    {
      value: "ABNT e NRs",
      label: "Execução conforme NBR 6118, NBR 14931 e NRs do MTE",
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-petrol-deep text-white scroll-mt-20"
    >
      {/* Imagem de Fundo com Overlay Direcional WCAG AA */}
      <div className="absolute inset-0 z-0">
        <img
          src={withBasePath("/images/hero-protensao.jpg")}
          alt="Laje em concreto protendido com cordoalhas engraxadas revestidas em PEAD azul posicionadas para concretagem pela Protenmix Engenharia"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        {/* Gradiente principal conforme especificação + reforço mobile para legibilidade absoluta */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1F2A]/95 via-[#0B1F2A]/80 to-[#0B1F2A]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1F2A] via-[#0B1F2A]/40 to-transparent lg:via-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint-dark opacity-50 pointer-events-none"
        />
      </div>

      {/* Conteúdo Principal Above-the-Fold */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          {/* Top Technical Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-[#0B1F2A]/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand-cyan"
            />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              ESPECIALISTAS EM PROTENSÃO • NORDESTE
            </span>
          </div>

          {/* H1 Único da Página */}
          <h1 className="mt-6 font-heading text-3xl font-bold leading-[1.16] tracking-[-0.015em] text-white sm:text-5xl sm:font-extrabold lg:text-[3.35rem]">
            Execução de Protensão com{" "}
            <span className="text-brand-cyan">Rigor Técnico</span> e Agilidade em
            Obra
          </h1>

          {/* Subheadline B2B */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-relaxed">
            Transformamos projetos estruturais em lajes mais leves, econômicas e
            rápidas de executar com cordoalhas engraxadas. Atuação B2B para
            construtoras e engenharias em{" "}
            <strong className="font-semibold text-white">
              PE, PB, AL e RN
            </strong>
            .
          </p>

          {/* Grupo de CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-black/25 transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-xl hover:shadow-whatsapp/30 focus-visible:shadow-xl focus-visible:shadow-whatsapp/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-petrol-deep"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Solicitar Orçamento no WhatsApp</span>
            </a>

            <a
              href="#servicos"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 ease-out hover:bg-white/20 hover:border-brand-cyan focus-visible:bg-white/20 focus-visible:border-brand-cyan motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <span>Ver Serviços Executados</span>
              <ArrowDownRight className="h-5 w-5 text-brand-cyan transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Barra de Autoridade Integrada (Glass Strip) */}
        <div className="mt-12 lg:mt-16 rounded-2xl border border-white/15 bg-[#07141C]/85 p-5 sm:p-6 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
            {metrics.map((metric) => {
              const IconComponent = metric.icon;
              return (
                <div
                  key={metric.value}
                  className="flex items-start gap-3.5 lg:px-6 first:lg:pl-2 last:lg:pr-2"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-brand-cyan/15 text-brand-cyan">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-heading text-xl sm:text-2xl font-bold tracking-normal text-slate-50">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm leading-snug text-slate-300">
                      {metric.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
