import { ArrowRight, Bell, Map, QrCode, ShieldCheck, Smartphone, Users, Wallet } from "lucide-react";
import suv from "@/assets/images/voiture-4x4.png";
import bus from "@/assets/images/bus.png";
import car from "@/assets/images/voiture-simple.png";
import home from "@/assets/images/accuil.jpg";
import trip from "@/assets/images/detailTrajet.jpg";
import ticket from "@/assets/images/billet.jpg";
import { siteConfig } from "@/lib/site-config";
import { PhoneMockup } from "./PhoneMockup";
import { Reveal, SectionHeading } from "./Reveal";

const safety = [
  { icon: QrCode, title: "Billets avec QR Code", text: "Chaque réservation génère un billet unique, vérifié au moment de l'embarquement." },
  { icon: Map, title: "Suivi en direct", text: "Suivez la position du véhicule sur la carte, du départ jusqu'à l'arrivée." },
  { icon: Users, title: "Chauffeurs vérifiés", text: "Permis, pièce d'identité et papiers du véhicule contrôlés par l'équipe Haayo. Partagez aussi votre trajet avec un proche." },
];

export function Safety() {
  return (
    <section id="securite" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-navy-foreground/5" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-red"><ShieldCheck className="size-5" /> Sécurité</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-foreground sm:text-4xl lg:text-5xl">Votre sécurité est notre priorité.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5">
            {safety.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="flex gap-5 rounded-3xl bg-navy-foreground/5 p-6 ring-1 ring-navy-foreground/10 transition hover:bg-navy-foreground/10">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-red text-primary-foreground"><f.icon className="size-6" /></span>
                  <div>
                    <h3 className="text-xl font-bold text-navy-foreground">{f.title}</h3>
                    <p className="mt-1.5 text-navy-foreground/70">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal>
          <PhoneMockup src={ticket} alt="Billet Haayo avec QR Code" className="mx-auto w-[260px] bg-navy-foreground/10 ring-navy-foreground/20" />
        </Reveal>
      </div>
    </section>
  );
}

export function Drivers() {
  return (
    <section id="conducteurs" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-10 overflow-hidden rounded-[2.5rem] bg-surface lg:grid-cols-2">
        <div className="p-8 sm:p-12 lg:p-16">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-red">Chauffeurs</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">Vous avez un véhicule ? Rejoignez Haayo.</h2>
            <p className="mt-5 text-lg text-muted-foreground">Proposez vos trajets, partagez vos déplacements et connectez-vous avec des voyageurs qui vont dans la même direction.</p>
            <ul className="mt-8 space-y-3 text-navy">
              {["Publiez vos trajets et fixez votre prix", "Remplissez les places libres de votre véhicule", "Retirez vos gains sur Wave ou Orange Money"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium"><span className="size-2 rounded-full bg-brand-red" />{t}</li>
              ))}
            </ul>
            <a href="/chauffeurs" className="press mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground hover:brightness-110">
              Devenir chauffeur <ArrowRight className="size-5" />
            </a>
          </Reveal>
        </div>
        <div className="relative flex h-full min-h-80 items-center justify-center bg-navy p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,color-mix(in_srgb,var(--brand-red)_35%,transparent),transparent_60%)]" />
          <img src={suv} alt="4x4 Haayo" width={500} height={500} loading="lazy" className="animate-float relative w-full max-w-md drop-shadow-2xl" />
        </div>
      </div>
    </section>
  );
}

export function Promo() {
  if (!siteConfig.showPromo) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8 lg:pb-32">
      <Reveal>
        <div className="relative grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-primary p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-primary-foreground/10" />
          <div className="relative">
            <span className="inline-flex rounded-full bg-primary-foreground px-4 py-1.5 text-sm font-bold text-brand-red">PROMO</span>
            <p className="mt-5 text-6xl font-extrabold text-primary-foreground sm:text-7xl">-15 %</p>
            <h2 className="mt-3 text-2xl font-bold text-primary-foreground sm:text-3xl">{siteConfig.promoText}</h2>
            <a href="#telecharger" className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-4 font-semibold text-navy-foreground transition hover:-translate-y-0.5">
              Télécharger Haayo <ArrowRight className="size-5" />
            </a>
          </div>
          <div className="relative h-56 sm:h-72">
            <img src={bus} alt="Bus Haayo" width={612} height={408} loading="lazy" className="absolute left-0 top-0 w-[75%] drop-shadow-2xl" />
            <img src={car} alt="Voiture Haayo" width={500} height={500} loading="lazy" className="absolute bottom-0 right-0 w-[45%] drop-shadow-2xl" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function StoreButtons({
  light,
  googlePlayUrl = siteConfig.googlePlayUrl,
  appStoreUrl = siteConfig.appStoreUrl,
}: {
  light?: boolean;
  googlePlayUrl?: string;
  appStoreUrl?: string;
}) {
  const cls = light
    ? "bg-navy-foreground text-navy hover:bg-navy-foreground/90"
    : "bg-navy text-navy-foreground hover:bg-navy/90";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={googlePlayUrl} className={`press inline-flex items-center gap-3 rounded-2xl px-5 py-3 ${cls}`}>
        <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true"><path d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11.3 11.3 2.4 2.4-11 6.3 8.6-8.7Zm3.6-3.6 2.9 1.7c.8.5.8 1.6 0 2.1l-2.9 1.7-2.6-2.6 2.6-2.9ZM6.3 2.2l11 6.3-2.4 2.4-8.6-8.7Z" /></svg>
        <span className="text-left leading-tight"><span className="block text-xs opacity-70">Disponible sur</span><span className="font-bold">Google Play</span></span>
      </a>
      <a href={appStoreUrl} className={`press inline-flex items-center gap-3 rounded-2xl px-5 py-3 ${cls}`}>
        <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.5-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.4Z" /></svg>
        <span className="text-left leading-tight"><span className="block text-xs opacity-70">Télécharger dans</span><span className="font-bold">l'App Store</span></span>
      </a>
    </div>
  );
}

const perks = [
  { icon: Smartphone, text: "Tous vos trajets au même endroit" },
  { icon: Bell, text: "Suivi de vos réservations en cours" },
  { icon: Wallet, text: "Paiement simple et transparent" },
];

export function AppSection() {
  return (
    <section id="telecharger" className="overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <SectionHeading eyebrow="Application mobile" title="Haayo vous accompagne partout." text="Retrouvez tous vos trajets et gérez vos déplacements directement depuis votre smartphone." />
          <Reveal className="mx-auto mt-10 max-w-md space-y-4">
            {perks.map((p) => (
              <div key={p.text} className="flex items-center gap-4 rounded-2xl bg-background p-4 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-navy"><p.icon className="size-5" /></span>
                <span className="font-semibold text-navy">{p.text}</span>
              </div>
            ))}
            <div className="flex justify-center pt-4"><StoreButtons /></div>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative mx-auto flex h-[520px] max-w-[520px] items-center justify-center">
            <PhoneMockup src={trip} alt="Détail d'un trajet" className="absolute left-0 top-12 w-[190px] -rotate-6 sm:w-[210px]" />
            <PhoneMockup src={ticket} alt="Billet Haayo" className="absolute right-0 top-12 w-[190px] rotate-6 sm:w-[210px]" />
            <PhoneMockup src={home} alt="Accueil Haayo" className="relative z-10 w-[220px] sm:w-[240px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
