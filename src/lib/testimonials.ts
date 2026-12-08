/**
 * Avis affichés dans la section Témoignages.
 *
 * ILLUSTRATIFS : rédigés en attendant les premiers vrais retours de voyageurs.
 * Tant que `illustrative` vaut true, le site l'indique sous la section. Remplacer
 * par de vrais avis (avec l'accord des personnes) puis passer à false.
 */
export const testimonialsAreIllustrative = true;

export type Testimonial = {
  name: string;
  city: string;
  route: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Couleur de fond de l'avatar. */
  tone: "navy" | "red" | "blue" | "green";
};

export const testimonials: Testimonial[] = [
  {
    name: "Aminata D.",
    city: "Dakar",
    route: "Dakar → Saint-Louis",
    rating: 5,
    text: "J'ai réservé ma place la veille au soir. Le chauffeur a scanné mon QR code au départ, on est partis à l'heure. Plus besoin d'attendre à la gare.",
    tone: "red",
  },
  {
    name: "Moussa S.",
    city: "Touba",
    route: "Touba → Dakar",
    rating: 5,
    text: "Je voyage souvent pour le travail. Voir le prix et le chauffeur avant de payer, c'est rassurant. Le paiement par Wave prend dix secondes.",
    tone: "navy",
  },
  {
    name: "Fatou N.",
    city: "Thiès",
    route: "Thiès → Kaolack",
    rating: 4,
    text: "Pratique pour aller voir ma famille. J'ai pu suivre l'arrivée du véhicule sur la carte au lieu d'appeler le chauffeur toutes les cinq minutes.",
    tone: "green",
  },
  {
    name: "Ibrahima B.",
    city: "Ziguinchor",
    route: "Ziguinchor → Dakar",
    rating: 5,
    text: "Long trajet, mais tout était clair : horaire, places, prix. Mon billet était dans l'application, je n'ai rien eu à imprimer.",
    tone: "blue",
  },
  {
    name: "Awa F.",
    city: "Saint-Louis",
    route: "Saint-Louis → Louga",
    rating: 5,
    text: "Mon trajet a été annulé par le chauffeur, les frais ont été gardés en crédit pour ma réservation suivante. Service sérieux.",
    tone: "red",
  },
  {
    name: "Cheikh M.",
    city: "Tambacounda",
    route: "Tambacounda → Kaolack",
    rating: 4,
    text: "Enfin une application faite pour nos routes. J'aimerais encore plus de départs le matin, mais je recommande déjà.",
    tone: "navy",
  },
];
