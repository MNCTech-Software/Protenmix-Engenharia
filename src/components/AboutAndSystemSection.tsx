"use client";

import React, { useRef, useState } from "react";
import { CheckCircle2, FileCheck2, Layers, ShieldAlert } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/assets";

type SystemTab = "protensao-nao-aderente" | "concreto-protendido";

const TAB_ORDER: readonly SystemTab[] = [
  "protensao-nao-aderente",
  "concreto-protendido",
];

export function AboutAndSystemSection() {
  const [activeTab, setActiveTab] = useState<SystemTab>(
    "protensao-nao-aderente"
  );
  const tabRefs = useRef<Partial<Record<SystemTab, HTMLButtonElement | null>>>(
    {}
  );

  // Padrão WAI-ARIA de abas: ←/→ alternam (em ciclo), Home/End vão às pontas.
  // Ativação automática: a aba recebe foco e já mostra seu painel.
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const currentIndex = TAB_ORDER.indexOf(activeTab);
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % TAB_ORDER.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TAB_ORDER.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = TAB_ORDER[nextIndex];
    setActiveTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <div className="bg-surface-white bg-blueprint-light border-b border-surface-border">
      {/* BLOCO A — QUEM SOMOS */}
      <section
        id="quem-somos"
        aria-labelledby="heading-quem-somos"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Narrativa Institucional (7 colunas) */}
          <Reveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
              <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
              <span>Quem Somos</span>
            </div>

            <h2
              id="heading-quem-somos"
              className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl"
            >
              Engenharia de Execução Focada em{" "}
              <span className="text-brand-cyan">Produtividade e Segurança</span>{" "}
              no Canteiro
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink-body sm:text-lg">
              A{" "}
              <strong className="font-semibold text-ink-heading">
                Protenmix Engenharia
              </strong>{" "}
              é especializada exclusivamente na{" "}
              <strong className="font-semibold text-ink-heading">
                execução de serviços de protensão
              </strong>
              , sob a liderança técnica do seu fundador, o{" "}
              <strong className="font-semibold text-ink-heading">
                Engenheiro Eligio
              </strong>
              , profissional com{" "}
              <strong className="font-semibold text-ink-heading">
                mais de 20 anos de experiência
              </strong>{" "}
              e{" "}
              <strong className="font-semibold text-ink-heading">
                mais de 50 obras
              </strong>{" "}
              em sua trajetória na engenharia.
            </p>

            <p className="mt-4 text-base leading-relaxed text-ink-body">
              Nossa atuação é pautada pelo rigor técnico e pela total
              conformidade com as exigências do{" "}
              <strong className="font-medium text-ink-heading">CREA</strong>,
              Normas Técnicas da{" "}
              <strong className="font-medium text-ink-heading">ABNT</strong>{" "}
              (como NBR 6118 e NBR 14931) e Normas Regulamentadoras (
              <strong className="font-medium text-ink-heading">NRs</strong>) do
              Ministério do Trabalho e Emprego — impulsionando a produtividade
              do canteiro de obras com qualidade, rastreabilidade e
              credibilidade.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                "Equipe própria treinada em canteiro",
                "Equipamentos aferidos com laudo",
                "Relatórios técnicos de alongamento",
                "Atuação em PE, PB, AL e RN",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-brand-cyan"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-ink-heading">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Callout B2B de Escopo Estrito (5 colunas) */}
          <Reveal delayMs={100} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-surface-border bg-surface-concrete p-6 sm:p-8 shadow-card">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-brand-cyan"
              />
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan">
                  <FileCheck2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                    Escopo 100% Executivo B2B
                  </span>
                  <h3 className="text-lg font-bold text-ink-heading">
                    Integração Direta com Sua Construtora
                  </h3>
                </div>
              </div>

              <blockquote className="mt-4 rounded-lg border border-brand-cyan/20 bg-white p-4 text-sm sm:text-base font-medium italic leading-relaxed text-ink-heading">
                “Atuamos integrados à engenharia da sua construtora, executando
                a protensão rigorosamente conforme o projeto estrutural
                fornecido.”
              </blockquote>

              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-ink-body">
                Não comercializamos cálculo ou elaboração de projetos
                estruturais: somos o braço especialista de campo que materializa
                o projeto do seu calculista com precisão milimétrica nas cotas,
                tensionamento controlado e cumprimento de cronograma.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Divisor Técnico Sutil */}
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-hidden="true"
      >
        <div className="h-px w-full bg-surface-border" />
      </div>

      {/* BLOCO B — O SISTEMA: CONCRETO PROTENDIDO & PROTENSÃO NÃO ADERENTE */}
      <section
        id="protensao"
        aria-labelledby="heading-protensao"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Vitrine Visual Sincronizada com a Aba (5 colunas) */}
          <Reveal className="lg:col-span-5 flex flex-col">
            {activeTab === "protensao-nao-aderente" ? (
              <div className="relative flex-1 overflow-hidden rounded-xl border border-surface-border bg-petrol-deep shadow-card min-h-[280px] sm:min-h-[360px]">
                <img
                  src={withBasePath("/images/tecnica-protensao.jpg")}
                  alt="Detalhe técnico de macaco hidráulico calibrado aplicando tensionamento em cordoalha engraxada revestida com PEAD azul em borda de laje"
                  width={1024}
                  height={764}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F2A]/90 via-[#0B1F2A]/20 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                  <span className="inline-block rounded-md bg-brand-cyan px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Protensão em Campo
                  </span>
                  <p className="mt-2 text-sm font-medium leading-snug text-slate-100">
                    Tensionamento pós-concretagem de cordoalha engraxada em PEAD
                    com macaco hidráulico calibrado.
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative flex-1 overflow-hidden rounded-xl border border-surface-border bg-[#0A161C] shadow-card min-h-[280px] sm:min-h-[360px] flex items-center justify-center">
                <img
                  src={withBasePath("/images/comparativo-viga-protensao.jpg")}
                  alt="Comparativo estrutural entre viga de concreto simples, viga de concreto armado e viga com protensão sem ruptura ou fissura"
                  width={828}
                  height={766}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            )}
          </Reveal>

          {/* Painel Técnico com Abas Interativas (7 colunas) */}
          <Reveal
            delayMs={120}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
              <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
              <span>Entenda o Sistema Estrutural</span>
            </div>

            <h2
              id="heading-protensao"
              className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl"
            >
              Concreto Protendido &amp; Sistema de Protensão
            </h2>

            {/* Seletor de Abas */}
            <div
              role="tablist"
              aria-label="Conceitos técnicos de protensão"
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-xl border border-surface-border bg-surface-concrete p-1.5"
            >
              <button
                type="button"
                role="tab"
                id="tab-nao-aderente"
                ref={(el) => {
                  tabRefs.current["protensao-nao-aderente"] = el;
                }}
                aria-selected={activeTab === "protensao-nao-aderente"}
                aria-controls="panel-nao-aderente"
                tabIndex={activeTab === "protensao-nao-aderente" ? 0 : -1}
                onClick={() => setActiveTab("protensao-nao-aderente")}
                onKeyDown={handleTabKeyDown}
                className={`min-h-[48px] rounded-lg px-4 py-2.5 text-left sm:text-center text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                  activeTab === "protensao-nao-aderente"
                    ? "bg-white text-brand-cyan shadow-sm border border-surface-border/80"
                    : "text-ink-body hover:text-ink-heading hover:bg-white/60 focus-visible:text-ink-heading focus-visible:bg-white/60"
                }`}
              >
                Protensão com Cordoalhas (PEAD)
              </button>

              <button
                type="button"
                role="tab"
                id="tab-concreto-protendido"
                ref={(el) => {
                  tabRefs.current["concreto-protendido"] = el;
                }}
                aria-selected={activeTab === "concreto-protendido"}
                aria-controls="panel-concreto-protendido"
                tabIndex={activeTab === "concreto-protendido" ? 0 : -1}
                onClick={() => setActiveTab("concreto-protendido")}
                onKeyDown={handleTabKeyDown}
                className={`min-h-[48px] rounded-lg px-4 py-2.5 text-left sm:text-center text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                  activeTab === "concreto-protendido"
                    ? "bg-white text-brand-cyan shadow-sm border border-surface-border/80"
                    : "text-ink-body hover:text-ink-heading hover:bg-white/60 focus-visible:text-ink-heading focus-visible:bg-white/60"
                }`}
              >
                Concreto Protendido (Comparativo)
              </button>
            </div>

            {/* Painéis (ambos permanecem no DOM para indexação SEO integral) */}
            <div className="mt-5">
              <article
                id="panel-nao-aderente"
                role="tabpanel"
                aria-labelledby="tab-nao-aderente"
                tabIndex={0}
                hidden={activeTab !== "protensao-nao-aderente"}
                className="rounded-xl border border-surface-border bg-white p-6 sm:p-7 shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-cyan-soft text-brand-cyan">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink-heading">
                    Protensão com Cordoalhas Engraxadas
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-body">
                  Sistema líder em{" "}
                  <strong className="font-semibold text-ink-heading">
                    edifícios residenciais, comerciais, casas de alto padrão,
                    galpões industriais e pisos de alta resistência
                  </strong>
                  . Utiliza cordoalhas de aço de alta resistência revestidas
                  individualmente com graxa especial anticorrosiva e capa
                  plástica de{" "}
                  <strong className="font-semibold text-ink-heading">
                    PEAD extrudada
                  </strong>
                  .
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-body">
                  Essa tecnologia permite o livre deslizamento do aço durante o
                  tensionamento pós-concretagem,{" "}
                  <strong className="font-semibold text-ink-heading">
                    dispensando bainhas metálicas e injeção de nata de cimento
                  </strong>{" "}
                  — garantindo mais rapidez de montagem, limpeza no canteiro e
                  proteção anticorrosiva superior.
                </p>
              </article>

              <article
                id="panel-concreto-protendido"
                role="tabpanel"
                aria-labelledby="tab-concreto-protendido"
                tabIndex={0}
                hidden={activeTab !== "concreto-protendido"}
                className="rounded-xl border border-surface-border bg-white p-6 sm:p-7 shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-cyan-soft text-brand-cyan">
                    <Layers className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink-heading">
                    O Princípio do Concreto Protendido
                  </h3>
                </div>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-body">
                  Consiste na introdução de cabos de aço de alta resistência
                  tensionados estrategicamente para aplicar{" "}
                  <strong className="font-semibold text-ink-heading">
                    compressão prévia na peça estrutural
                  </strong>
                  , compensando de forma ativa os esforços de tração gerados
                  pelas cargas de utilização.
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-body">
                  O resultado direto para a obra são elementos estruturais mais
                  esbeltos, rigoroso{" "}
                  <strong className="font-semibold text-ink-heading">
                    controle de fissuração e deformações (sem ruptura ou
                    fissura)
                  </strong>
                  , viabilidade de grandes vãos livres e expressiva otimização
                  no consumo de concreto, aço passivo e cimbramento.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
