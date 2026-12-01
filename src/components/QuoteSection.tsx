"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  HardHat,
  Mail,
  CheckCircle2,
  Send,
  ChevronDown,
} from "lucide-react";
import { company } from "@/config/company";
import {
  buildWhatsAppUrl,
  buildQuoteMailtoUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  formatQuoteMessage,
  type QuoteRequestPayload,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

const PROJECT_TYPES = [
  "Edifício Residencial",
  "Edifício Comercial",
  "Residência de Alto Padrão",
  "Galpão / Piso Industrial",
  "Outro",
] as const;

function applyBrazilianPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function QuoteSection() {
  const [formData, setFormData] = useState<QuoteRequestPayload>({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    location: "",
    projectType: PROJECT_TYPES[0],
    details: "",
  });

  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] =
    useState<QuoteRequestPayload | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setErrorMessage(null);

    if (name === "phone") {
      setFormData((prev) => ({
        ...prev,
        phone: applyBrazilianPhoneMask(value),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const phoneDigits = formData.phone.replace(/\D/g, "");
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());

    if (
      !formData.fullName.trim() ||
      !formData.companyName.trim() ||
      phoneDigits.length < 10 ||
      !emailValid ||
      !formData.location.trim()
    ) {
      setErrorMessage(
        "Por favor, preencha todos os campos obrigatórios com um telefone e e-mail válidos."
      );
      return;
    }

    if (!acceptedPrivacy) {
      setErrorMessage(
        "Por favor, confirme a ciência da nossa Política de Privacidade (LGPD) antes de enviar."
      );
      return;
    }

    setErrorMessage(null);
    const whatsappUrl = buildWhatsAppUrl(formatQuoteMessage(formData));
    setSubmittedPayload({ ...formData });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna Esquerda — Proposta de Valor & Cobertura Regional */}
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
              <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
              <span>Atendimento Comercial B2B</span>
            </div>

            <h2
              id="heading-orcamento"
              className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl"
            >
              Solicite um Orçamento para sua Obra
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ink-body sm:text-lg">
              Está planejando uma construção ou precisa de uma equipe
              especializada para executar a protensão do seu projeto estrutural?
              Receba uma proposta sob medida para o seu cronograma.
            </p>

            {/* 3 Itens de Confiança */}
            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-surface-border text-brand-cyan shadow-sm">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink-heading">
                    Atendimento Ágil
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-body">
                    Análise rápida de projetos estruturais e quantitativos para
                    composição do seu orçamento.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-surface-border text-brand-cyan shadow-sm">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink-heading">
                    Cobertura Regional
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-body">
                    Recife, Região Metropolitana e estados de{" "}
                    <strong className="font-semibold text-ink-heading">
                      PE, PB, AL e RN
                    </strong>
                    .
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-surface-border text-brand-cyan shadow-sm">
                  <HardHat className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink-heading">
                    Suporte Especializado
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink-body">
                    Fale diretamente com quem entende de execução de protensão
                    em canteiro de obras.
                  </p>
                </div>
              </div>
            </div>

            {/* Botões de Ação Direta */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={directSpecialistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-lg hover:shadow-whatsapp/30 focus-visible:shadow-lg focus-visible:shadow-whatsapp/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Falar com um Especialista no WhatsApp</span>
              </a>

              <a
                href={directMailto}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-3 text-sm font-semibold text-ink-heading transition-all duration-200 ease-out hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan-soft hover:shadow-md focus-visible:border-brand-cyan focus-visible:text-brand-cyan focus-visible:bg-brand-cyan-soft motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>Enviar Projeto por E-mail</span>
              </a>
            </div>
          </Reveal>

          {/* Coluna Direita — Formulário Estático Otimizado para WhatsApp */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-8 shadow-card">
              <div className="border-b border-surface-border pb-4">
                <h3 className="text-lg sm:text-xl font-bold text-ink-heading">
                  Dados Rápidos da Obra
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-ink-body">
                  Preencha abaixo para iniciar o atendimento no WhatsApp já com
                  as informações técnicas organizadas.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* 1. Nome completo */}
                  <div>
                    <label
                      htmlFor="quote-fullName"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      Nome completo <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="quote-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Eng. João Silva"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-2.5 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                    />
                  </div>

                  {/* 2. Empresa / Construtora */}
                  <div>
                    <label
                      htmlFor="quote-companyName"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      Empresa / Construtora{" "}
                      <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="quote-companyName"
                      name="companyName"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="Nome da Construtora"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-2.5 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* 3. Telefone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      Telefone / WhatsApp{" "}
                      <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      autoComplete="tel"
                      placeholder="(81) 99999-9999"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-2.5 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                    />
                  </div>

                  {/* 4. E-mail */}
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      E-mail corporativo{" "}
                      <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="engenharia@construtora.com.br"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-2.5 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* 5. Cidade / Estado da obra */}
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      Cidade / Estado da obra{" "}
                      <span className="text-brand-cyan">*</span>
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      required
                      placeholder="Ex: Recife - PE"
                      value={formData.location}
                      onChange={handleChange}
                      className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-2.5 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                    />
                  </div>

                  {/* 6. Tipo de obra */}
                  <div>
                    <label
                      htmlFor="quote-projectType"
                      className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                    >
                      Tipo de obra
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="quote-projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="block min-h-[48px] w-full appearance-none rounded-xl border border-surface-border bg-surface-concrete/50 py-2.5 pl-4 pr-10 text-sm text-ink-heading focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                {/* 7. Detalhes ou previsão de cronograma */}
                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-xs font-bold uppercase tracking-wide text-ink-heading"
                  >
                    Detalhes ou previsão de cronograma{" "}
                    <span className="font-normal text-slate-400">(opcional)</span>
                  </label>
                  <textarea
                    id="quote-details"
                    name="details"
                    rows={3}
                    placeholder="Ex: Área aproximada de lajes, número de pavimentos ou previsão de início da montagem..."
                    value={formData.details}
                    onChange={handleChange}
                    className="mt-1.5 block w-full rounded-xl border border-surface-border bg-surface-concrete/50 px-4 py-3 text-sm text-ink-heading placeholder:text-slate-400 focus:border-brand-cyan focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-cyan/20"
                  />
                </div>

                {/* Ciência LGPD */}
                <div className="flex items-start gap-3 pt-1">
                  <input
                    id="quote-privacy"
                    type="checkbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => {
                      setAcceptedPrivacy(e.target.checked);
                      setErrorMessage(null);
                    }}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-surface-border text-brand-cyan focus:ring-2 focus:ring-brand-cyan"
                  />
                  <label
                    htmlFor="quote-privacy"
                    className="text-xs leading-relaxed text-ink-body"
                  >
                    Estou ciente de que os dados informados serão utilizados
                    exclusivamente para atendimento da minha solicitação de
                    orçamento, conforme a{" "}
                    <Link
                      href="/privacidade"
                      className="font-semibold text-brand-cyan underline hover:text-brand-cyan-hover"
                    >
                      Política de Privacidade e LGPD
                    </Link>
                    . <span className="text-brand-cyan">*</span>
                  </label>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="group flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-lg hover:shadow-whatsapp/30 focus-visible:shadow-lg focus-visible:shadow-whatsapp/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Enviar Solicitação via WhatsApp</span>
                  <Send className="h-4 w-4 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5" aria-hidden="true" />
                </button>

                <p className="text-center text-xs text-slate-500">
                  Ao enviar, o WhatsApp abrirá com o resumo técnico pronto para
                  atendimento imediato. Você também poderá anexar as pranchas em
                  PDF/DWG na conversa ou por e-mail.
                </p>
              </form>

              {/* Estado de Confirmação Inline + Fallback E-mail */}
              {submittedPayload && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm text-emerald-950">
                      <p className="font-bold">
                        Mensagem gerada! Continue o envio na janela do WhatsApp.
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <a
                          href={buildWhatsAppUrl(
                            formatQuoteMessage(submittedPayload)
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-emerald-700 underline hover:text-emerald-900"
                        >
                          Reabrir WhatsApp
                        </a>
                        <a
                          href={buildQuoteMailtoUrl(submittedPayload)}
                          className="font-semibold text-brand-cyan underline hover:text-brand-cyan-hover"
                        >
                          Ou enviar esses dados por E-mail
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
