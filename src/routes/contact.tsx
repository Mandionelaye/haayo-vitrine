import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { HeroBackdrop, HeroFacts, HeroLabel, HeroTitle, heroStep } from "@/components/site/HeroParts";
import { Reveal } from "@/components/site/Reveal";
import { SiteLayout } from "@/components/site/SiteLayout";
import { breadcrumbLd, organizationLd, pageHead } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      title: "Contacter Haayo — Assistance passagers et chauffeurs",
      description:
        "Une question sur une réservation, un paiement ou l'inscription chauffeur ? Contactez l'équipe Haayo par WhatsApp, téléphone, email ou formulaire.",
      path: "/contact",
      jsonLd: [
        organizationLd,
        breadcrumbLd([
          { name: "Accueil", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    }),
  component: ContactPage,
});

const channels = [
  { icon: MessageCircle, title: "WhatsApp", value: "Écrivez-nous", href: siteConfig.whatsappUrl },
  { icon: Phone, title: "Téléphone", value: siteConfig.phone, href: siteConfig.phoneHref },
  { icon: Mail, title: "Email", value: siteConfig.supportEmail, href: `mailto:${siteConfig.supportEmail}` },
];

function ContactPage() {
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden bg-navy text-navy-foreground">
        <HeroBackdrop className="right-[-12%] top-1/2 w-[900px] -translate-y-1/2 max-lg:hidden" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-40">
          <HeroLabel>Contact · passagers et chauffeurs</HeroLabel>
          <HeroTitle lead="Une question ?" rest="On vous répond." />
          <p
            className="hero-in mt-6 max-w-[34rem] text-lg leading-relaxed text-navy-foreground/70"
            style={heroStep(2)}
          >
            Réservation, paiement, inscription, documents ou simple suggestion : écrivez-nous, une
            personne de l'équipe vous répond.
          </p>
          <div className="hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={heroStep(3)}>
            <a
              href={siteConfig.whatsappUrl}
              className="press inline-flex items-center rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-[#e6002f]"
            >
              Écrire sur WhatsApp
            </a>
            <a
              href="#formulaire"
              className="group inline-flex items-center gap-1 font-semibold text-navy-foreground/90 transition-colors duration-150 hover:text-navy-foreground"
            >
              Utiliser le formulaire
              <ChevronRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
          </div>
          <HeroFacts items={[siteConfig.phone, siteConfig.supportEmail, "Réponse en général dans la journée"]} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-24">
        <Reveal className="space-y-4">
          {channels.map((c) => (
            <a
              key={c.title}
              href={c.href}
              className="press flex items-center gap-4 rounded-2xl bg-surface p-5 transition-colors hover:bg-accent"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-navy-foreground">
                <c.icon className="size-6" />
              </span>
              <span>
                <span className="block text-sm text-muted-foreground">{c.title}</span>
                <span className="block font-semibold text-navy">{c.value}</span>
              </span>
            </a>
          ))}
          <div className="flex items-center gap-4 rounded-2xl p-5">
            <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-navy">
              <MapPin className="size-6" />
            </span>
            <span>
              <span className="block text-sm text-muted-foreground">Adresse</span>
              <span className="block font-semibold text-navy">{siteConfig.address}</span>
            </span>
          </div>
          <div className="flex items-center gap-4 rounded-2xl p-5">
            <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-navy">
              <Clock className="size-6" />
            </span>
            <span>
              <span className="block text-sm text-muted-foreground">Réponse</span>
              <span className="block font-semibold text-navy">En général dans la journée</span>
            </span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div id="formulaire" className="scroll-mt-24">
            <ContactForm />
          </div>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
