import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MAP_HEIGHT, MAP_WIDTH, senegalRegions } from "./senegal-regions";

/**
 * Fond des Hero : la vraie carte du Sénégal, à peine visible, coupée par le bord.
 * Remplace les halos flous génériques par un motif qui n'appartient qu'à Haayo.
 */
export function HeroBackdrop({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      aria-hidden="true"
      className={cn("pointer-events-none absolute -z-10 h-auto", className)}
    >
      {senegalRegions.map((r) => (
        <path
          key={r.name}
          d={r.d}
          className="fill-navy-foreground/[0.035] stroke-navy-foreground/[0.09]"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Entrée du Hero en cascade : même courbe, 60 ms entre chaque élément. */
export function heroStep(index: number): CSSProperties {
  return { animationDelay: `${index * 60}ms` };
}

/** Petit libellé au-dessus du titre, sans pastille ni point décoratif. */
export function HeroLabel({ children }: { children: ReactNode }) {
  return (
    <p className="hero-in text-sm font-medium tracking-wide text-navy-foreground/60" style={heroStep(0)}>
      {children}
    </p>
  );
}

/**
 * Titre en deux tons, à la manière d'Apple : la première ligne affirme, la
 * seconde (atténuée) précise. Le rouge reste réservé à l'action principale.
 */
export function HeroTitle({ lead, rest }: { lead: string; rest: string }) {
  return (
    <h1
      className="hero-in mt-5 max-w-[14ch] text-[2.75rem] font-bold leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.5rem]"
      style={heroStep(1)}
    >
      {lead} <span className="text-navy-foreground/45">{rest}</span>
    </h1>
  );
}

/** Faits courts sur une ligne, séparés par un filet : informatifs, pas décoratifs. */
export function HeroFacts({ items, step = 4 }: { items: string[]; step?: number }) {
  return (
    <ul
      className="hero-in mt-12 flex max-w-[42rem] flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-3 border-t border-navy-foreground/10 pt-6 text-sm text-navy-foreground/60"
      style={heroStep(step)}
    >
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-6">
          {i > 0 && <span aria-hidden="true" className="h-3.5 w-px max-sm:hidden bg-navy-foreground/15" />}
          {item}
        </li>
      ))}
    </ul>
  );
}
