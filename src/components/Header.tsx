"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/content";
import { company } from "@/config/company";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerPanelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const skipFocusRestoreRef = useRef(false);

  useFocusTrap(drawerPanelRef, drawerOpen, closeButtonRef, skipFocusRestoreRef);

  // Fecha o drawer ao seguir um link interno: o foco acompanha a navegação
  // em vez de voltar para o botão do menu.
  const closeDrawerFromLink = () => {
    skipFocusRestoreRef.current = true;
    setDrawerOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const whatsappHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-surface-border"
            : "bg-white border-b border-surface-border/80"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Esquerda */}
          <a
            href="#inicio"
            aria-label={`${company.brandName} — Voltar ao início`}
            className="inline-flex items-center py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
          >
            <BrandLogo variant="header" />
          </a>

          {/* Navegação Desktop Centro */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-ink-body hover:text-brand-cyan hover:bg-brand-cyan-soft focus-visible:text-brand-cyan focus-visible:bg-brand-cyan-soft transition-colors duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop Direita */}
          <div className="hidden lg:flex items-center">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-lg hover:shadow-whatsapp/30 focus-visible:shadow-lg focus-visible:shadow-whatsapp/30 motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Orçamento via WhatsApp</span>
            </a>
          </div>

          {/* Ações Mobile Compactas */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar orçamento via WhatsApp"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl bg-whatsapp text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-md motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Abrir menu de navegação"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-surface-border bg-surface-concrete text-ink-heading transition-all duration-200 ease-out hover:bg-slate-200/70 hover:border-slate-300 focus-visible:bg-slate-200/70 motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Mobile Drawer */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        inert={!drawerOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 bg-petrol-deep/70 backdrop-blur-sm"
        />

        {/* Painel Lateral */}
        <div
          ref={drawerPanelRef}
          className={`fixed inset-y-0 right-0 flex w-full max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-20 items-center justify-between border-b border-surface-border px-5">
            <a
              href="#inicio"
              onClick={closeDrawerFromLink}
              aria-label={`${company.brandName} — Voltar ao início`}
              className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <BrandLogo variant="header" />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fechar menu de navegação"
              className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl text-ink-heading transition-all duration-200 ease-out hover:bg-surface-concrete hover:text-brand-cyan focus-visible:bg-surface-concrete focus-visible:text-brand-cyan motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav
            aria-label="Menu mobile"
            className="flex-1 overflow-y-auto px-4 py-6"
          >
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeDrawerFromLink}
                    className="group flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 font-heading text-base font-semibold text-ink-heading transition-colors hover:bg-brand-cyan-soft hover:text-brand-cyan focus-visible:bg-brand-cyan-soft focus-visible:text-brand-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all duration-200 group-hover:text-brand-cyan group-focus-visible:text-brand-cyan motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-surface-border bg-surface-concrete p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan">
                Atendimento B2B Regional
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-body text-justify hyphens-auto">
                Execução especializada de protensão em PE, PB, AL e RN.
              </p>
            </div>
          </nav>

          <div className="border-t border-surface-border p-4 space-y-2.5 bg-surface-concrete/50">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover hover:shadow-lg hover:shadow-whatsapp/30 focus-visible:shadow-lg focus-visible:shadow-whatsapp/30 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>Orçamento via WhatsApp</span>
            </a>
            <p className="text-center text-[11px] text-ink-body">
              {company.businessHours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
