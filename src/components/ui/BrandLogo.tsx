"use client";

import React, { useState } from "react";
import { company } from "@/config/company";
import { withBasePath } from "@/lib/assets";

interface BrandLogoProps {
  variant?: "header" | "footer";
  className?: string;
}

export function BrandLogo({
  variant = "header",
  className = "",
}: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  const heightClass =
    variant === "header" ? "h-10 sm:h-12 w-auto" : "h-10 sm:h-11 w-auto";

  if (!imageError) {
    return (
      <img
        src={withBasePath("/images/logo-protenmix.png")}
        alt={`${company.brandName} — Especialistas em Protensão`}
        width={205}
        height={60}
        decoding="async"
        onError={() => setImageError(true)}
        className={`${heightClass} object-contain ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-xl font-extrabold italic tracking-tight text-ink-heading">
          Proten<span className="text-brand-cyan">Mix</span>
        </span>
        <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.26em] text-ink-body">
          Engenharia
        </span>
      </span>
    </span>
  );
}
