import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { MAP_HEIGHT, MAP_WIDTH, senegalCities, senegalRegions } from "./senegal-regions";

/** Ville de départ des routes dessinées. */
const HUB = "Dakar";

/** Villes dont le nom est affiché ; les autres restent un point, pour ne pas surcharger. */
const LABELLED = new Set([
  "Dakar",
  "Saint-Louis",
  "Touba",
  "Kaolack",
  "Tambacounda",
  "Ziguinchor",
  "Matam",
  "Kédougou",
  "Kolda",
]);

/** Noms à placer à gauche de leur point (bord est de la carte). */
const LABEL_LEFT = new Set(["Dakar", "Kédougou", "Matam"]);

/** Noms des régions avec leurs accents (la source n'en a pas). */
const REGION_LABELS: Record<string, string> = {
  Kedougou: "Kédougou",
  "Saint Louis": "Saint-Louis",
  Sedhiou: "Sédhiou",
  Thies: "Thiès",
};

const hub = senegalCities.find((c) => c.name === HUB);

/** Courbe douce entre Dakar et une ville : le point de contrôle est décalé perpendiculairement. */
function routePath(x: number, y: number): string {
  if (!hub) return "";
  const mx = (hub.x + x) / 2;
  const my = (hub.y + y) / 2;
  const bend = 0.18;
  return `M${hub.x} ${hub.y}Q${mx - (y - hub.y) * bend} ${my + (x - hub.x) * bend} ${x} ${y}`;
}

/**
 * Vraie carte du Sénégal : 14 régions, chefs-lieux, et routes partant de Dakar
 * qui se dessinent à l'apparition. `light` pour un fond navy.
 */
export function SenegalMap({ className, light }: { className?: string; light?: boolean }) {
  const destinations = senegalCities.filter((c) => c.name !== HUB);
  return (
    <Reveal className={cn("relative", className)}>
      <svg
        viewBox={`-20 -20 ${MAP_WIDTH + 40} ${MAP_HEIGHT + 40}`}
        className="h-auto w-full"
        role="img"
        aria-labelledby="carte-senegal-titre"
      >
        <title id="carte-senegal-titre">
          Carte des 14 régions du Sénégal, avec les routes Haayo qui partent de Dakar vers chaque
          région
        </title>
        <g>
          {senegalRegions.map((r) => (
            <path
              key={r.name}
              d={r.d}
              className={cn(
                "transition-colors duration-200",
                light
                  ? "fill-[#1d3a6b] stroke-navy hover:fill-[#28497f]"
                  : "fill-accent stroke-background hover:fill-[#c3d3fb]",
              )}
              strokeWidth={2.5}
              strokeLinejoin="round"
            >
              <title>{REGION_LABELS[r.name] ?? r.name}</title>
            </path>
          ))}
        </g>
        <g fill="none" strokeLinecap="round">
          {destinations.map((c, i) => (
            <path
              key={c.name}
              d={routePath(c.x, c.y)}
              pathLength={1}
              className="route-draw stroke-brand-red"
              strokeWidth={3}
              style={{ animationDelay: `${200 + i * 90}ms` }}
            />
          ))}
        </g>
        <g>
          {senegalCities.map((c) => {
            const isHub = c.name === HUB;
            const left = LABEL_LEFT.has(c.name);
            return (
              <g key={c.name}>
                {isHub && <circle cx={c.x} cy={c.y} r={22} className="fill-brand-red/20" />}
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isHub ? 11 : 7}
                  className={cn(
                    isHub ? "fill-brand-red" : light ? "fill-navy-foreground" : "fill-navy",
                    light ? "stroke-navy" : "stroke-background",
                  )}
                  strokeWidth={3}
                />
                {LABELLED.has(c.name) && (
                  <text
                    x={c.x + (left ? -14 : 14)}
                    y={c.y - 12}
                    textAnchor={left ? "end" : "start"}
                    className={cn(
                      "text-[26px] font-semibold",
                      light ? "fill-navy-foreground" : "fill-navy",
                    )}
                  >
                    {c.name}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </Reveal>
  );
}
