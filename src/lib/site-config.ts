// Liens et réglages modifiables du site Haayo.
export const siteConfig = {
  /** Adresse publique du site (liens canoniques, sitemap, partage). Sans / final. */
  siteUrl: "https://haayo.sn",
  googlePlayUrl: "#telecharger", // Remplacer par le lien Google Play officiel
  appStoreUrl: "#telecharger", // Remplacer par le lien App Store officiel
  // Application Haayo Chauffeur (Haayo-Lite).
  driverGooglePlayUrl: "#telecharger-chauffeur",
  driverAppStoreUrl: "#telecharger-chauffeur",
  // Mettre à false pour masquer la section promotion quand l'offre n'est plus valable.
  showPromo: true,
  promoText: "Profitez de -15 % sur vos billets de trajet !",
  supportEmail: "groupehaayo@gmail.com",
  /** Adresse qui reçoit les messages du formulaire de contact (via FormSubmit). */
  contactFormEmail: "groupehaayo@gmail.com",
  phone: "77 598 75 11",
  phoneHref: "tel:+221775987511",
  whatsappUrl: "https://wa.me/221775987511",
  address: "Malika, Dakar, Sénégal",
};

/** Liens du menu : une ancre de la page d'accueil (`/#…`) ou une page (`/…`). */
export const navLinks = [
  { href: "/#services", label: "Nos services" },
  { href: "/#comment", label: "Comment ça marche ?" },
  { href: "/#securite", label: "Sécurité" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/chauffeurs", label: "Chauffeurs" },
  { href: "/contact", label: "Contact" },
];
