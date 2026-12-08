import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { HeroBackdrop, HeroLabel, HeroTitle, heroStep } from "@/components/site/HeroParts";
import { SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumbLd, organizationLd, pageHead } from "@/lib/seo";
import { trajets } from "@/lib/trajets";

export const Route = createFileRoute("/trajets/")({
  head: () =>
    pageHead({
      title: "Trajets interrégionaux au Sénégal en covoiturage | Haayo",
      description:
        "Dakar – Touba, Dakar – Saint-Louis, Dakar – Thiès, Kaolack, Ziguinchor… Trouvez un covoiturage entre les régions du Sénégal et réservez votre place sur Haayo.",
      path: "/trajets",
      jsonLd: [
        organizationLd,
        breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Trajets", path: "/trajets" },
        ]),
      ],
    }),
  component: TrajetsPage,
});

function TrajetsPage() {
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <HeroBackdrop className="right-[-12%] top-1/2 w-[900px] -translate-y-1/2 max-lg:hidden" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-40">
          <HeroLabel>Trajets interrégionaux</HeroLabel>
          <HeroTitle lead="Où allez-vous ?" rest="Tout le Sénégal en covoiturage." />
          <p className="hero-in mt-6 max-w-[36rem] text-lg leading-relaxed text-navy-foreground/70" style={heroStep(2)}>
            Les trajets les plus demandés au départ de Dakar. Les chauffeurs publient aussi leurs trajets
            dans l'autre sens et entre les autres villes : cherchez le vôtre dans l'application.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trajets.map((t) => (
            <li key={t.slug}>
              <a
                href={`/trajets/${t.slug}`}
                className="group flex h-full flex-col rounded-3xl bg-surface p-6 transition-colors duration-150 hover:bg-accent"
              >
                <span className="flex items-center justify-between">
                  <span className="text-xl font-bold text-navy">
                    {t.from} – {t.to}
                  </span>
                  <ChevronRight className="size-5 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {t.distanceKm ? `Environ ${t.distanceKm} km · ` : ""}Région de {t.region}
                </span>
                <span className="mt-4 text-muted-foreground">{t.intro}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </SiteLayout>
  );
}
