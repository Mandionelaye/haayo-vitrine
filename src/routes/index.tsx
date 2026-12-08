import { createFileRoute } from "@tanstack/react-router";
import { faqLd, organizationLd, pageHead } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { Hero } from "@/components/site/Hero";
import { SiteLayout } from "@/components/site/SiteLayout";
import { HowItWorks, Services, Vehicles } from "@/components/site/sections-a";
import { AppSection, Drivers, Promo, Safety } from "@/components/site/sections-b";
import { About, Faq, Testimonials, faqs } from "@/components/site/sections-c";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Haayo — Covoiturage et trajets interrégionaux au Sénégal",
      description:
        "Covoiturage entre les régions du Sénégal : Dakar, Touba, Saint-Louis, Thiès, Kaolack… Réservez votre place, payez par Wave ou Orange Money, embarquez avec votre billet QR Code.",
      path: "/",
      jsonLd: [
        organizationLd,
        {
          "@type": "WebSite",
          "@id": `${siteConfig.siteUrl}/#site`,
          name: "Haayo",
          url: `${siteConfig.siteUrl}/`,
          inLanguage: "fr-SN",
          publisher: { "@id": `${siteConfig.siteUrl}/#organisation` },
        },
        {
          "@type": "MobileApplication",
          name: "Haayo",
          operatingSystem: "Android, iOS",
          applicationCategory: "TravelApplication",
          description:
            "Application de covoiturage entre les régions du Sénégal : réservation de places, paiement Wave et Orange Money, billet QR Code.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "XOF" },
          publisher: { "@id": `${siteConfig.siteUrl}/#organisation` },
        },
        faqLd(faqs),
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Services />
      <Vehicles />
      <HowItWorks />
      <Safety />
      <Drivers />
      <Promo />
      <AppSection />
      <Testimonials />
      <About />
      <Faq />
    </SiteLayout>
  );
}
