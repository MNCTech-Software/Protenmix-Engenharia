import React from "react";
import {
  PackageCheck,
  Ruler,
  Gauge,
  Scissors,
  Wrench,
  HardHat,
  ArrowRight,
} from "lucide-react";
import { SERVICES_LIST, type ServiceItem } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const props = { className: "h-6 w-6", "aria-hidden": true as const };
  switch (name) {
    case "package-check":
      return <PackageCheck {...props} />;
    case "ruler":
      return <Ruler {...props} />;
    case "gauge":
      return <Gauge {...props} />;
    case "scissors":
      return <Scissors {...props} />;
    case "wrench":
      return <Wrench {...props} />;
    case "hard-hat":
      return <HardHat {...props} />;
  }
}

export function ServicesSection() {
  const servicesWhatsappUrl = buildWhatsAppUrl(
    "Olá! Gostaria de solicitar um orçamento completo de execução de protensão para minha obra."
  );

  return (
    <section
      id="servicos"
      aria-labelledby="heading-servicos"
      className="scroll-mt-20 bg-surface-concrete py-16 sm:py-24 border-b border-surface-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <Reveal className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
            <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
            <span>Nossos Serviços</span>
          </div>
          <h2
            id="heading-servicos"
            className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl"
          >
            Soluções Completas em Execução de Protensão
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-body sm:text-lg">
            Atendimento ponta a ponta em canteiro — do fornecimento de insumos
            certificados à montagem fiel ao projeto estrutural, tensionamento
            aferido e acabamento final das ancoragens.
          </p>
        </Reveal>

        {/* Grid 3x2 Desktop / 2-col Tablet / 1-col Mobile */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => (
            <Reveal key={service.id} delayMs={(index % 3) * 80}>
              <article className="group flex h-full flex-col justify-between rounded-xl border border-surface-border border-t-2 border-t-slate-300 bg-white p-6 sm:p-7 shadow-card transition-all duration-300 hover:border-t-brand-cyan hover:shadow-card-hover hover:-translate-y-0.5">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-cyan-soft text-brand-cyan transition-colors duration-300 group-hover:bg-brand-cyan group-hover:text-white">
                      <ServiceIcon name={service.iconName} />
                    </div>
                    <span className="font-heading text-xs font-bold tracking-widest text-slate-400 group-hover:text-brand-cyan transition-colors">
                      ETAPA {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-ink-heading group-hover:text-brand-cyan transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-body">
                    {service.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Banner Inferior de Conversão */}
        <Reveal delayMs={150} className="mt-12">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-brand-cyan/25 bg-white p-6 sm:p-8 shadow-card lg:flex-row lg:items-center">
            <div>
              <p className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                Já possui o projeto estrutural protendido da sua obra?
              </p>
              <p className="mt-1 text-sm sm:text-base text-ink-body">
                Nossa equipe analisa os quantitativos e apresenta uma proposta
                executiva alinhada ao cronograma do seu canteiro.
              </p>
            </div>

            <a
              href={servicesWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[50px] w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 rounded-xl bg-brand-cyan px-6 py-3 text-sm sm:text-base font-bold text-white shadow-sm transition-all duration-200 ease-out hover:bg-brand-cyan-hover focus-visible:bg-brand-cyan-hover hover:shadow-lg hover:shadow-brand-cyan/30 focus-visible:shadow-lg focus-visible:shadow-brand-cyan/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Solicite um orçamento para sua obra</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
