// Données structurées (JSON-LD) : praticien, cabinets, pages de soins.
// Elles doivent rester cohérentes avec ce qui est affiché sur les pages.
import { siteConfig, type Cabinet } from '../config/site.ts';
import { absoluteUrl } from './url.ts';
import { urlAbsolue, type Lang, type PageKey } from '../i18n/routes.ts';
import { nomsPages, ui } from '../i18n/ui.ts';

export const racine = absoluteUrl(siteConfig.url);

/** Sebastian Brousse */
export function praticien(lang: Lang) {
  return {
    "@type": "Person",
    "@id": `${racine}/#praticien`,
    "name": siteConfig.praticien.nom,
    "jobTitle": lang === 'fr' ? "Acupuncteur (acupuncture japonaise)" : "Acupuncturist (Japanese acupuncture)",
    "url": urlAbsolue('about', lang),
    "email": siteConfig.email,
    "telephone": siteConfig.telephone,
    "knowsLanguage": ["en", "fr"],
    "knowsAbout": ["Japanese acupuncture", "Toyohari", "Shonishin", "Moxibustion", "Five Element acupuncture"],
    "workLocation": siteConfig.cabinets.map((c) => ({ "@id": `${racine}/#cabinet-${c.id}` }))
  };
}

/** Un cabinet (France ou Angleterre) */
export function cabinet(c: Cabinet, lang: Lang, image: string) {
  return {
    "@type": "HealthAndBeautyBusiness",
    "@id": `${racine}/#cabinet-${c.id}`,
    "name": `${siteConfig.name} – ${c.nom[lang]}`,
    "description": lang === 'fr'
      ? `Acupuncture japonaise douce pour bébés, enfants et adultes à ${c.ville}.`
      : `Gentle Japanese acupuncture for babies, children and adults in ${c.ville}.`,
    "image": image,
    "url": urlAbsolue('contact', lang),
    // Lien de la carte : à remplacer par celui de la fiche Google Business Profile (site.ts, carteUrl)
    "hasMap": c.carteUrl,
    "telephone": siteConfig.telephone,
    "email": siteConfig.email,
    "founder": { "@id": `${racine}/#praticien` },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": c.rue,
      "addressLocality": c.ville,
      "postalCode": c.codePostal,
      "addressRegion": c.region,
      "addressCountry": c.pays
    },
    "areaServed": c.zone.map((nom) => ({ "@type": "Place", "name": nom })),
    "knowsLanguage": ["en", "fr"]
  };
}

/** Fil d'Ariane « Accueil › Page » */
export function filAriane(page: PageKey, lang: Lang) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${urlAbsolue(page, lang)}#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": ui[lang].home, "item": urlAbsolue('home', lang) },
      { "@type": "ListItem", "position": 2, "name": nomsPages[page][lang], "item": urlAbsolue(page, lang) }
    ]
  };
}

/** Page de soin : le service proposé dans les deux cabinets */
export function service(page: PageKey, lang: Lang, description: string) {
  return {
    "@type": "Service",
    "@id": `${urlAbsolue(page, lang)}#service`,
    "name": nomsPages[page][lang],
    "serviceType": nomsPages[page][lang],
    "description": description,
    "url": urlAbsolue(page, lang),
    "provider": siteConfig.cabinets.map((c) => ({ "@id": `${racine}/#cabinet-${c.id}` })),
    "areaServed": siteConfig.cabinets.flatMap((c) => c.zone.slice(0, 3).map((nom) => ({ "@type": "Place", "name": nom })))
  };
}

/** Questions fréquentes de la page (affichées sur la page) */
export function faqPage(page: PageKey, lang: Lang, faq: { question: string; reponse: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${urlAbsolue(page, lang)}#faq`,
    "mainEntity": faq.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.reponse }
    }))
  };
}
