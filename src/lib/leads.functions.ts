import { createServerFn } from "@tanstack/react-start";

import { leadSchema } from "./lead-schema";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d) => leadSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const isBot = Boolean(data.website);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("lead_submissions").insert({
      id,
      name: data.name,
      whatsapp: data.whatsapp,
      company: data.company,
      system_stage: data.systemStage,
      has_cnpj: data.hasCnpj,
      investment_range: data.investmentRange,
      flagged_as_bot: isBot,
    });
    if (error) {
      console.error("lead_submissions insert failed", error.message);
      return { ok: false as const };
    }
    if (isBot) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "Novo contato pelo formulário da LP DCZ",
        text: [
          `Nome: ${data.name}`,
          `WhatsApp: ${data.whatsapp}`,
          `Empresa: ${data.company}`,
          "",
          `Seu sistema já tem clientes ou usuários? ${data.systemStage}`,
          `Sua empresa tem CNPJ? ${data.hasCnpj}`,
          `Quanto pretende investir na estrutura do sistema? ${data.investmentRange}`,
        ].join("\n"),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `lead-${id}` },
    );
    return { ok: true as const };
  });
