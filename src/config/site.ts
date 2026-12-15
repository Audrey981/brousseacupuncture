// src/config/site.ts
// ─────────────────────────────────────────────────────────────
// Configuration du site de Sebastian Brousse (acupuncture japonaise).
// Les textes propres à chaque langue sont dans src/i18n/ui.ts,
// les adresses des pages dans src/i18n/routes.ts.
// Les contenus modifiables par le client (bandeau, calendrier, tarifs,
// actualités, ateliers, galerie) sont dans src/content/ (Pages CMS).
// ─────────────────────────────────────────────────────────────

/** Hébergeurs déjà utilisés. Vérifier les coordonnées sur le site de l'hébergeur avant mise en ligne. */
export const hebergeurs = {
  githubPages: {
    nom: "GitHub, Inc.",
    adresse: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
    site: "https://pages.github.com",
  },
  /** Hébergement définitif : pas encore choisi. À remplir avant la mise en ligne. */
  production: {
    nom: "À COMPLÉTER (hébergeur)",
    adresse: "À COMPLÉTER",
    site: "",
  },
} as const;

export interface Cabinet {
  /** Identifiant (données structurées) */
  id: 'france' | 'uk';
  nom: { en: string; fr: string };
  rue: string;
  ville: string;
  codePostal: string;
  region: string;
  pays: 'FR' | 'GB';
  paysNom: { en: string; fr: string };
  /** Lien vers la carte (nouvel onglet, rien n'est chargé sur le site) */
  /** Lien « Voir sur une carte » (page Contact et données structurées).
   *  Quand la fiche Google Business Profile existe : y mettre son lien de partage (maps.app.goo.gl/…). */
  carteUrl: string;
  /** Villes et secteurs desservis (textes et données structurées) */
  zone: string[];
}

export const siteConfig = {
  // Identité
  name: "Sebastian Brousse",
  // Nom court (manifeste, logo)
  nomCourt: "Brousse Acupuncture",
  // Domaine définitif, sans « / » final. Sert aux liens canoniques, au plan du site et au robots.txt.
  url: "https://brousseacupuncture.com",
  defaultOgImage: "/og-image.jpg", // image de partage (1200 × 630), dans public/
  themeColor: "#B3262E",

  praticien: {
    nom: "Sebastian Brousse",
    titres: "B.A. (Hons), Lic.Ac.",
  },

  // Coordonnées communes aux deux pays (SMS / WhatsApp / e-mail)
  telephone: "+33679009866",
  telephoneAffiche: "+33 6 79 00 98 66",
  whatsapp: "https://wa.me/33679009866",
  email: "brousseacupuncture@gmail.com",
  facebook: "",
  instagram: "",

  // Les deux cabinets : la France d'abord (siège de l'activité), puis l'Angleterre
  cabinets: [
    {
      id: 'france',
      nom: { en: "Clinic in Brittany (France)", fr: "Cabinet en Bretagne" },
      rue: "1 La Cossais",
      ville: "Sainte-Anne-sur-Vilaine",
      codePostal: "35390",
      region: "Ille-et-Vilaine, Bretagne",
      pays: 'FR',
      paysNom: { en: "France", fr: "France" },
      carteUrl: "https://www.openstreetmap.org/search?query=1%20La%20Cossais%2035390%20Sainte-Anne-sur-Vilaine",
      zone: ["Sainte-Anne-sur-Vilaine", "Redon", "Rennes", "Nantes", "Vannes", "Ille-et-Vilaine", "Loire-Atlantique", "Morbihan"],
    },
    {
      id: 'uk',
      nom: { en: "Clinic in Bristol (UK)", fr: "Cabinet à Bristol (Angleterre)" },
      rue: "6 Rowland Avenue",
      ville: "Bristol",
      codePostal: "BS16 1BN",
      region: "England",
      pays: 'GB',
      paysNom: { en: "United Kingdom", fr: "Royaume-Uni" },
      carteUrl: "https://www.openstreetmap.org/search?query=6%20Rowland%20Avenue%20Bristol%20BS16%201BN",
      zone: ["Bristol", "Bath", "South Gloucestershire", "Somerset"],
    },
  ] as Cabinet[],

  // Mentions légales (droit français : l'éditeur est établi en France)
  legal: {
    raisonSociale: "Sebastian Brousse",
    formeJuridique: "Entreprise individuelle",
    siret: "502 728 967 00055",
    tvaIntra: "",
    adresseSiege: "1 La Cossais, 35390 Sainte-Anne-sur-Vilaine, France",
    directeurPublication: "Sebastian Brousse",
    identiteGraphique: "",
  },
  hebergeur: hebergeurs.production as { nom: string; adresse: string; site: string },

  // Crédits affichés dans le pied de page
  creditsPhotos: null as null | { nom: string; url?: string },
  createur: { nom: "Pas à page", url: "https://pasapage.fr" },
};

/** Ville et code postal dans l'ordre du pays : « 35390 Sainte-Anne-sur-Vilaine » / « Bristol BS16 1BN » */
export function villeCodePostal(c: Cabinet): string {
  return c.pays === 'GB' ? `${c.ville} ${c.codePostal}` : `${c.codePostal} ${c.ville}`;
}
