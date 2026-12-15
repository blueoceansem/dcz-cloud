import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Building2, CheckCircle2, Loader2, MessageCircle, User } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import {
  HAS_CNPJ_OPTIONS,
  INVESTMENT_OPTIONS,
  SYSTEM_STAGE_OPTIONS,
  leadSchema,
} from "@/lib/lead-schema";
import { submitLead } from "@/lib/leads.functions";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<string, string>>;

function formatWhatsapp(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function TextField({
  id,
  label,
  icon,
  error,
  ...props
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error: string | undefined;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-primary">
          {icon}
        </span>
        <input
          id={id}
          name={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            "h-12 w-full rounded-lg border border-input bg-mist/60 pr-4 pl-11 text-sm text-navy outline-hidden transition-all placeholder:text-muted-foreground/70 focus:border-cyan focus:bg-card focus:ring-3 focus:ring-cyan/25",
            error && "border-destructive",
          )}
          {...props}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ChoiceGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  columns,
}: {
  name: string;
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error: string | undefined;
  columns?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-navy">{legend}</legend>
      <div className={cn("grid gap-2", columns && "grid-cols-2")}>
        {options.map((opt) => {
          const checked = value === opt;
          return (
            <label
              key={opt}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-all has-focus-visible:ring-3 has-focus-visible:ring-cyan/30",
                checked
                  ? "border-primary bg-accent text-navy shadow-xs"
                  : "border-input bg-card text-foreground hover:border-cyan hover:bg-mist",
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt}
                checked={checked}
                onChange={() => onChange(opt)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  checked ? "border-primary bg-primary" : "border-input bg-card",
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full bg-card transition-transform", checked ? "scale-100" : "scale-0")} />
              </span>
              <span className="min-w-0">{opt}</span>
            </label>
          );
        })}
      </div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </fieldset>
  );
}

export function LeadForm() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [company, setCompany] = useState("");
  const [systemStage, setSystemStage] = useState("");
  const [hasCnpj, setHasCnpj] = useState("");
  const [investmentRange, setInvestmentRange] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const send = useServerFn(submitLead);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) setDone(true);
      else toast.error("Não foi possível enviar suas respostas. Tente novamente.");
    },
    onError: () => toast.error("Não foi possível enviar suas respostas. Tente novamente."),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = leadSchema.safeParse({
      name,
      whatsapp,
      company,
      systemStage,
      hasCnpj,
      investmentRange,
      ...(website ? { website } : {}),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  return (
    <div id="formulario" className="relative scroll-mt-24">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-brand-gradient opacity-20 blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-float">
        <div aria-hidden="true" className="h-1.5 w-full bg-brand-gradient" />
        {done ? (
          <div role="status" className="flex flex-col items-center px-8 py-20 text-center">
            <span className="relative mb-6 flex h-16 w-16 items-center justify-center">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-mint/50" />
              <CheckCircle2 className="relative h-16 w-16 text-mint" strokeWidth={1.5} />
            </span>
            <h2 className="text-2xl font-semibold text-navy">Respostas enviadas</h2>
            <p className="mt-2 text-sm text-foreground">Obrigado, {name.split(" ")[0]}.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="space-y-5 p-6 sm:p-8">
            <div>
              <h2 className="text-xl leading-snug font-semibold text-navy sm:text-2xl">
                Vamos entender o que sua empresa precisa?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                Responda algumas perguntas rápidas para que nosso especialista entenda seu cenário e
                possa apresentar a melhor solução.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                id="name"
                label="Nome"
                icon={<User className="h-4 w-4" />}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={120}
                error={errors["name"]}
              />
              <TextField
                id="whatsapp"
                label="WhatsApp"
                icon={<MessageCircle className="h-4 w-4" />}
                value={whatsapp}
                onChange={(e) => setWhatsapp(formatWhatsapp(e.target.value))}
                inputMode="tel"
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                error={errors["whatsapp"]}
              />
            </div>
            <TextField
              id="company"
              label="Empresa"
              icon={<Building2 className="h-4 w-4" />}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              autoComplete="organization"
              maxLength={160}
              error={errors["company"]}
            />

            <ChoiceGroup
              name="systemStage"
              legend="Seu sistema já tem clientes ou usuários?"
              options={SYSTEM_STAGE_OPTIONS}
              value={systemStage}
              onChange={setSystemStage}
              error={errors["systemStage"]}
            />
            <ChoiceGroup
              name="hasCnpj"
              legend="Sua empresa tem CNPJ?"
              options={HAS_CNPJ_OPTIONS}
              value={hasCnpj}
              onChange={setHasCnpj}
              error={errors["hasCnpj"]}
              columns
            />
            <ChoiceGroup
              name="investmentRange"
              legend="Quanto você pretende investir na estrutura do seu sistema?"
              options={INVESTMENT_OPTIONS}
              value={investmentRange}
              onChange={setInvestmentRange}
              error={errors["investmentRange"]}
              columns
            />

            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="group flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:translate-y-0 disabled:opacity-70"
            >
              {mutation.isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
              Quero falar com um especialista
              {mutation.isPending ? null : (
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
