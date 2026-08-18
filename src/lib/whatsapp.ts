import { WHATSAPP_NUMBER } from "./constants";

/**
 * Monta um deep link seguro para o WhatsApp.
 *
 * Segurança (PRD §5.1):
 * - O destino é FIXO (WHATSAPP_NUMBER). O usuário só controla o texto, nunca o número.
 * - `encodeURIComponent` escapa 100% do input antes de entrar na URL, evitando
 *   quebra de query string / injeção de parâmetros.
 * - Nada é armazenado nem enviado a um backend.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Monta a mensagem padrão a partir dos campos (já validados) do formulário. */
export function buildLeadMessage(data: {
  name: string;
  contact: string;
  message: string;
}): string {
  return [
    `Olá! Meu nome é ${data.name}.`,
    ``,
    data.message,
    ``,
    `Contato: ${data.contact}`,
  ].join("\n");
}

/** Abre o WhatsApp em nova aba sem vazar window.opener (PRD §5.2). */
export function openWhatsApp(message?: string): void {
  window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
