import { ArrowRight, Car, Package, Route, Ticket } from "lucide-react";
import bus from "@/assets/images/bus.png";
import minibus from "@/assets/images/mini-bus.png";
import suv from "@/assets/images/voiture-4x4.png";
import car from "@/assets/images/voiture-simple.png";
import home from "@/assets/images/accuil.jpg";
import trip from "@/assets/images/detailTrajet.jpg";
import ticket from "@/assets/images/billet.jpg";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal, SectionHeading } from "./Reveal";

const services = [
  { icon: Route, title: "Covoiturage interrégional", text: "Partagez la route avec des voyageurs qui vont dans la même direction, entre toutes les régions." },
  { icon: Ticket, title: "Réservation de billets", text: "Réservez et payez votre place par Wave ou Orange Money, recevez un billet QR Code." },
  { icon: Car, title: "Transport et mobilité", text: "Voiture, 4x4, minibus ou bus : choisissez le véhicule adapté à votre voyage." },
  { icon: Package, title: "Envoi de colis (bientôt)", text: "Bientôt, envoyez vos colis d'une ville à l'autre avec Haayo." },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading eyebrow="Nos services" title="Votre mobilité, autrement." text="Haayo simplifie vos déplacements et rapproche les voyageurs partout au Sénégal." />
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <article className="group flex h-full flex-col rounded-3xl bg-surface p-7 transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1.5 hover:bg-background hover:shadow-xl">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-navy-foreground transition group-hover:bg-brand-red">
                <s.icon className="size-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-navy">{s.title}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{s.text}</p>
              <a href="#comment" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-navy transition group-hover:text-brand-red">
                En savoir plus <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const vehicles = [
  { img: car, w: 500, h: 500, name: "Voiture / Taxi", text: "Idéale pour voyager à quelques-uns, rapidement et confortablement." },
  { img: suv, w: 500, h: 500, name: "SUV / 4x4", text: "Plus d'espace et de robustesse pour les longues routes." },
  { img: minibus, w: 500, h: 500, name: "Minibus", text: "Parfait pour les groupes, les familles et les trajets partagés." },
  { img: bus, w: 612, h: 408, name: "Bus", text: "Le grand confort pour relier les régions à petit prix." },
];

export function Vehicles() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Véhicules" title="Choisissez votre moyen de transport." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v, i) => (
            <Reveal key={v.name} delay={i * 80}>
              <article className="group h-full overflow-hidden rounded-3xl bg-background p-6 transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-accent">
                  <img src={v.img} alt={v.name} width={v.w} height={v.h} loading="lazy" className="max-h-full w-[85%] object-contain transition duration-500 group-hover:scale-110" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">{v.name}</h3>
                <p className="mt-2 text-muted-foreground">{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps: { img: string; alt: string; items: [number, string, string][] }[] = [
  { img: home, alt: "Écran d'accueil Haayo", items: [[1, "Téléchargez Haayo", "Installez l'application gratuitement sur votre smartphone."], [2, "Recherchez votre destination", "Touchez « Voyager » et indiquez où vous allez."]] },
  { img: trip, alt: "Détail d'un trajet Dakar → Saint-Louis", items: [[3, "Découvrez les trajets disponibles", "Horaires, durée, places restantes et chauffeur : tout est affiché."], [4, "Réservez votre place", "Confirmez votre réservation en un geste."]] },
  { img: ticket, alt: "Billet Haayo avec QR Code", items: [[5, "Voyagez sereinement", "Présentez votre billet QR Code à l'embarquement et profitez de la route."]] },
];

export function HowItWorks() {
  return (
    <section id="comment" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading eyebrow="Comment ça marche ?" title="Voyager avec Haayo, c'est simple." />
      <div className="mt-20 space-y-24">
        {steps.map((s, i) => (
          <div key={s.alt} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative mx-auto w-[250px]">
                <div className="absolute -inset-10 -z-10 rounded-full bg-accent" />
                <PhoneMockup src={s.img} alt={s.alt} />
              </div>
            </Reveal>
            <div className="space-y-8">
              {s.items.map(([n, t, d]) => (
                  <Reveal key={t}>
                    <div className="flex gap-5">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-lg font-extrabold text-primary-foreground">{n}</span>
                      <div>
                        <h3 className="text-2xl font-bold text-navy">{t}</h3>
                        <p className="mt-2 text-lg text-muted-foreground">{d}</p>
                      </div>
                    </div>
                  </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
