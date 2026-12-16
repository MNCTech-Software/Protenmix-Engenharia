import React from "react";
import { company } from "@/config/company";
import { SERVICES_LIST } from "@/data/content";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${company.siteUrl}/#organization`,
    name: company.brandName,
    legalName: company.legalName,
    url: company.siteUrl,
    logo: `${company.siteUrl}/images/logo-protenmix.png`,
    image: `${company.siteUrl}/images/hero-protensao.jpg`,
    description:
      "Empresa de engenharia civil B2B especializada exclusivamente na execução de serviços de protensão não aderente com cordoalhas engraxadas em Recife e no Nordeste (PE, PB, AL e RN).",
    telephone: `+${company.whatsappNumber}`,
    email: company.email,
    taxID: company.cnpj,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua Teles Júnior, 472 - Rosarinho",
      addressLocality: "Recife",
      addressRegion: "PE",
      postalCode: "52050-040",
      addressCountry: "BR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -8.0336,
      longitude: -34.8986,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: company.serviceRegions.map((stateName) => ({
      "@type": "State",
      name: stateName,
      containedInPlace: {
        "@type": "Country",
        name: "Brasil",
      },
    })),
    sameAs: [company.instagramUrl],
    knowsAbout: [
      "Execução de Protensão Não Aderente",
      "Concreto Protendido",
      "Cordoalhas Engraxadas em PEAD",
      "Lajes Protendidas",
      "Pisos Industriais Protendidos",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de Execução de Protensão Não Aderente",
      itemListElement: SERVICES_LIST.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: {
            "@id": `${company.siteUrl}/#organization`,
          },
          areaServed: company.serviceRegions.join(", "),
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
