import React from "react";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

export function FloatingWhatsAppButton() {
  const whatsappHref = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <div className="fixed bottom-5 right-5 z-30 hidden sm:block">
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Solicitar orçamento no WhatsApp"
        className="group relative flex min-h-[56px] items-center gap-2.5 rounded-full bg-whatsapp px-4 sm:px-5 py-3.5 text-white shadow-xl shadow-black/25 transition-all duration-200 ease-out hover:bg-whatsapp-hover focus-visible:bg-whatsapp-hover motion-safe:hover:scale-[1.04] motion-safe:focus-visible:scale-[1.04] motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
      >
        {/* Pulso sutil (desativado automaticamente em prefers-reduced-motion pelo CSS global) */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5"
        >
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
        </span>

        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        <span className="hidden sm:inline font-heading text-sm font-bold tracking-tight">
          Orçamento Rápido
        </span>
      </a>
    </div>
  );
}
