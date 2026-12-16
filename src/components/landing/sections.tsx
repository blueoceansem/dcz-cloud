import {
  ArrowRight,
  Award,
  BadgeCheck,
  CircleDollarSign,
  ClipboardList,
  Cloud,
  CloudCog,
  CloudUpload,
  FileCheck2,
  Gauge,
  HelpCircle,
  ImageIcon,
  Infinity as InfinityIcon,
  MessagesSquare,
  Receipt,
  Rocket,
  ShieldCheck,
  TrendingUp,
  TriangleAlert,
  UserCog,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import logo from "@/assets/dcz-logo.png.asset.json";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { CloudOrbit, Constellation, Squiggle, TitleMark, Wave } from "./decor";
import { LeadForm } from "./LeadForm";
import { Reveal } from "./Reveal";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";

function CtaLink({ children, variant = "primary" }: { children: string; variant?: "primary" | "light" }) {
  return (
    <a
      href="#formulario"
      className={cn(
        "group inline-flex h-13 items-center justify-center gap-2 rounded-lg px-7 text-base font-semibold transition-all hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-primary text-primary-foreground shadow-glow hover:brightness-110"
          : "bg-card text-primary shadow-float hover:bg-lavender",
      )}
    >
      {children}
      <ArrowRight className="h-5 w-5 animate-nudge" />
    </a>
  );
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-card shadow-xs">
      <div className={cn(container, "flex h-16 items-stretch justify-between")}>
        <a href="https://dcz.tec.br/" className="flex items-center" aria-label="Site oficial da DCZ">
          <img src={logo.url} alt="DCZ" width={380} height={224} className="h-11 w-auto" fetchPriority="high" />
        </a>
        <a
          href="#formulario"
          className="group flex items-center gap-2 bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:brightness-110 sm:px-6 sm:text-sm"
        >
          <span className="hidden sm:inline">Quero falar com um especialista</span>
          <span className="sm:hidden">Falar com um especialista</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-hero pt-16 text-background">
      <Constellation className="absolute -top-10 -right-24 h-[640px] w-[640px] opacity-70 md:-right-10" />
      <div aria-hidden="true" className="absolute top-40 -left-32 h-80 w-80 animate-blob rounded-full bg-cyan/20 blur-3xl" />
      <div aria-hidden="true" className="absolute right-0 bottom-10 h-96 w-96 animate-blob rounded-full bg-magenta/10 blur-3xl" />

      <div className={cn(container, "relative grid gap-12 pt-12 pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pt-20 lg:pb-40")}>
        <div className="text-foreground">
          <Reveal>
            <TitleMark />
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[2rem] leading-[1.15] font-light tracking-tight text-navy sm:text-5xl lg:text-[3.25rem]">
              Tenha especialistas cuidando da sua{" "}
              <span className="relative inline-block font-medium">
                infraestrutura cloud,
                <Squiggle />
              </span>{" "}
              <span className="font-semibold text-brand-gradient">
                enquanto sua empresa foca no crescimento.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-base leading-relaxed sm:text-lg">
              A DCZ gerencia, otimiza e mantém sua infraestrutura cloud para garantir mais
              segurança, estabilidade e eficiência, sem precisar montar uma equipe interna
              especializada.
            </p>
          </Reveal>
          <Reveal delay={280}>
            <p className="mt-7 inline-flex items-start gap-2.5 rounded-xl border border-border bg-card/80 px-4 py-3 text-sm font-medium text-navy shadow-card backdrop-blur-sm">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 animate-bob text-mint" />
              <span>Especialistas em infraestrutura cloud. Parceira AWS e Cloudflare.</span>
            </p>
          </Reveal>
          <Reveal delay={380} from="scale" className="mt-12 hidden justify-center lg:flex lg:justify-start lg:pl-10">
            <CloudOrbit />
          </Reveal>
        </div>

        <Reveal from="right" delay={200} className="text-foreground">
          <LeadForm />
        </Reveal>
      </div>
      <Wave position="bottom" />
    </section>
  );
}

