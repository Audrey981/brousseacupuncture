// Adresses des pages dans chaque langue.
// L'anglais est la langue par défaut (à la racine), le français est sous /fr.
// Les adresses sont traduites (meilleur référencement dans chaque langue) :
// ce tableau relie les deux versions d'une même page (balises hreflang,
// sélecteur de langue, plan du site).
import { withBase, absoluteUrl } from '../utils/url.ts';
import { siteConfig } from '../config/site.ts';

export const langues = ['en', 'fr'] as const;
export type Lang = (typeof langues)[number];

/** Code hreflang et locale Open Graph de chaque langue */
export const locales: Record<Lang, { hreflang: string; og: string; nom: string; html: string }> = {
  en: { hreflang: 'en', og: 'en_GB', nom: 'English', html: 'en-GB' },
  fr: { hreflang: 'fr', og: 'fr_FR', nom: 'Français', html: 'fr-FR' },
};

export const routes = {
  home:        { en: '',                    fr: 'fr' },
  moxibustion: { en: 'moxibustion',         fr: 'fr/moxibustion' },
  children:    { en: 'babies-children',     fr: 'fr/bebes-enfants' },
  fertility:   { en: 'fertility-pregnancy', fr: 'fr/fertilite-grossesse' },
  facial:      { en: 'facial-acupuncture',  fr: 'fr/acupuncture-faciale' },
  ear:         { en: 'ear-acupuncture',     fr: 'fr/auriculotherapie' },
  gallery:     { en: 'gallery',             fr: 'fr/galerie' },
  workshops:   { en: 'workshops-courses',   fr: 'fr/ateliers-formations' },
  about:       { en: 'about',               fr: 'fr/a-propos' },
  contact:     { en: 'contact',             fr: 'fr/contact' },
  legal:       { en: 'legal-notice',        fr: 'fr/mentions-legales' },
  privacy:     { en: 'privacy',             fr: 'fr/confidentialite' },
} as const;

export type PageKey = keyof typeof routes;

/** Lien interne vers une page, dans une langue (avec le préfixe de base) */
export function lien(page: PageKey, lang: Lang): string {
  return withBase(routes[page][lang]);
}

/** Adresse absolue sur le domaine définitif (canonique, hreflang). L'accueil anglais finit par « / ». */
export function urlAbsolue(page: PageKey, lang: Lang): string {
  const chemin = routes[page][lang];
  return chemin ? absoluteUrl(siteConfig.url, chemin) : `${absoluteUrl(siteConfig.url)}/`;
}

/** Retrouve la page et la langue d'un chemin du plan du site (« /fr/galerie » → gallery, fr) */
export function pageDepuisChemin(chemin: string): { page: PageKey; lang: Lang } | null {
  const propre = chemin.replace(/^\/+|\/+$/g, '');
  for (const [page, versions] of Object.entries(routes)) {
    for (const lang of langues) {
      if (versions[lang] === propre) return { page: page as PageKey, lang };
    }
  }
  return null;
}
