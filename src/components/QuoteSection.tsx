import React from "react";
import { Clock, MapPin, HardHat, Mail } from "lucide-react";
import { company } from "@/config/company";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

export function QuoteSection() {
  const directSpecialistUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);
  const directMailto = `mailto:${company.email}?subject=${encodeURIComponent(
    "Envio de Projeto Estrutural para Orçamento de Protensão"
  )}`;

  return (
    <section
      id="orcamento"
      aria-labelledby="heading-orcamento"
      className="scroll-mt-20 bg-surface-concrete bg-blueprint-light py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Centralizado */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
            <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
            <span>Atendimento Comercial B2B</span>
            <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
          </div>

          <h2
            id="heading-orcamento"
            className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl text-balance"
          >
            Solicite um Orçamento para sua Obra
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-body sm:text-lg text-center text-pretty">
            Caso sua obra esteja projetada em concreto protendido, solicite um
            orçamento, sem compromisso.
          </p>
        </Reveal>

        {/* 3 Cards de Confiança em Grade Simétrica */}
        <Reveal
          delayMs={80}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          <div className="flex flex-col items-start rounded-2xl border border-surface-border bg-white p-6 shadow-card">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft border border-brand-cyan/20 text-brand-cyan">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink-heading">
              Atendimento Ágil
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-body text-left text-pretty">
              Análise rápida de projetos estruturais e quantitativos para
              composição do seu orçamento.
            </p>
          </div>

          <div className="flex flex-col items-start rounded-2xl border border-surface-border bg-white p-6 shadow-card">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft border border-brand-cyan/20 text-brand-cyan">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink-heading">
              Cobertura Regional
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-body text-left text-pretty">
              Recife, Região Metropolitana e estados de{" "}
              <strong className="font-semibold text-ink-heading">
                PE, PB, AL e RN
              </strong>
              .
            </p>
          </div>

          <div className="flex flex-col items-start rounded-2xl border border-surface-border bg-white p-6 shadow-card">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cyan-soft border border-brand-cyan/20 text-brand-cyan">
              <HardHat className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-ink-heading">
              Suporte Técnico
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-body text-left text-pretty">
              Dúvidas ou maiores informações, contacte nosso Suporte Técnico via
              e-mail ou WhatsApp.
            </p>
          </div>
        </Reveal>

        {/* Botões de Ação Direta Centralizados */}
        <Reveal
          delayMs={140}
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <a
            href={directSpecialistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] sm:min-w-[190px] items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-3 text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-lg hover:shadow-whatsapp/30 focus-visible:shadow-lg focus-visible:shadow-whatsapp/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <a
            href={directMailto}
            className="inline-flex min-h-[50px] sm:min-w-[190px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-white px-6 py-3 text-sm sm:text-base font-semibold text-ink-heading shadow-sm transition-all duration-200 ease-out hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan-soft hover:shadow-md focus-visible:border-brand-cyan focus-visible:text-brand-cyan focus-visible:bg-brand-cyan-soft motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <Mail className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
            <span>E-mail</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