const PROBLEMS: ReadonlyArray<{ icon: LucideIcon; text: string; anim: string }> = [
  { icon: Rocket, anim: "animate-bob", text: "Seu sistema está pronto, mas você não sabe como colocar no ar do jeito certo." },
  { icon: Gauge, anim: "animate-wiggle", text: "O site fica lento ou cai quando chega muita gente, justamente quando o marketing funciona." },
  { icon: Receipt, anim: "animate-bob", text: "A fatura da cloud sobe todo mês e ninguém sabe explicar por quê." },
  { icon: UserCog, anim: "animate-wiggle", text: "Alguém do time de desenvolvimento virou \"o responsável pelos servidores\" e deixou de focar no produto." },
  { icon: Wrench, anim: "animate-wiggle", text: "Ninguém na empresa sabe cuidar da parte técnica para manter tudo funcionando." },
];

export function Problem() {
  return (
    <section className="relative bg-background py-20 lg:py-28">
      <div className={cn(container, "grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal from="left">
            <div className="relative mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary">
              <span className="absolute inset-0 animate-pulse-ring rounded-2xl bg-primary/20" />
              <TriangleAlert className="relative h-8 w-8 animate-wiggle" />
            </div>
            <h2 className="text-3xl leading-tight font-light tracking-tight text-navy sm:text-[2.6rem]">
              Sua infraestrutura está trazendo{" "}
              <span className="font-semibold text-brand-gradient">mais problemas do que deveria?</span>
            </h2>
          </Reveal>
        </div>

        <ul className="space-y-4">
          {PROBLEMS.map((p, i) => (
            <li key={p.text}>
              <Reveal delay={i * 90} from="right">
                <div className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-1 hover:border-cyan sm:items-center sm:p-6">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-gradient transition-transform duration-300 group-hover:scale-y-100" />
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist text-navy ring-1 ring-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <p.icon className={cn("h-5 w-5", p.anim)} />
                  </span>
                  <p className="min-w-0 text-[0.95rem] leading-relaxed text-foreground sm:text-base">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div className={cn(container, "mt-14")}>
        <Reveal from="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-plum-gradient px-7 py-12 text-on-dark shadow-float sm:px-14 sm:py-16">
            <Cloud aria-hidden="true" className="absolute -right-16 -bottom-24 h-[420px] w-[420px] animate-float-slow text-cyan/15" strokeWidth={0.6} fill="currentColor" />
            <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-40" />
            <p className="relative max-w-3xl text-xl leading-relaxed font-light sm:text-[1.7rem] sm:leading-snug">
              Nada disso aparece apenas como um problema técnico. Aparece como clientes perdidos,
              custos elevados e oportunidades de crescimento desperdiçadas.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SERVICES: ReadonlyArray<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: CloudUpload, title: "Seu sistema no ar", text: "A DCZ publica seu sistema na nuvem, configura o ambiente e acompanha sua operação para manter tudo funcionando com segurança e estabilidade." },
  { icon: TrendingUp, title: "Pronto para crescer", text: "Infraestrutura escalável, cache, CDN e firewall para garantir que seus sistemas acompanhem o crescimento dos acessos e suportem grandes volumes de usuários." },
  { icon: CircleDollarSign, title: "Cloud no custo certo", text: "Analisamos o consumo da sua infraestrutura, identificamos desperdícios, ajustamos recursos e buscamos oportunidades para reduzir seus custos com cloud." },
];

export function Services() {
  return (
    <section className="relative overflow-hidden bg-break py-28 text-background lg:py-40">
      <Wave position="top" />
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-30" />
      <div aria-hidden="true" className="absolute -top-20 right-10 h-96 w-96 animate-blob rounded-full bg-magenta/25 blur-3xl" />
      <div className={cn(container, "relative text-on-dark")}>
        <Reveal>
          <TitleMark tone="dark" />
          <h2 className="max-w-3xl text-3xl leading-tight font-light tracking-tight sm:text-[2.6rem]">
            Sua infraestrutura cloud sob os cuidados de <span className="font-semibold">especialistas.</span>
          </h2>
          <div className="mt-8 h-px w-full bg-on-dark/20" />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 130}>
              <article className="glass-card group h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-2 hover:bg-on-dark/15">
                <span className="mb-8 flex h-13 w-13 items-center justify-center rounded-xl bg-card text-primary shadow-card">
                  <s.icon className="h-6 w-6 animate-bob" style={{ animationDelay: `${i * 0.4}s` }} />
                </span>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-on-dark/80">{s.text}</p>
                <span aria-hidden="true" className="mt-6 block h-0.5 w-10 rounded-full bg-cyan transition-all duration-300 group-hover:w-24" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave position="bottom" className="text-mist" />
    </section>
  );
}

const STEPS: ReadonlyArray<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: ClipboardList, title: "1. Conte sobre seu projeto", text: "Você responde algumas perguntas rápidas sobre sua empresa e seu sistema." },
  { icon: MessagesSquare, title: "2. Converse com um especialista", text: "Um especialista da DCZ entende sua estrutura atual, seus desafios técnicos e suas necessidades." },
  { icon: FileCheck2, title: "3. Receba uma proposta personalizada", text: "Você recebe uma proposta desenvolvida para a realidade da sua empresa, sem pacotes genéricos." },
];

export function Steps() {
  return (
    <section className="relative bg-mist py-20 lg:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-dots-soft opacity-50" />
      <div className={cn(container, "relative")}>
        <Reveal className="mx-auto max-w-3xl text-center">
          <TitleMark className="justify-center" />
          <h2 className="text-3xl leading-tight font-light tracking-tight text-navy sm:text-[2.6rem]">
            Do primeiro contato à proposta,{" "}
            <span className="relative inline-block font-semibold text-brand-gradient">
              em três passos.
              <Squiggle />
            </span>
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div aria-hidden="true" className="absolute top-10 right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-cyan md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 150}>
              <div className="relative flex h-full flex-col items-center text-center">
                <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-float ring-2 ring-cyan/50">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full ring-2 ring-cyan/40" style={{ animationDelay: `${i * 0.8}s` }} />
                  <s.icon className="h-8 w-8 animate-bob" style={{ animationDelay: `${i * 0.3}s` }} />
                </span>
                <div className="mt-7 h-full w-full rounded-2xl border border-border bg-card p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <h3 className="text-lg font-semibold text-navy">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <CtaLink>Quero falar com a DCZ</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}

const TECH: ReadonlyArray<{ icon: LucideIcon; title: string; text: string }> = [
  { icon: InfinityIcon, title: "DevOps as a Service", text: "Tenha um time especializado em infraestrutura e cloud sem precisar abrir novas vagas. Cuidamos de publicação, automação, escalabilidade e estabilidade dos seus sistemas." },
  { icon: CircleDollarSign, title: "Otimização de custos Cloud", text: "Analisamos o consumo real da infraestrutura, identificamos recursos ociosos, redimensionamos ambientes e buscamos oportunidades de economia." },
  { icon: ShieldCheck, title: "Performance e segurança", text: "Implementamos soluções de escalabilidade automática, cache, CDN e firewall para melhorar o desempenho e a segurança da sua operação." },
  { icon: CloudCog, title: "Migração para Cloud", text: "Avaliamos sua estrutura atual, planejamos a migração para a nuvem e acompanhamos sua operação depois da implementação." },
];

const CLOUD_PROVIDERS = [
  { name: "Amazon Web Services", logo: "aws.png" },
  { name: "Google Cloud Platform", logo: "google-cloud.png" },
  { name: "Microsoft Azure", logo: "azure.png" },
  { name: "Cloudflare", logo: "cloudflare.png" },
  { name: "DigitalOcean", logo: "digitalocean.png" },
  { name: "Oracle Cloud (OCI)", logo: "oracle.png" },
];

export function CloudEcosystem() {
  return (
    <section aria-labelledby="ecossistema-cloud" className="bg-background py-20 lg:py-28">
      <div className={cn(container, "grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16")}>
        <div>
          <p className="font-semibold text-primary">Ecossistema cloud</p>
          <h2
            id="ecossistema-cloud"
            className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-navy sm:text-[2.6rem]"
          >
            A melhor plataforma para cada desafio.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Arquitetura independente de fornecedor, com especialistas nas principais nuvens do mercado.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {CLOUD_PROVIDERS.map(({ name, logo }) => (
            <li key={name} className="flex min-w-0 flex-col items-center justify-center gap-4 bg-card px-3 py-6 text-center">
              <img
                src={`/cloud-logos/${logo}`}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-12 w-16 object-contain mix-blend-multiply"
              />
              <span className="text-sm font-semibold text-navy">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Tech() {
  return (
    <section className="relative overflow-hidden bg-background py-20 lg:py-28">
      <Wave position="top" className="text-mist" />
      <div className={cn(container, "relative grid gap-12 pt-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16")}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal from="left">
            <TitleMark />
            <h2 className="text-3xl leading-tight font-light tracking-tight text-navy sm:text-[2.6rem]">
              Se você é dev ou CTO,{" "}
              <span className="font-semibold text-brand-gradient">veja o que podemos assumir.</span>
            </h2>
          </Reveal>
          <Reveal from="left" delay={150}>
            <div className="relative mt-10 overflow-hidden rounded-2xl bg-plum-gradient p-7 text-on-dark shadow-float">
              <div aria-hidden="true" className="mb-5 flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-magenta" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
                <span className="h-2.5 w-2.5 animate-twinkle rounded-full bg-mint" />
              </div>
              <p className="text-base leading-relaxed font-light sm:text-lg">
                Seu time continua focado no desenvolvimento do produto. A DCZ assume a complexidade
                da infraestrutura.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {TECH.map((t, i) => (
            <Reveal key={t.title} delay={i * 110} className={cn(i % 2 === 1 && "sm:translate-y-8")}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-float">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
                <span className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-full text-primary ring-2 ring-cyan">
                  <span aria-hidden="true" className="absolute -inset-1.5 animate-spin-mid rounded-full border border-dashed border-primary/40" />
                  <t.icon className="h-6 w-6 animate-bob" style={{ animationDelay: `${i * 0.35}s` }} />
                </span>
                <h3 className="text-lg font-semibold text-navy">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{t.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY: ReadonlyArray<{ icon: LucideIcon; text: string }> = [
  { icon: Award, text: "Parceira AWS." },
  { icon: Cloud, text: "Parceira Cloudflare." },
  { icon: ShieldCheck, text: "Especialistas em gestão, otimização e infraestrutura cloud." },
];

export function Why() {
  return (
    <section className="relative mt-8 overflow-hidden bg-navy py-28 text-background lg:py-40">
      <Wave position="top" />
      <div aria-hidden="true" className="absolute inset-0 bg-grid-lines" />
      <div aria-hidden="true" className="absolute -right-40 -bottom-60 h-[640px] w-[640px] rounded-full border-[60px] border-on-dark/5" />
      <div className={cn(container, "relative grid gap-12 text-on-dark lg:grid-cols-[0.85fr_1.15fr] lg:gap-16")}>
        <Reveal from="left" className="lg:self-center">
          <TitleMark tone="dark" />
          <h2 className="text-3xl leading-tight font-light tracking-tight sm:text-[2.6rem]">
            Sua infraestrutura nas mãos de{" "}
            <span className="font-bold">quem entende de cloud.</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2">
          <Reveal className="border-on-dark/20 sm:border-r sm:border-b">
            <div className="relative h-full p-7">
              <span aria-hidden="true" className="absolute top-0 left-0 h-0.5 w-8 bg-cyan" />
              <p className="text-on-dark/80">
                <span className="block text-5xl font-extrabold tracking-tight text-on-dark">7 anos</span>
                <span className="mt-3 block text-sm leading-relaxed">
                  de experiência cuidando da infraestrutura cloud de empresas de tecnologia.
                </span>
              </p>
            </div>
          </Reveal>
          {WHY.map((w, i) => (
            <Reveal
              key={w.text}
              delay={(i + 1) * 110}
              className={cn("border-on-dark/20", i === 0 && "border-t sm:border-t-0 sm:border-b", i === 1 && "border-t sm:border-t-0 sm:border-r", i === 2 && "border-t sm:border-t-0")}
            >
              <div className="relative h-full p-7">
                <span aria-hidden="true" className="absolute top-0 left-0 h-0.5 w-8 bg-cyan" />
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-on-dark/10 ring-1 ring-on-dark/25">
                  <w.icon className="h-5 w-5 animate-bob text-cyan" style={{ animationDelay: `${i * 0.4}s` }} />
                </span>
                <p className="text-lg leading-snug font-semibold">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className={cn(container, "relative mt-14 text-on-dark")}>
        <Reveal>
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex h-20 items-center justify-center rounded-xl border border-dashed border-on-dark/30 text-on-dark/40">
                  <ImageIcon className="h-6 w-6 animate-twinkle" style={{ animationDelay: `${i * 0.6}s` }} />
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-on-dark/75">
              Espaço para logos e cases de clientes, mediante autorização da DCZ.
            </p>
          </div>
        </Reveal>
      </div>
      <Wave position="bottom" className="text-lavender" />
    </section>
  );
}

const FAQ: ReadonlyArray<{ q: string; a: string }> = [
  { q: "Preciso entender de servidores para contratar a DCZ?", a: "Não. Nossa equipe cuida de toda a parte técnica e explica cada etapa em uma linguagem simples, para que você entenda o que está sendo feito." },
  { q: "Vocês trabalham com qual nuvem?", a: "Trabalhamos com AWS, Azure e Google Cloud, além de outras soluções de infraestrutura. Somos parceiros AWS e Cloudflare." },
  { q: "Vocês substituem meu time de desenvolvimento?", a: "Não. Seu time continua focado no desenvolvimento do produto, enquanto a DCZ assume a gestão e a operação da infraestrutura cloud." },
  { q: "Quanto custa contratar a DCZ?", a: "O investimento depende do tamanho, da complexidade e das necessidades da sua infraestrutura. Após entender seu cenário, desenvolvemos uma proposta personalizada." },
  { q: "Meu sistema ainda é pequeno. Vocês atendem?", a: "Sim. Se seu sistema já possui clientes ou está próximo do lançamento, podemos avaliar sua estrutura e entender como ajudar." },
  { q: "Vocês conseguem assumir uma infraestrutura que já está funcionando?", a: "Sim. Avaliamos seu ambiente atual, identificamos oportunidades de melhoria e estruturamos um plano para assumir a gestão da sua infraestrutura." },
];

export function Faq() {
  return (
    <section className="relative bg-lavender py-20 lg:py-28">
      <div className={cn(container, "grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16")}>
        <Reveal from="left" className="lg:sticky lg:top-28 lg:self-start">
          <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-card text-primary shadow-card">
            <HelpCircle className="h-8 w-8 animate-wiggle" />
          </div>
          <h2 className="text-3xl leading-tight font-light tracking-tight text-navy sm:text-[2.6rem]">
            Dúvidas <span className="font-semibold text-brand-gradient">frequentes</span>
          </h2>
        </Reveal>

        <Accordion type="single" collapsible className="space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 70}>
              <AccordionItem
                value={f.q}
                className="overflow-hidden rounded-2xl border border-border bg-card px-6 shadow-card transition-colors data-[state=open]:border-cyan"
              >
                <AccordionTrigger className="gap-4 py-5 text-base font-semibold text-navy hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            </Reveal>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-cta py-28 text-lavender lg:py-36">
      <Wave position="top" />
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-40" />
      <Cloud aria-hidden="true" className="absolute top-10 -left-20 h-72 w-72 animate-float-slow text-on-dark/5" fill="currentColor" strokeWidth={0} />
      <Cloud aria-hidden="true" className="absolute -right-16 bottom-0 h-96 w-96 animate-float text-on-dark/5" fill="currentColor" strokeWidth={0} />
      <div className={cn(container, "relative text-center text-on-dark")}>
        <Reveal from="scale">
          <h2 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
            Sua empresa cresce. Sua infraestrutura precisa acompanhar.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-on-dark/85 sm:text-lg">
            Conte com especialistas para cuidar da sua cloud enquanto você concentra seus esforços
            no crescimento do negócio.
          </p>
          <div className="mt-10">
            <CtaLink variant="light">Quero falar com a DCZ</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy py-10 text-on-dark">
      <div className={cn(container, "flex flex-col items-center justify-between gap-5 sm:flex-row")}>
        <a href="https://dcz.tec.br/" className="rounded-xl bg-card px-4 py-2">
          <img src={logo.url} alt="DCZ" width={380} height={224} loading="lazy" className="h-9 w-auto" />
        </a>
        <p className="text-sm text-on-dark/70">© 2026 DCZ. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
