export interface FounderProfile {
  name: string;
  role: string;
  yearsOfExperience: string;
  obrasExperience: string;
}

export interface CompanyConfig {
  brandName: string;
  legalName: string;
  cnpj: string;
  creaRegistration: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  address: string;
  googleMapsUrl: string;
  businessHours: string;
  serviceRegions: readonly string[];
  serviceStatesShort: readonly string[];
  siteUrl: string;
  founder: FounderProfile;
}

export const company: CompanyConfig = {
  brandName: "Protenmix Engenharia",
  legalName: "Protenmix Engenharia Ltda",
  cnpj: "29.550.417/1000-00", // TODO: Verificar CNPJ oficial antes do lançamento em produção
  creaRegistration: "", // Se preenchido (ex: "CREA-PE 000000"), será exibido automaticamente no rodapé
  whatsappNumber: "5581999999999", // TODO: Substituir pelo novo número oficial do WhatsApp Comercial da Protenmix
  whatsappDisplay: "Em atualização",
  email: "protenmix@protenmix.com.br",
  instagramHandle: "@protenmix.engenharia",
  instagramUrl: "https://www.instagram.com/protenmix.engenharia/",
  address: "Rua Teles Júnior, 472 - Rosarinho, Recife - PE, CEP 52.050-040",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Teles+J%C3%BAnior%2C+472+-+Rosarinho%2C+Recife+-+PE%2C+52050-040",
  businessHours: "Segunda a Sexta, das 8h às 18h",
  serviceRegions: [
    "Pernambuco",
    "Paraíba",
    "Alagoas",
    "Rio Grande do Norte",
  ],
  serviceStatesShort: ["PE", "PB", "AL", "RN"],
  siteUrl: "https://www.protenmix.com.br",
  founder: {
    name: "Eng. Eligio",
    role: "Engenheiro Fundador",
    yearsOfExperience: "+20",
    obrasExperience: "+50",
  },
};
