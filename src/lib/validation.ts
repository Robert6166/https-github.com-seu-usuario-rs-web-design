import { z } from "zod";

/**
 * Schema do formulário de lead (PRD §5.1).
 * Limites de tamanho evitam URL gigante no deep link do WhatsApp.
 */
export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome.")
    .max(80, "Nome muito longo."),
  contact: z
    .string()
    .trim()
    .min(5, "Informe um e-mail ou telefone para contato.")
    .max(120, "Contato muito longo."),
  message: z
    .string()
    .trim()
    .min(10, "Conte um pouco sobre o que você precisa.")
    .max(500, "Mensagem muito longa (máx. 500 caracteres)."),
  /** Honeypot: bots preenchem, humanos não veem. Deve ficar vazio. */
  website: z.string().max(0).optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;
