import { siteConfig } from "./site-config";

/** Image de partage par défaut (1200×630 environ), dans public/. */
const DEFAULT_IMAGE = "/og-image.png";

type JsonLd = Record<string, unknown>;

type PageSeo = {
  /** Titre complet de l'onglet et du résultat Google (≈ 60 caractères max). */
  title: string;
  /** Résumé affiché sous le titre dans Google (≈ 155 caractères max). */
  description: string;
  /** Chemin de la page, commençant par « / ». */
  path: string;
  image?: string;
  /** Données structurées schema.org, insérées en JSON-LD. */
  jsonLd?: JsonLd[];
};

export function absoluteUrl(path: string) {
  return path === "/" ? `${siteConfig.siteUrl}/` : `${siteConfig.siteUrl}${path}`;
}

/**
 * Balises SEO d'une page : titre, description, lien canonique, Open Graph,
 * Twitter et données structurées. À utiliser dans le `head()` de chaque route.
 */
export function pageHead({ title, description, path, image = DEFAULT_IMAGE, jsonLd = [] }: PageSeo) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: "Haayo, covoiturage entre les régions du Sénégal" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({
      type: "application/ld+json",
      // « < » échappé : le JSON ne peut pas fermer la balise <script>.
      children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
    })),
  };
}

/** L'entreprise, reprise sur toutes les pages qui en ont besoin. */
export const organizationLd: JsonLd = {
  "@type": "Organization",
  "@id": `${siteConfig.siteUrl}/#organisation`,
  name: "Haayo",
  legalName: "ALD Compagnie",
  url: siteConfig.siteUrl,
  logo: absoluteUrl("/favicon.png"),
  email: siteConfig.supportEmail,
  telephone: "+221775987511",
  address: { "@type": "PostalAddress", addressLocality: "Malika, Dakar", addressCountry: "SN" },
  areaServed: { "@type": "Country", name: "Sénégal" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: "+221775987511",
    email: siteConfig.supportEmail,
    availableLanguage: ["French"],
    areaServed: "SN",
  },
};

export function faqLd(items: [string, string][]): JsonLd {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
