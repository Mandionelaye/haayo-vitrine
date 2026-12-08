import { ChevronRight } from "lucide-react";
import home from "@/assets/images/accuil.jpg";
import ticket from "@/assets/images/billet.jpg";
import { HeroBackdrop, HeroFacts, HeroLabel, HeroTitle, heroStep } from "./HeroParts";
import { PhoneMockup } from "./PhoneMockup";

/**
 * Hero de l'accueil. Retenue façon Apple : un titre net en deux tons, une seule
 * couleur d'action, le produit (l'application) au lieu de décors flottants.
 */
export function Hero() {
  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-navy text-navy-foreground">
      <HeroBackdrop className="right-[-18%] top-1/2 w-[1100px] -translate-y-1/2 max-lg:hidden" />

      <div className="mx-auto grid min-h-[min(100svh,920px)] max-w-7xl items-center gap-16 px-5 pb-20 pt-32 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pt-28">
        <div>
          <HeroLabel>Covoiturage entre les régions du Sénégal</HeroLabel>
          <HeroTitle lead="Tout le Sénégal," rest="une place à la fois." />

          <p
            className="hero-in mt-6 max-w-[34rem] text-lg leading-relaxed text-navy-foreground/70"
            style={heroStep(2)}
          >
            Trouvez un trajet, réservez votre place et montez à bord avec votre billet QR Code. Le
            prix est affiché avant de payer.
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={heroStep(3)}>
            <a
              href="#telecharger"
              className="press inline-flex items-center rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors duration-150 hover:bg-[#e6002f]"
            >
              Télécharger l'application
            </a>
            <a
              href="/chauffeurs"
              className="group inline-flex items-center gap-1 font-semibold text-navy-foreground/90 transition-colors duration-150 hover:text-navy-foreground"
            >
              Devenir chauffeur
              <ChevronRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </a>
          </div>

          <HeroFacts items={["50 FCFA de frais par place", "Wave et Orange Money", "Chauffeurs vérifiés"]} />
        </div>

        {/* Le produit : billet en retrait, accueil au premier plan. */}
        <div className="hero-rise relative mx-auto h-[540px] w-full max-w-[460px]" style={heroStep(2)}>
          <PhoneMockup
            src={ticket}
            alt="Billet Haayo avec QR Code"
            className="absolute right-2 top-14 w-[220px] rotate-[5deg] bg-[#0b2248] opacity-90 ring-navy-foreground/10"
          />
          <PhoneMockup
            src={home}
            alt="Écran d'accueil de l'application Haayo"
            priority
            className="absolute left-4 top-0 w-[250px] -rotate-[2deg] bg-[#0b2248] ring-navy-foreground/10 sm:left-8"
          />
        </div>
      </div>
    </section>
  );
}
