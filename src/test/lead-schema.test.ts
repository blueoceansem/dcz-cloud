import { describe, expect, it } from "vitest";

import { leadSchema } from "@/lib/lead-schema";

const valid = {
  name: "Maria Souza",
  whatsapp: "(51) 99999-0000",
  company: "Acme Tecnologia",
  systemStage: "Sim, já está em uso.",
  hasCnpj: "Sim.",
  investmentRange: "De R$ 5 mil a R$ 15 mil.",
};

describe("lead form rules", () => {
  it("accepts a complete answer", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a WhatsApp number without enough digits", () => {
    expect(leadSchema.safeParse({ ...valid, whatsapp: "9999-000" }).success).toBe(false);
  });

  it("rejects an answer that is not one of the listed options", () => {
    expect(leadSchema.safeParse({ ...valid, investmentRange: "R$ 1 milhão" }).success).toBe(false);
  });

  it("requires every question to be answered", () => {
    const { hasCnpj: _omit, ...rest } = valid;
    expect(leadSchema.safeParse(rest).success).toBe(false);
  });
});
