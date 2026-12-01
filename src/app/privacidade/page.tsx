import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Cookie, Database, Mail, Scale } from "lucide-react";
import { company } from "@/config/company";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const metadata: Metadata = {
  title: `Política de Privacidade e LGPD | ${company.brandName}`,
  description: `Política de Privacidade, LGPD (Lei nº 13.709/2018), uso de cookies e cache do site institucional da ${company.legalName}.`,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    // Sem isso a página herdava o canonical da home e podia ser tratada como duplicata.
    canonical: "/privacidade/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-surface-concrete text-ink-body">
      {/* Cabeçalho simples com retorno */}
      <header className="sticky top-0 z-30 border-b border-surface-border bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            aria-label={`${company.brandName} — Voltar ao início`}
            className="inline-flex items-center rounded-lg py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <BrandLogo variant="header" />
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-surface-border bg-surface-concrete px-4 py-2 text-sm font-semibold text-ink-heading transition-all duration-200 ease-out hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan-soft focus-visible:border-brand-cyan focus-visible:text-brand-cyan focus-visible:bg-brand-cyan-soft motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar ao site</span>
          </Link>
        </div>
      </header>

      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="mx-auto max-w-4xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 focus:outline-none"
      >
        <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-10 shadow-card">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Transparência &amp; Conformidade Legal</span>
          </div>

          <h1 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl">
            Política de Privacidade, Cookies e LGPD
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Última atualização: Novembro de 2026 • Em conformidade com a Lei
            Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD).
          </p>

          <div className="mt-8 space-y-8 text-sm sm:text-base leading-relaxed">
            {/* 1. Controlador */}
            <section>
              <h2 className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                1. Identificação do Controlador
              </h2>
              <p className="mt-2">
                Este site institucional é mantido pela{" "}
                <strong className="font-semibold text-ink-heading">
                  {company.legalName}
                </strong>
                , inscrita no CNPJ sob o nº{" "}
                <strong className="font-semibold text-ink-heading">
                  {company.cnpj}
                </strong>
                , com sede em {company.address}.
              </p>
            </section>

            {/* 2. Coleta e Tratamento */}
            <section>
              <div className="flex items-center gap-2">
                <Database
                  className="h-5 w-5 text-brand-cyan shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                  2. Quais Dados Tratamos e Para Qual Finalidade
                </h2>
              </div>
              <p className="mt-2">
                Este site é uma página institucional estática e{" "}
                <strong className="font-semibold text-ink-heading">
                  não possui banco de dados próprio
                </strong>{" "}
                nem armazena automaticamente informações pessoais dos visitantes
                durante a navegação.
              </p>
              <p className="mt-3">
                Os dados preenchidos voluntariamente no formulário de orçamento
                (nome, empresa/construtora, telefone/WhatsApp, e-mail, cidade da
                obra, tipo de obra e detalhes do projeto) são utilizados{" "}
                <strong className="font-semibold text-ink-heading">
                  exclusivamente
                </strong>{" "}
                para montar a mensagem de contato e encaminhar sua solicitação
                comercial via WhatsApp ou e-mail, com fundamento no{" "}
                <strong className="font-semibold text-ink-heading">
                  Art. 7º, inciso V da LGPD
                </strong>{" "}
                (execução de procedimentos preliminares relacionados a contrato
                a pedido do titular).
              </p>
              <p className="mt-3">
                Não vendemos, alugamos nem compartilhamos seus dados com
                terceiros para fins de publicidade ou listas comerciais.
              </p>
            </section>

            {/* 3. Cookies e Cache */}
            <section>
              <div className="flex items-center gap-2">
                <Cookie
                  className="h-5 w-5 text-brand-cyan shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                  3. Política de Cookies e Cache
                </h2>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="font-semibold text-ink-heading">
                    Cookies de rastreamento e publicidade:
                  </strong>{" "}
                  este site <strong>não utiliza</strong> cookies de analytics,
                  pixels de rastreamento, publicidade comportamental ou
                  armazenamento local (<code>localStorage</code> /{" "}
                  <code>sessionStorage</code>) para identificar visitantes.
                </li>
                <li>
                  <strong className="font-semibold text-ink-heading">
                    Cache técnico do navegador:
                  </strong>{" "}
                  arquivos estáticos (imagens, folhas de estilo e fontes) podem
                  ser armazenados temporariamente no cache padrão do seu
                  navegador e da rede de entrega de conteúdo (CDN) apenas para
                  melhorar a velocidade de carregamento, sem conter dados
                  pessoais.
                </li>
                <li>
                  <strong className="font-semibold text-ink-heading">
                    Links externos:
                  </strong>{" "}
                  ao clicar voluntariamente em links para serviços de terceiros
                  (como WhatsApp, Instagram ou Google Maps), o tratamento de
                  dados e eventuais cookies passam a ser regidos pelas políticas
                  de privacidade das respectivas plataformas.
                </li>
              </ul>
            </section>

            {/* 4. Direitos do Titular */}
            <section>
              <div className="flex items-center gap-2">
                <Scale
                  className="h-5 w-5 text-brand-cyan shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                  4. Direitos do Titular de Dados (Art. 18 da LGPD)
                </h2>
              </div>
              <p className="mt-2">
                Caso você tenha enviado seus dados por WhatsApp ou e-mail para
                orçamento ou atendimento, você pode solicitar a qualquer
                momento:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Confirmação da existência de tratamento e acesso aos dados;</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
                <li>
                  Eliminação ou bloqueio de dados pessoais desnecessários ou
                  excessivos, ressalvadas as hipóteses legais de guarda
                  obrigatória (como obrigações fiscais, contratuais ou
                  regulatórias de engenharia).
                </li>
              </ul>
            </section>

            {/* 5. Isenção técnica e Propriedade Intelectual */}
            <section>
              <h2 className="font-heading text-lg sm:text-xl font-bold text-ink-heading">
                5. Informações Técnicas e Propriedade Intelectual
              </h2>
              <p className="mt-2">
                As descrições, imagens e informações técnicas exibidas neste
                site têm caráter meramente informativo e institucional. A
                execução de serviços de protensão depende sempre de avaliação
                comercial específica e de projeto estrutural elaborado por
                profissional legalmente habilitado.
              </p>
              <p className="mt-2">
                A marca, os textos e o layout deste site pertencem à{" "}
                {company.legalName} e são protegidos pela legislação de direitos
                autorais e propriedade industrial.
              </p>
            </section>

            {/* 6. Canal do Encarregado / Contato */}
            <section className="rounded-xl border border-brand-cyan/25 bg-surface-concrete p-5">
              <div className="flex items-center gap-2">
                <Mail
                  className="h-5 w-5 text-brand-cyan shrink-0"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-base sm:text-lg font-bold text-ink-heading">
                  6. Canal de Atendimento sobre Privacidade (LGPD)
                </h2>
              </div>
              <p className="mt-2 text-sm">
                Para dúvidas sobre esta Política de Privacidade ou para exercer
                qualquer direito previsto na LGPD, entre em contato pelo e-mail{" "}
                <a
                  href={`mailto:${company.email}?subject=${encodeURIComponent(
                    "Solicitação LGPD — Privacidade de Dados"
                  )}`}
                  className="font-semibold text-brand-cyan underline hover:text-brand-cyan-hover"
                >
                  {company.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
