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
