import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBackdrop, HeroFacts, heroStep } from "@/components/site/HeroParts";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SiteLayout } from "@/components/site/SiteLayout";
import { StoreButtons } from "@/components/site/sections-b";
import { breadcrumbLd, faqLd, organizationLd, pageHead } from "@/lib/seo";
import { findTrajet, trajets, type Trajet } from "@/lib/trajets";

export const Route = createFileRoute("/trajets/$slug")({
  loader: ({ params }) => {
    const trajet = findTrajet(params.slug);
    if (!trajet) throw notFound();
    return trajet;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const t = loaderData;
    return pageHead({
      title: `Covoiturage ${t.from} – ${t.to} : réservez votre place | Haayo`,
      description: `Trajet ${t.from} ${t.to} en covoiturage${t.distanceKm ? ` (environ ${t.distanceKm} km)` : ""} : chauffeurs vérifiés, paiement Wave ou Orange Money, billet QR Code. Réservez sur Haayo.`,
      path: `/trajets/${t.slug}`,
      jsonLd: [
        organizationLd,
        breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Trajets", path: "/trajets" },
          { name: `${t.from} – ${t.to}`, path: `/trajets/${t.slug}` },
        ]),
        faqLd(trajetFaqs(t)),
      ],
    });
  },
  component: TrajetPage,
});

/** Questions propres au trajet (reprises en données structurées). */
function trajetFaqs(t: Trajet): [string, string][] {
  return [
    [
      `Comment réserver un trajet ${t.from} – ${t.to} ?`,
      `Ouvrez l'application Haayo, choisissez ${t.from} comme départ et ${t.to} comme destination, puis la date. Vous voyez les trajets publiés par les chauffeurs, avec l'heure de départ, le véhicule et le prix. Choisissez le nombre de places et payez : votre billet QR Code arrive aussitôt.`,
    ],
    [
      `Combien coûte un trajet ${t.from} – ${t.to} ?`,
      "Le prix de la place est fixé par le chauffeur et affiché avant de réserver. Haayo ajoute 50 FCFA de frais de service par place et 1 % de frais de paiement en ligne. Le total est toujours affiché avant de payer.",
    ],
    [
      `Peut-on faire le trajet ${t.to} – ${t.from} ?`,
      `Oui. Les chauffeurs publient leurs trajets dans les deux sens : cherchez simplement ${t.to} comme départ et ${t.from} comme destination.`,
    ],
    [
      "Comment payer ?",
      "Par Wave ou Orange Money, directement dans l'application, sur une page de paiement sécurisée.",
    ],
  ];
}

function TrajetPage() {
  const t = Route.useLoaderData();
  const others = trajets.filter((o) => o.slug !== t.slug);
  const facts = [
    t.distanceKm ? `Environ ${t.distanceKm} km` : `Région de ${t.region}`,
    "Wave et Orange Money",
    "Billet QR Code",
  ];

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <HeroBackdrop className="right-[-12%] top-1/2 w-[900px] -translate-y-1/2 max-lg:hidden" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-40">
          <nav aria-label="Fil d'Ariane" className="hero-in text-sm text-navy-foreground/60" style={heroStep(0)}>
            <a href="/" className="hover:text-navy-foreground">Accueil</a>
            <span className="mx-2" aria-hidden="true">/</span>
            <a href="/trajets" className="hover:text-navy-foreground">Trajets</a>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-navy-foreground/85">
              {t.from} – {t.to}
            </span>
          </nav>
          <h1
            className="hero-in mt-5 max-w-[18ch] text-[2.5rem] font-bold leading-[1.04] tracking-[-0.035em] text-balance sm:text-6xl"
            style={heroStep(1)}
          >
            Covoiturage {t.from} – {t.to}{" "}
            <span className="text-navy-foreground/45">en toute confiance.</span>
          </h1>
          <p className="hero-in mt-6 max-w-[36rem] text-lg leading-relaxed text-navy-foreground/70" style={heroStep(2)}>
            {t.intro} Avec Haayo, trouvez un trajet {t.from} {t.to}, réservez votre place et embarquez
            avec votre billet QR Code.
          </p>
          <div className="hero-in mt-9" style={heroStep(3)}>
            <StoreButtons light />
          </div>
          <HeroFacts items={facts} />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Voyager de {t.from} à {t.to} avec Haayo
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{t.usage}</p>
          <ol className="mt-10 space-y-6">
            {[
              ["Cherchez votre trajet", `Indiquez ${t.from}, ${t.to} et la date de départ dans l'application.`],
              ["Choisissez votre chauffeur", "Comparez l'heure de départ, le véhicule, le nombre de places et le prix."],
              ["Payez votre place", "Par Wave ou Orange Money. Le total est affiché avant de payer."],
              ["Embarquez", "Présentez votre billet QR Code au chauffeur, qui le scanne au départ."],
            ].map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-navy-foreground">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-navy">{title}</span>
                  <span className="mt-1 block text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-5">
          <SectionHeading eyebrow="Questions" title={`Trajet ${t.from} – ${t.to}`} />
          <Reveal>
            <Accordion type="single" collapsible className="mt-10 space-y-3">
              {trajetFaqs(t).map(([q, a]) => (
                <AccordionItem key={q} value={q} className="rounded-2xl border-0 bg-background px-6">
                  <AccordionTrigger className="text-left font-semibold text-navy hover:no-underline">{q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-navy">Autres trajets au départ de Dakar</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <a
                href={`/trajets/${o.slug}`}
                className="group flex items-center justify-between rounded-2xl bg-surface px-5 py-4 font-semibold text-navy transition-colors duration-150 hover:bg-accent"
              >
                {o.from} – {o.to}
                <ChevronRight className="size-4 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </SiteLayout>
  );
}
