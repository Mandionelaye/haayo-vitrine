import { Facebook, Instagram, Linkedin, Mail, MessageCircle, Phone, Quote, Star } from "lucide-react";
import logoLight from "@/assets/images/haayo-logo-light.png";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { siteConfig } from "@/lib/site-config";
import { trajets } from "@/lib/trajets";
import { testimonials, testimonialsAreIllustrative, type Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";
import { SenegalMap } from "./SenegalMap";
import { StoreButtons } from "./sections-b";

/** Année du copyright, lue une fois au chargement du module. */
const CURRENT_YEAR = new Date().getFullYear();

const TONES: Record<Testimonial["tone"], string> = {
  navy: "bg-navy text-navy-foreground",
  red: "bg-brand-red text-primary-foreground",
  blue: "bg-brand-blue text-navy-foreground",
  green: "bg-brand-green text-navy-foreground",
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function TestimonialCard({ t, hidden }: { t: Testimonial; hidden?: boolean }) {
  return (
    <article
      aria-hidden={hidden}
      className="flex w-[340px] shrink-0 flex-col rounded-3xl bg-background p-7 shadow-sm ring-1 ring-border sm:w-[380px]"
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5" aria-label={`Note : ${t.rating} sur 5`}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              className={cn("size-4", i < t.rating ? "fill-[#f5a524] text-[#f5a524]" : "text-border")}
            />
          ))}
        </div>
        <Quote className="size-7 text-brand-red/30" />
      </div>
      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-foreground">« {t.text} »</p>
      <div className="mt-6 flex items-center gap-3">
        <span
          className={cn(
            "relative flex size-12 items-center justify-center overflow-hidden rounded-full text-sm font-bold",
            TONES[t.tone],
          )}
          aria-hidden="true"
        >
          {/* Avatar illustré : initiales sur un motif de route. */}
          <svg viewBox="0 0 48 48" className="absolute inset-0 size-full opacity-25">
            <path d="M-4 40 Q 20 22 52 30" stroke="currentColor" strokeWidth="6" fill="none" />
            <path d="M-4 40 Q 20 22 52 30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
          </svg>
          <span className="relative">{initials(t.name)}</span>
        </span>
        <div className="leading-tight">
          <p className="font-bold text-navy">{t.name}</p>
          <p className="text-sm text-muted-foreground">{t.route}</p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Témoignages"
          title="Ils voyagent avec Haayo."
          text="Réserver, payer, embarquer : ce que nos voyageurs retiennent."
        />
      </div>
      {/* Bande défilante : la liste est doublée pour boucler sans saut ; pause au survol. */}
      <div className="group relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-marquee flex w-max gap-6 px-3 group-hover:[animation-play-state:paused]">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
          {testimonials.map((t) => (
            <TestimonialCard key={`${t.name}-copie`} t={t} hidden />
          ))}
        </div>
      </div>
      {testimonialsAreIllustrative && (
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Avis illustratifs, en attendant les premiers retours de nos voyageurs.
        </p>
      )}
    </section>
  );
}

const ambitions = [
  { value: "14", label: "régions à relier" },
  { value: "1", label: "application pour réserver" },
  { value: "0", label: "attente à la gare routière" },
];

