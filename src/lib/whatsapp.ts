import { company } from "@/config/company";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Gostaria de solicitar um orçamento de execução de protensão para minha obra.";

/**
 * Constrói uma URL oficial wa.me com mensagem B2B codificada para conversão em 1 clique.
 */
export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const sanitizedPhone = company.whatsappNumber.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}

export interface QuoteRequestPayload {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  location: string;
  projectType: string;
  details?: string;
}

export function formatQuoteMessage(data: QuoteRequestPayload): string {
  const lines = [
    "Olá, equipe Protenmix Engenharia! Gostaria de solicitar um orçamento de execução de protensão:",
    "",
    `*Nome:* ${data.fullName.trim()}`,
    `*Empresa / Construtora:* ${data.companyName.trim()}`,
    `*Telefone / WhatsApp:* ${data.phone.trim()}`,
    `*E-mail:* ${data.email.trim()}`,
    `*Cidade / Estado da Obra:* ${data.location.trim()}`,
    `*Tipo de Obra:* ${data.projectType}`,
  ];

  if (data.details && data.details.trim().length > 0) {
    lines.push(`*Detalhes / Cronograma:* ${data.details.trim()}`);
  }

  return lines.join("\n");
}

export function buildQuoteMailtoUrl(data: QuoteRequestPayload): string {
  const subject = `Solicitação de Orçamento — Protensão (${data.companyName.trim()})`;
  const plainBody = formatQuoteMessage(data).replace(/\*/g, "");
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainBody)}`;
}
