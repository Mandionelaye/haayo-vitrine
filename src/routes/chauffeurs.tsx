import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  FileCheck2,
  QrCode,
  Route as RouteIcon,
  Smartphone,
  UserPlus,
  Wallet,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HeroBackdrop, HeroFacts, HeroLabel, HeroTitle, heroStep } from "@/components/site/HeroParts";
import { PhoneMockup } from "@/components/site/PhoneMockup";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { SiteLayout } from "@/components/site/SiteLayout";
import { StoreButtons } from "@/components/site/sections-b";
import { breadcrumbLd, faqLd, organizationLd, pageHead } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/chauffeurs")({
  head: () =>
    pageHead({
      title: "Devenir chauffeur Haayo — Gagnez de l'argent sur vos trajets",
      description:
        "Chauffeurs au Sénégal : publiez vos trajets interrégionaux avec Haayo Chauffeur, remplissez vos places libres et retirez vos gains sur Wave ou Orange Money.",
      path: "/chauffeurs",
      jsonLd: [
        organizationLd,
        breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Chauffeurs", path: "/chauffeurs" },
        ]),
        faqLd(driverFaqs),
      ],
    }),
  component: DriversPage,
});

/**
 * Captures de l'application Haayo Chauffeur : déposer les images dans
 * src/assets/images/chauffeur/ (ordre alphabétique = ordre d'affichage).
 */
/** Légende d'une capture à partir de son nom de fichier. */
function screenLabel(path: string): string {
  const file = path.split("/").at(-1)?.replace(/.[a-z]+$/i, "") ?? "";
  const known: Record<string, string> = {
    accuil: "Accueil : vos trajets du jour",
    "ajoter un trajet": "Publier un trajet en quelques secondes",
    detail_trajet: "Détail du trajet et des passagers",
  };
  return known[file] ?? file.replace(/[_-]+/g, " ");
}

const screenshots = Object.entries(
  import.meta.glob<string>("../assets/images/chauffeur/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
)
  .toSorted(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ src, label: screenLabel(path), file: path.split("/").at(-1) ?? "" }));

/** Captures mises en avant dans le Hero (accueil devant, publication derrière). */
const driverHome = (screenshots.find((s) => s.file.startsWith("accuil")) ?? screenshots[0])?.src;
const driverPublish = (screenshots.find((s) => s.file.startsWith("ajoter")) ?? screenshots[1])?.src;

const benefits = [
  { icon: RouteIcon, title: "Vos trajets, votre prix", text: "Vous choisissez l'itinéraire, l'heure de départ, le nombre de places et le prix du billet." },
  { icon: UserPlus, title: "Des places remplies", text: "Les voyageurs réservent et paient à l'avance : vous partez avec des passagers confirmés." },
  { icon: Wallet, title: "Gains sur Wave ou Orange Money", text: "Vos gains arrivent dans votre portefeuille. Retrait dès 1 000 FCFA, traité en moins de 24 h." },
  { icon: CalendarClock, title: "Essai gratuit", text: "Commencez par une période d'essai gratuite, puis choisissez le forfait qui vous convient." },
];

const steps = [
  { icon: Smartphone, title: "Téléchargez Haayo Chauffeur", text: "L'application dédiée aux chauffeurs, sur Android et iPhone." },
  { icon: UserPlus, title: "Créez votre compte", text: "Votre nom, votre numéro de téléphone et un mot de passe." },
  { icon: FileCheck2, title: "Déposez vos documents", text: "Permis de conduire, pièce d'identité, carte grise et certificat d'immatriculation, avec les informations du véhicule." },
  { icon: BadgeCheck, title: "Validation par Haayo", text: "Notre équipe vérifie votre dossier. Vous êtes prévenu dès qu'il est approuvé." },
  { icon: RouteIcon, title: "Publiez vos trajets", text: "Ajoutez un trajet en quelques secondes et suivez les réservations en temps réel." },
  { icon: QrCode, title: "Scannez et partez", text: "À l'embarquement, scannez le QR Code de chaque passager pour valider sa place." },
];

const driverFaqs: [string, string][] = [
  ["Quels documents faut-il fournir ?", "Votre permis de conduire, votre pièce d'identité, la carte grise et le certificat d'immatriculation du véhicule, ainsi que sa plaque et ses informations."],
  ["Combien coûte l'accès à Haayo ?", "Chaque nouveau chauffeur commence par une période d'essai gratuite. Ensuite, vous choisissez un abonnement ; les forfaits et leurs prix sont affichés dans l'application avant tout paiement."],
  ["Comment suis-je payé ?", "Les sommes qui vous reviennent sont inscrites dans votre portefeuille Haayo. Vous demandez un retrait vers votre compte Wave ou Orange Money à partir de 1 000 FCFA ; il est traité sous 1 h en heures ouvrées, 24 h au maximum."],
  ["Ma position est-elle partagée ?", "Uniquement pendant un trajet en cours, pour que vos passagers suivent l'arrivée du véhicule. L'application vous demande votre accord avant."],
  ["Puis-je annuler un trajet ?", "Oui, depuis l'application. Prévenez le plus tôt possible : vos passagers sont notifiés et leurs frais leur sont rendus en crédit."],
];

