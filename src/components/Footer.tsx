import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { company } from "@/config/company";
import { NAV_ITEMS } from "@/data/content";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { InstagramIcon } from "@/components/icons/BrandIcons";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasCrea = company.creaRegistration.trim().length > 0;

  return (
    <footer className="bg-petrol-darker text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna 1 — Marca & Institucional */}
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              aria-label={`${company.brandName} — Início`}
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-sm"
            >
              <BrandLogo variant="footer" />
            </a>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300 text-left text-pretty">
              Engenharia especializada em{" "}
              <strong className="font-semibold text-white">
                execução de protensão
              </strong>
              , atuando em obras residenciais, comerciais e industriais no
              Nordeste com rigor técnico, segurança e eficiência em canteiro.
            </p>

            <div className="mt-6">
              <a
                href={company.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:border-brand-cyan hover:bg-brand-cyan/15 focus-visible:border-brand-cyan focus-visible:bg-brand-cyan/15 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <InstagramIcon className="h-4 w-4 text-brand-cyan" />
                <span>{company.instagramHandle}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Coluna 2 — Navegação Rápida */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Navegação Rápida
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#inicio"
                  className="inline-block py-1 text-slate-300 transition-all duration-200 hover:text-brand-cyan focus-visible:text-brand-cyan motion-safe:hover:translate-x-1 motion-safe:focus-visible:translate-x-1"
                >
                  Início
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 text-slate-300 transition-all duration-200 hover:text-brand-cyan focus-visible:text-brand-cyan motion-safe:hover:translate-x-1 motion-safe:focus-visible:translate-x-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3 — Dados Corporativos & Contato */}
          <div className="lg:col-span-4">
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Dados Corporativos &amp; Contato
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Razão Social &amp; CNPJ
                </dt>
                <dd className="mt-0.5 font-medium text-white">
                  {company.legalName} — CNPJ {company.cnpj}
                </dd>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-brand-cyan mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Registro Profissional</dt>
                  <dd className="text-slate-200 font-medium">
                    {hasCrea
                      ? `Registro CREA: ${company.creaRegistration}`
                      : "Conformidade técnica CREA, ABNT e NRs"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-cyan mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Endereço</dt>
                  <dd>
                    <a
                      href={company.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 hover:text-brand-cyan focus-visible:text-brand-cyan transition-colors inline-flex items-start gap-1"
                    >
                      <span>{company.address}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 mt-1 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-brand-cyan"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Telefone / WhatsApp</dt>
                  <dd>
                    <a
                      href={`tel:+${company.whatsappNumber}`}
                      className="text-slate-300 hover:text-brand-cyan focus-visible:text-brand-cyan transition-colors"
                    >
                      {company.whatsappDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-cyan"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">E-mail</dt>
                  <dd>
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-300 hover:text-brand-cyan focus-visible:text-brand-cyan transition-colors"
                    >
                      {company.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-brand-cyan"
                  aria-hidden="true"
                />
                <div>
                  <dt className="sr-only">Horário de atendimento</dt>
                  <dd className="text-slate-300">{company.businessHours}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Barra de Direitos Autorais e Privacidade */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col items-center justify-between gap-3 sm:flex-row text-xs text-slate-400">
          <p>
            © {currentYear} {company.legalName}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              href="/privacidade"
              className="text-slate-300 underline-offset-4 hover:text-brand-cyan hover:underline focus-visible:text-brand-cyan focus-visible:underline transition-colors"
            >
              Política de Privacidade &amp; LGPD
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              •
            </span>
            <span>Recife • Pernambuco • Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