export function About() {
  return (
    <section id="a-propos" className="relative overflow-hidden bg-navy py-24 text-navy-foreground lg:py-32">
      <div className="pointer-events-none absolute -right-40 top-1/3 size-[620px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--brand-blue)_35%,transparent),transparent_65%)] blur-2xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1fr_1.15fr] lg:px-8">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-red">À propos</span>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.03em] sm:text-5xl">
            Relier les 14 régions du Sénégal.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-foreground/75">
            Haayo est née d'une idée simple : voyager d'une région à l'autre doit être facile, fiable et
            accessible à tous. Nous mettons en relation les voyageurs et les chauffeurs qui empruntent la
            même route.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-navy-foreground/75">
            De Dakar à Saint-Louis, de Touba à Ziguinchor, de Matam à Kédougou : notre ambition est que
            chaque chef-lieu de région soit à une réservation près.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4">
            {ambitions.map((a) => (
              <div key={a.label} className="rounded-2xl bg-navy-foreground/5 p-4 ring-1 ring-navy-foreground/10">
                <dt className="sr-only">{a.label}</dt>
                <dd className="text-3xl font-black text-brand-red sm:text-4xl">{a.value}</dd>
                <dd className="mt-1 text-sm text-navy-foreground/70">{a.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div>
          <SenegalMap light />
          <p className="mt-3 text-right text-xs text-navy-foreground/40">
            Limites des régions : geoBoundaries (CC BY 3.0 IGO).
          </p>
        </div>
      </div>
    </section>
  );
}

export const faqs: [string, string][] = [
  [
    "Qu'est-ce que Haayo ?",
    "Haayo est une application sénégalaise de covoiturage entre les régions. Vous trouvez un trajet publié par un chauffeur vérifié, vous réservez votre place et vous voyagez avec un billet QR Code.",
  ],
  [
    "Comment réserver un trajet ?",
    "Ouvrez l'application, indiquez votre ville de départ, votre destination et la date, choisissez un trajet puis le nombre de places. Après le paiement, votre réservation est confirmée.",
  ],
  [
    "Combien ça coûte ?",
    "Le prix du billet est fixé par le chauffeur et affiché avant de réserver. Haayo ajoute 50 FCFA de frais de service par place, et des frais de paiement en ligne de 1 %. Le total est toujours affiché avant de payer.",
  ],
  [
    "Comment payer ?",
    "Le paiement se fait dans l'application par Wave ou Orange Money, sur une page de paiement sécurisée. Haayo ne voit ni ne conserve vos codes secrets.",
  ],
  [
    "Comment obtenir mon billet QR Code ?",
    "Dès que le paiement est reçu, votre billet apparaît dans l'application, dans vos réservations. Présentez-le au chauffeur au moment de l'embarquement : il le scanne pour valider votre place.",
  ],
  [
    "Que se passe-t-il si le trajet est annulé ?",
    "Si le chauffeur annule, les frais payés en ligne vous sont rendus sous forme de crédit, utilisé automatiquement lors de votre prochaine réservation. Vous êtes prévenu par notification.",
  ],
  [
    "Puis-je suivre le véhicule ?",
    "Oui. Une fois le trajet commencé, vous suivez la position du véhicule sur la carte et vous pouvez partager votre trajet avec un proche.",
  ],
  [
    "Les chauffeurs sont-ils vérifiés ?",
    "Oui. Chaque chauffeur dépose son permis, sa pièce d'identité et les papiers de son véhicule. L'équipe Haayo les vérifie avant qu'il puisse publier un trajet.",
  ],
  [
    "Peut-on envoyer des colis ?",
    "La livraison de colis arrive bientôt dans l'application. Vous serez prévenu dès son ouverture.",
  ],
  [
    "Comment devenir chauffeur ?",
    "Téléchargez l'application Haayo Chauffeur, créez votre compte et déposez vos documents. Après validation, vous publiez vos trajets. Tous les détails sont sur la page Chauffeurs.",
  ],
  [
    "Sur quels téléphones Haayo fonctionne-t-il ?",
    "Haayo est disponible sur Android et sur iPhone.",
  ],
  [
    "Comment contacter l'assistance ?",
    `Par le formulaire de la page Contact, par WhatsApp ou par téléphone au ${siteConfig.phone}, ou par email à ${siteConfig.supportEmail}.`,
  ],
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24 lg:py-32">
      <SectionHeading eyebrow="FAQ" title="Vous avez des questions ?" />
      <Reveal className="mt-12">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map(([q, a]) => (
            <AccordionItem key={q} value={q} className="rounded-2xl border-none bg-surface px-6">
              <AccordionTrigger className="text-left text-lg font-semibold text-navy hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Haayo",
    links: [
      ["Nos services", "/#services"],
      ["Comment ça marche ?", "/#comment"],
      ["À propos", "/#a-propos"],
      ["Devenir chauffeur", "/chauffeurs"],
    ],
  },
  {
    title: "Assistance",
    links: [
      ["Contact", "/contact"],
      ["FAQ", "/#faq"],
      ["WhatsApp", siteConfig.whatsappUrl],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img src={logoLight} alt="Haayo" width={652} height={215} loading="lazy" className="h-10 w-auto" />
          <p className="mt-5 text-navy-foreground/70">
            Le covoiturage entre les régions du Sénégal. Réservez, voyagez, arrivez.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-navy-foreground/70">
            <li className="flex items-center gap-2">
              <Phone className="size-4" />
              <a href={siteConfig.phoneHref} className="hover:text-navy-foreground">{siteConfig.phone}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4" />
              <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-navy-foreground">
                {siteConfig.supportEmail}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4" />
              <a href={siteConfig.whatsappUrl} className="hover:text-navy-foreground">WhatsApp</a>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {[
              { Icon: Facebook, label: "Facebook" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Linkedin, label: "LinkedIn" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="/#accueil"
                aria-label={`Haayo sur ${label}`}
                className="flex size-10 items-center justify-center rounded-full bg-navy-foreground/10 transition-colors hover:bg-brand-red"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="font-bold">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.links.map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="text-navy-foreground/70 transition-colors hover:text-navy-foreground">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="font-bold">Application</h3>
          <div className="mt-5">
            <StoreButtons light />
          </div>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <nav aria-label="Trajets populaires" className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
          <h3 className="font-bold">
            <a href="/trajets" className="hover:text-navy-foreground/80">Trajets populaires</a>
          </h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-foreground/70">
            {trajets.map((t) => (
              <li key={t.slug}>
                <a href={`/trajets/${t.slug}`} className="transition-colors hover:text-navy-foreground">
                  Covoiturage {t.from} – {t.to}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-navy-foreground/60 md:flex-row md:justify-between lg:px-8">
          <p>© {CURRENT_YEAR} Haayo by ALD Compagnie. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-6">
            <a href="/#accueil" className="hover:text-navy-foreground">Politique de confidentialité</a>
            <a href="/#accueil" className="hover:text-navy-foreground">Conditions d'utilisation</a>
            <a href="/#accueil" className="hover:text-navy-foreground">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
