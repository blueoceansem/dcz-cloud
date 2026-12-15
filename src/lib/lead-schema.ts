import { z } from "zod";

// Option labels are the exact copy shown in the form; the stored value is the label itself
// so the owner reads submissions without a lookup table.
export const SYSTEM_STAGE_OPTIONS = [
  "Sim, já está em uso.",
  "Está pronto, mas ainda não foi lançado.",
  "Ainda está em desenvolvimento.",
] as const;

export const HAS_CNPJ_OPTIONS = ["Sim.", "Não."] as const;

export const INVESTMENT_OPTIONS = [
  "Até R$ 5 mil.",
  "De R$ 5 mil a R$ 15 mil.",
  "Acima de R$ 15 mil.",
  "Ainda não sei.",
] as const;

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome.").max(120),
  whatsapp: z
    .string()
    .trim()
    .max(30)
    .refine((v) => {
      const digits = v.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 13;
    }, "Informe um WhatsApp válido com DDD."),
  company: z.string().trim().min(2, "Informe o nome da empresa.").max(160),
  systemStage: z.enum(SYSTEM_STAGE_OPTIONS, { message: "Escolha uma opção." }),
  hasCnpj: z.enum(HAS_CNPJ_OPTIONS, { message: "Escolha uma opção." }),
  investmentRange: z.enum(INVESTMENT_OPTIONS, { message: "Escolha uma opção." }),
  // Honeypot: people never see or fill it.
  website: z.string().max(200).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
