import { Cloud, Database, Gauge, Globe, Lock, Server, ShieldCheck, Zap } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Wavy section break. Colour comes from the text colour of the wrapper. */
export function Wave({ position, className }: { position: "top" | "bottom"; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 leading-none",
        position === "top" ? "-top-px rotate-180" : "-bottom-px",
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-10 w-full md:h-[84px]"
      >
        <path
          fill="currentColor"
          d="M0,46 C180,92 400,6 640,30 C880,54 1040,96 1240,58 C1340,40 1400,34 1440,40 L1440,90 L0,90 Z"
        />
      </svg>
    </div>
  );
}

const NODES: ReadonlyArray<readonly [number, number, number]> = [
  [60, 80, 3], [150, 30, 2], [230, 120, 4], [320, 60, 2.5], [400, 150, 3], [470, 40, 2],
  [540, 110, 3.5], [110, 190, 2.5], [200, 260, 3], [300, 210, 2], [380, 290, 4], [470, 230, 2.5],
  [560, 280, 3], [70, 330, 2], [160, 400, 3.5], [260, 360, 2.5], [340, 440, 3], [440, 380, 2],
  [530, 430, 3.5], [100, 500, 3], [220, 520, 2], [320, 560, 3], [420, 510, 2.5], [520, 570, 3],
];

const LINKS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 7], [7, 8], [2, 9], [8, 9], [9, 10],
  [4, 11], [10, 11], [11, 12], [6, 12], [7, 13], [13, 14], [8, 15], [14, 15], [15, 16],
  [10, 17], [16, 17], [17, 18], [12, 18], [14, 19], [19, 20], [20, 21], [16, 21], [21, 22],
  [18, 22], [22, 23], [2, 4], [9, 11], [15, 17],
];

/** Network constellation used behind the hero, in the spirit of the DCZ site. */
export function Constellation({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className={cn("pointer-events-none text-primary", className)}
      fill="none"
    >
      {LINKS.map(([a, b]) => {
        const p = NODES[a];
        const q = NODES[b];
        if (!p || !q) return null;
        return (
          <line
            key={`${a}-${b}`}
            x1={p[0]}
            y1={p[1]}
            x2={q[0]}
            y2={q[1]}
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        );
      })}
      {NODES.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="currentColor"
          className="animate-twinkle"
          style={{ animationDelay: `${(i % 7) * 0.45}s` }}
        />
      ))}
    </svg>
  );
}

function OrbitIcon({ angle, radius, children }: { angle: number; radius: number; children: ReactNode }) {
  const rad = (angle * Math.PI) / 180;
  const x = Math.round(Math.cos(rad) * radius * 100) / 100;
  const y = Math.round(Math.sin(rad) * radius * 100) / 100;
  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
    >
      {children}
    </div>
  );
}

const chip =
  "flex h-11 w-11 items-center justify-center rounded-full bg-card text-navy shadow-card ring-1 ring-border";

/** Animated orbit of infrastructure icons around a cloud core. Decorative only. */
export function CloudOrbit({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative h-[300px] w-[300px]", className)}>
      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cyan/60">
        <OrbitIcon angle={-90} radius={150}>
          <div className={cn(chip, "animate-spin-slow-reverse")}><Server className="h-5 w-5" /></div>
        </OrbitIcon>
        <OrbitIcon angle={30} radius={150}>
          <div className={cn(chip, "animate-spin-slow-reverse text-primary")}><ShieldCheck className="h-5 w-5" /></div>
        </OrbitIcon>
        <OrbitIcon angle={150} radius={150}>
          <div className={cn(chip, "animate-spin-slow-reverse text-magenta")}><Globe className="h-5 w-5" /></div>
        </OrbitIcon>
      </div>
      <div className="absolute inset-[52px] animate-spin-mid-reverse rounded-full border border-dashed border-primary/40">
        <OrbitIcon angle={-30} radius={98}>
          <div className={cn(chip, "h-9 w-9 animate-spin-mid text-primary")}><Database className="h-4 w-4" /></div>
        </OrbitIcon>
        <OrbitIcon angle={90} radius={98}>
          <div className={cn(chip, "h-9 w-9 animate-spin-mid")}><Gauge className="h-4 w-4" /></div>
        </OrbitIcon>
        <OrbitIcon angle={210} radius={98}>
          <div className={cn(chip, "h-9 w-9 animate-spin-mid text-magenta")}><Lock className="h-4 w-4" /></div>
        </OrbitIcon>
      </div>
      <div className="absolute inset-[104px] rounded-full border border-cyan/40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan/40" />
        <div className="relative flex h-[76px] w-[76px] items-center justify-center rounded-full bg-brand-gradient text-on-dark shadow-float">
          <Cloud className="h-9 w-9 animate-bob" strokeWidth={1.8} />
          <Zap className="absolute right-3 bottom-3 h-3.5 w-3.5 fill-current" />
        </div>
      </div>
    </div>
  );
}

/** Small animated accent that sits above section titles in place of an eyebrow label. */
export function TitleMark({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("mb-6 flex items-center gap-2", className)}>
      <span className="relative flex h-2.5 w-2.5">
        <span className={cn("absolute inset-0 animate-pulse-ring rounded-full", tone === "dark" ? "bg-cyan" : "bg-primary")} />
        <span className={cn("relative h-2.5 w-2.5 rounded-full", tone === "dark" ? "bg-cyan" : "bg-primary")} />
      </span>
      <span className="h-0.5 w-14 rounded-full bg-brand-gradient" />
    </div>
  );
}

/** Hand-drawn underline (as on the reference) that draws itself in. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className={cn("absolute -bottom-2 left-0 h-3 w-full text-cyan", className)}
      fill="none"
    >
      <path
        d="M3 9 C 60 2, 120 2, 160 6 S 250 12, 297 4"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="320"
        className="animate-draw"
      />
    </svg>
  );
}