function DriversPage() {
  return (
    <SiteLayout>
      {/* En-tête de page */}
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <HeroBackdrop className="right-[-22%] top-1/2 w-[1100px] -translate-y-1/2 max-lg:hidden" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-36 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-24 lg:pt-40">
          <div>
            <HeroLabel>Haayo Chauffeur · l'application des chauffeurs</HeroLabel>
            <HeroTitle lead="Votre véhicule," rest="vos trajets, votre prix." />
            <p
              className="hero-in mt-6 max-w-[34rem] text-lg leading-relaxed text-navy-foreground/70"
              style={heroStep(2)}
            >
              Vous roulez déjà entre les régions ? Publiez vos trajets, partez avec des passagers qui ont
              déjà payé leur place, et retirez vos gains sur Wave ou Orange Money.
            </p>
            <div className="hero-in mt-9" style={heroStep(3)} id="telecharger-chauffeur">
              <StoreButtons
                light
                googlePlayUrl={siteConfig.driverGooglePlayUrl}
                appStoreUrl={siteConfig.driverAppStoreUrl}
              />
            </div>
            <HeroFacts items={["Vous fixez le prix", "Retrait dès 1 000 FCFA", "Période d'essai gratuite"]} />
          </div>

          {driverHome && (
            <div className="hero-rise relative mx-auto h-[540px] w-full max-w-[460px]" style={heroStep(2)}>
              {driverPublish && (
                <PhoneMockup
                  src={driverPublish}
                  alt="Publier un trajet dans Haayo Chauffeur"
                  className="absolute right-2 top-14 w-[220px] rotate-[5deg] bg-[#0b2248] opacity-90 ring-navy-foreground/10"
                />
              )}
              <PhoneMockup
                src={driverHome}
                alt="Accueil de l'application Haayo Chauffeur"
                priority
                className="absolute left-4 top-0 w-[250px] -rotate-[2deg] bg-[#0b2248] ring-navy-foreground/10 sm:left-8"
              />
            </div>
          )}
        </div>
      </section>

      {/* Avantages */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading eyebrow="Pourquoi Haayo" title="Rouler plein, sans chercher vos passagers." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80}>
              <article className="h-full rounded-3xl bg-surface p-7">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-navy-foreground">
                  <b.icon className="size-7" />
                </span>
                <h2 className="mt-6 text-xl font-bold text-navy">{b.title}</h2>
                <p className="mt-3 text-muted-foreground">{b.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Étapes */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading eyebrow="Inscription" title="Six étapes pour prendre la route." />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 60}>
                <li className="flex h-full gap-5 rounded-3xl bg-background p-7 shadow-sm">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-lg font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                      <s.icon className="size-5 text-brand-blue" /> {s.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Captures de l'application chauffeur */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          eyebrow="L'application"
          title="Haayo Chauffeur, dans votre poche."
          text="Vos trajets, vos réservations, le scan des billets et votre portefeuille au même endroit."
        />
        <Reveal className="mt-16">
          {screenshots.length > 0 ? (
            <div className="flex flex-wrap justify-center gap-10">
              {screenshots.map((s) => (
                <figure key={s.src} className="w-[240px] text-center">
                  <PhoneMockup src={s.src} alt={`Application Haayo Chauffeur : ${s.label}`} />
                  <figcaption className="mt-5 font-semibold text-navy">{s.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-8">
              {["Mes trajets", "Scan des billets", "Portefeuille"].map((label) => (
                <div
                  key={label}
                  className="flex aspect-[591/1280] w-[230px] items-center justify-center rounded-[2.6rem] bg-navy p-2.5"
                >
                  <div className="flex size-full items-center justify-center rounded-[2.1rem] bg-navy-2 text-center text-sm font-semibold text-navy-foreground/60">
                    {label}
                    <br />
                    capture à venir
                  </div>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </section>

      {/* FAQ chauffeurs */}
      <section className="mx-auto max-w-3xl px-5 pb-24 lg:pb-32">
        <SectionHeading eyebrow="Questions" title="Ce que les chauffeurs nous demandent." />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {driverFaqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="rounded-2xl border-none bg-surface px-6">
                <AccordionTrigger className="text-left text-lg font-semibold text-navy hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <Reveal className="mt-12 text-center">
          <a href="/contact" className="press inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-semibold text-navy-foreground hover:bg-navy-2">
            Une autre question ? Contactez-nous <ArrowRight className="size-5" />
          </a>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
