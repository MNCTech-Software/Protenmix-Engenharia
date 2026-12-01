"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MapPin,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import {
  FEATURED_WORK,
  APPLICATION_SHOWCASE,
  type GalleryPhoto,
} from "@/data/content";
import { company } from "@/config/company";
import { InstagramIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";
import { withBasePath } from "@/lib/assets";
import { useFocusTrap } from "@/hooks/useFocusTrap";

export function FeaturedWorkSection() {
  const allModalPhotos: readonly GalleryPhoto[] = [
    ...FEATURED_WORK.photos,
    ...APPLICATION_SHOWCASE,
  ];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxPanelRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  // Ao abrir: foco no botão "Fechar"; Tab fica preso no modal;
  // ao fechar: o foco volta para a miniatura que abriu a galeria.
  useFocusTrap(lightboxPanelRef, lightboxIndex !== null, lightboxCloseRef);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % allModalPhotos.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + allModalPhotos.length) % allModalPhotos.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, allModalPhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? allModalPhotos[lightboxIndex] : null;

  return (
    <section
      id="obras"
      aria-labelledby="heading-obras"
      className="scroll-mt-20 bg-surface-white py-16 sm:py-24 border-b border-surface-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
              <span className="h-px w-6 bg-brand-cyan" aria-hidden="true" />
              <span>Portfólio Real em Campo</span>
            </div>
            <h2
              id="heading-obras"
              className="mt-3 text-2xl font-extrabold tracking-tight text-ink-heading sm:text-3xl lg:text-4xl"
            >
              Obra em Destaque &amp; Aplicações
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-body sm:text-lg">
              Registros reais da equipe Protenmix em canteiro de obras: montagem
              limpa, traçado preciso e cumprimento rigoroso do projeto
              estrutural.
            </p>
          </div>
        </Reveal>

        {/* Card Principal — Galeria de Arte Maraçani França (Piedade - Jaboatão dos Guararapes) */}
        <Reveal delayMs={80} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface-concrete p-6 sm:p-8 shadow-card">
            <div className="flex flex-col justify-between gap-6 border-b border-surface-border pb-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand-cyan">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{FEATURED_WORK.location}</span>
                </div>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-ink-heading">
                  {FEATURED_WORK.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-ink-body">
                  <strong className="font-semibold text-ink-heading">
                    Escopo executado:
                  </strong>{" "}
                  {FEATURED_WORK.scope}
                </p>
              </div>

              {/* Badges Técnicas */}
              <div className="flex flex-wrap gap-2">
                {FEATURED_WORK.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-cyan/25 bg-white px-3 py-1.5 text-xs font-bold text-ink-heading shadow-sm"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-brand-cyan"
                      aria-hidden="true"
                    />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* As 2 Fotos Reais da Obra Galeria de Arte Maraçani França */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {FEATURED_WORK.photos.map((photo, index) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Ampliar foto ${index + 1} da obra ${FEATURED_WORK.title}`}
                  className="group relative overflow-hidden rounded-xl border border-surface-border bg-petrol-deep aspect-[16/9] text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2"
                >
                  <img
                    src={withBasePath(photo.src)}
                    alt={photo.alt}
                    width={1024}
                    height={575}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1F2A]/90 via-[#0B1F2A]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95 group-focus-visible:opacity-95"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#0B1F2A]/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-sky-200 backdrop-blur-sm border border-white/10">
                    {photo.tag}
                  </span>
                  <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F2A]/75 text-white backdrop-blur-sm transition-colors group-hover:bg-brand-cyan group-focus-visible:bg-brand-cyan">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                    <p className="text-xs sm:text-sm font-medium leading-snug text-slate-100">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Outras Obras & Tipologias Atendidas (Casas com Protensão, Piso Industrial, Comparativo Viga) */}
        <Reveal delayMs={120} className="mt-10">
          <div className="mb-6 mt-12 border-t border-surface-border pt-10 flex items-center justify-between">
            <h3 className="text-lg sm:text-xl font-extrabold text-ink-heading">
              Mais Tipologias e Soluções Executadas
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {APPLICATION_SHOWCASE.map((item, idx) => {
              const modalIndex = FEATURED_WORK.photos.length + idx;
              return (
                <article
                  key={item.src}
                  className="group flex flex-col overflow-hidden rounded-xl border border-surface-border bg-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-brand-cyan/40 has-[:focus-visible]:shadow-card-hover has-[:focus-visible]:border-brand-cyan/40"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(modalIndex)}
                    aria-label={`Ampliar imagem: ${item.title}`}
                    className="relative aspect-[16/9] w-full overflow-hidden bg-petrol-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                  >
                    <img
                      src={withBasePath(item.src)}
                      alt={item.alt}
                      width={837}
                      height={763}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-[#0B1F2A]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-200 backdrop-blur-sm border border-white/10">
                      {item.tag}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F2A]/85 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors group-hover:bg-brand-cyan group-focus-visible:bg-brand-cyan"><ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />Ampliar</span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-heading text-base font-bold text-ink-heading group-hover:text-brand-cyan transition-colors">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-body">
                      {item.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>

        {/* Chamada Instagram Portfólio */}
        <Reveal delayMs={160} className="mt-8">
          <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-surface-border bg-surface-concrete px-6 py-5 sm:flex-row">
            <p className="text-center sm:text-left text-sm sm:text-base text-ink-body">
              <strong className="font-bold text-ink-heading">
                Acompanhe nosso dia a dia em campo
              </strong>{" "}
              em Pernambuco e no Nordeste. Veja mais registros técnicos no nosso
              Instagram{" "}
              <span className="font-semibold text-brand-cyan">
                {company.instagramHandle}
              </span>
              .
            </p>

            <a
              href={company.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-ink-heading transition-all duration-200 ease-out hover:border-brand-cyan hover:text-brand-cyan hover:bg-brand-cyan-soft hover:shadow-md focus-visible:border-brand-cyan focus-visible:text-brand-cyan focus-visible:bg-brand-cyan-soft motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            >
              <InstagramIcon className="h-4 w-4 text-brand-cyan" />
              <span>Ver Instagram Oficial</span>
              <ExternalLink
                className="h-3.5 w-3.5 opacity-70"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Modal Lightbox Acessível */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada — ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07141C]/95 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            ref={lightboxPanelRef}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-petrol-darker shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Barra Superior Modal */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div>
                <p className="font-heading text-sm sm:text-base font-bold text-white">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-slate-400" aria-live="polite">
                  Imagem {lightboxIndex + 1} de {allModalPhotos.length} •{" "}
                  {activePhoto.tag}
                </p>
              </div>

              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar galeria"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-200 ease-out hover:bg-brand-cyan focus-visible:bg-brand-cyan motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Imagem Ampliada */}
            <div className="relative bg-black/50 flex items-center justify-center">
              <img
                src={withBasePath(activePhoto.src)}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + allModalPhotos.length) %
                      allModalPhotos.length
                  )
                }
                aria-label="Imagem anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#07141C]/80 text-white border border-white/15 hover:bg-brand-cyan hover:border-brand-cyan focus-visible:bg-brand-cyan focus-visible:border-brand-cyan transition-all duration-200 ease-out motion-safe:hover:scale-110 motion-safe:focus-visible:scale-110 motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % allModalPhotos.length)
                }
                aria-label="Próxima imagem"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#07141C]/80 text-white border border-white/15 hover:bg-brand-cyan hover:border-brand-cyan focus-visible:bg-brand-cyan focus-visible:border-brand-cyan transition-all duration-200 ease-out motion-safe:hover:scale-110 motion-safe:focus-visible:scale-110 motion-safe:active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Legenda */}
            <div className="border-t border-white/10 px-4 py-3.5 sm:px-6">
              <p className="text-xs sm:text-sm text-slate-200">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
