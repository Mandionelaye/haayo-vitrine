/**
 * Trajets interrégionaux mis en avant : chacun a sa page /trajets/<slug>,
 * pour répondre aux recherches du type « covoiturage Dakar Touba ».
 *
 * Distances : ordre de grandeur par la route, arrondi. Ne mettre une distance
 * que si elle est sûre ; sinon laisser `distanceKm` vide.
 * Pour ajouter un trajet : ajouter une entrée ici ET l'URL dans public/sitemap.xml
 * (un test vérifie que les deux correspondent).
 */
export type Trajet = {
  slug: string;
  from: string;
  to: string;
  /** Région administrative de la destination. */
  region: string;
  distanceKm?: number;
  /** Phrase propre à la destination, pour que chaque page soit unique. */
  intro: string;
  /** Qui fait ce trajet, et quand. */
  usage: string;
};

export const trajets: Trajet[] = [
  {
    slug: "dakar-touba",
    from: "Dakar",
    to: "Touba",
    region: "Diourbel",
    distanceKm: 190,
    intro:
      "Touba, ville sainte du mouridisme, accueille chaque année des millions de pèlerins pour le Grand Magal.",
    usage:
      "C'est l'un des trajets les plus demandés du pays : visites familiales, ziarra, et surtout les départs groupés à l'approche du Magal, où il vaut mieux réserver sa place à l'avance.",
  },
  {
    slug: "dakar-thies",
    from: "Dakar",
    to: "Thiès",
    region: "Thiès",
    distanceKm: 70,
    intro: "Thiès, la « cité du rail », est la porte d'entrée de l'intérieur du pays depuis Dakar.",
    usage:
      "Un trajet court, fait chaque jour par des étudiants, des travailleurs et des commerçants : partager la route revient moins cher que de voyager seul.",
  },
  {
    slug: "dakar-mbour",
    from: "Dakar",
    to: "Mbour",
    region: "Thiès",
    distanceKm: 80,
    intro: "Mbour et la Petite Côte (Saly, Somone, Ngaparou) sont la destination balnéaire préférée des Dakarois.",
    usage:
      "Week-ends, vacances, travail dans le tourisme ou la pêche : partez avec un chauffeur vérifié et un prix affiché avant de payer.",
  },
  {
    slug: "dakar-saint-louis",
    from: "Dakar",
    to: "Saint-Louis",
    region: "Saint-Louis",
    distanceKm: 265,
    intro: "Saint-Louis, ancienne capitale classée au patrimoine mondial de l'UNESCO, est reliée à Dakar par la route nationale du nord.",
    usage:
      "Étudiants de l'université Gaston-Berger, familles et voyageurs : trouvez une place dans un véhicule qui fait déjà la route.",
  },
  {
    slug: "dakar-kaolack",
    from: "Dakar",
    to: "Kaolack",
    region: "Kaolack",
    distanceKm: 190,
    intro: "Kaolack, grand carrefour commercial du bassin arachidier, est une étape vers le sud et l'est du pays.",
    usage:
      "Commerce, famille, correspondances vers Tambacounda ou la Casamance : réservez votre place depuis votre téléphone.",
  },
  {
    slug: "dakar-louga",
    from: "Dakar",
    to: "Louga",
    region: "Louga",
    distanceKm: 200,
    intro: "Louga se trouve sur la route du nord, entre Thiès et Saint-Louis.",
    usage: "Un trajet régulier pour les familles et les travailleurs qui font l'aller-retour avec Dakar.",
  },
  {
    slug: "dakar-diourbel",
    from: "Dakar",
    to: "Diourbel",
    region: "Diourbel",
    distanceKm: 145,
    intro: "Diourbel, chef-lieu de région au cœur du Baol, est à mi-chemin de Touba.",
    usage: "Partagez la route avec des voyageurs qui vont dans la même direction et payez seulement votre place.",
  },
  {
    slug: "dakar-fatick",
    from: "Dakar",
    to: "Fatick",
    region: "Fatick",
    distanceKm: 155,
    intro: "Fatick ouvre sur le Sine et le delta du Saloum.",
    usage: "Visites familiales et déplacements professionnels : votre billet QR Code est dans votre téléphone.",
  },
  {
    slug: "dakar-tambacounda",
    from: "Dakar",
    to: "Tambacounda",
    region: "Tambacounda",
    distanceKm: 460,
    intro: "Tambacounda, plus grande région du pays, est la porte du Sénégal oriental et du parc du Niokolo-Koba.",
    usage:
      "Un long trajet : choisissez votre chauffeur, l'heure de départ et le véhicule, et suivez la route en direct.",
  },
  {
    slug: "dakar-ziguinchor",
    from: "Dakar",
    to: "Ziguinchor",
    region: "Ziguinchor",
    intro: "Ziguinchor est la capitale de la Casamance, au sud du pays.",
    usage:
      "Un long trajet vers le sud : réservez à l'avance, consultez l'itinéraire du chauffeur et partagez votre position avec un proche pendant le voyage.",
  },
  {
    slug: "dakar-kolda",
    from: "Dakar",
    to: "Kolda",
    region: "Kolda",
    intro: "Kolda est le chef-lieu de la Haute-Casamance.",
    usage: "Trouvez un chauffeur qui fait déjà la route et voyagez avec un prix connu d'avance.",
  },
  {
    slug: "dakar-matam",
    from: "Dakar",
    to: "Matam",
    region: "Matam",
    intro: "Matam, au bord du fleuve Sénégal, est l'une des régions les plus éloignées de la capitale.",
    usage: "Pour un si long trajet, réservez votre place à l'avance et voyagez avec un chauffeur vérifié.",
  },
];

export function findTrajet(slug: string) {
  return trajets.find((t) => t.slug === slug);
}
