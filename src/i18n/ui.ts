// Textes communs à toutes les pages (en-tête, pied de page, boutons), dans les deux langues.
import type { Lang, PageKey } from './routes.ts';

export const ui = {
  en: {
    skip: 'Skip to content',
    homeAria: 'Home page',
    tagline: 'Japanese acupuncture',
    mainNav: 'Main navigation',
    openMenu: 'Open the main menu',
    treatments: 'Treatments',
    switchTo: 'Version française',
    switchShort: 'FR',
    call: 'Text',
    newTab: '(new tab)',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    contactTitle: 'Contact',
    browse: 'Browse',
    legalTitle: 'Legal',
    clinicsTitle: 'Clinics',
    smsWhatsapp: 'SMS or WhatsApp',
    credits: 'Photo credits:',
    madeBy: 'Website by',
    backToTop: 'Back to top',
    readMore: 'Read more',
    // Bandeau
    bannerLabel: 'Practice news',
    // Galerie
    enlarge: 'Enlarge the picture:',
    enlarged: 'Enlarged picture',
    close: 'Close',
    prev: 'Previous picture',
    next: 'Next picture',
    swipeHint: 'Swipe, use the arrow keys or the buttons to browse',
  },
  fr: {
    skip: 'Aller au contenu',
    homeAria: "Page d'accueil",
    tagline: 'Acupuncture japonaise',
    mainNav: 'Navigation principale',
    openMenu: 'Ouvrir le menu principal',
    treatments: 'Soins',
    switchTo: 'English version',
    switchShort: 'EN',
    call: 'Envoyer un SMS au',
    newTab: '(nouvel onglet)',
    breadcrumb: "Fil d'Ariane",
    home: 'Accueil',
    contactTitle: 'Contact',
    browse: 'Parcourir',
    legalTitle: 'Informations légales',
    clinicsTitle: 'Cabinets',
    smsWhatsapp: 'SMS ou WhatsApp',
    credits: 'Crédits photos :',
    madeBy: 'Site réalisé par',
    backToTop: 'Retour en haut',
    readMore: 'Lire la suite',
    bannerLabel: 'Actualité du cabinet',
    enlarge: "Agrandir l'image :",
    enlarged: 'Image agrandie',
    close: 'Fermer',
    prev: 'Image précédente',
    next: 'Image suivante',
    swipeHint: 'Balayage, flèches du clavier ou boutons pour naviguer',
  },
} as const;

/** Intitulés des pages (menu, pied de page, fil d'Ariane) */
export const nomsPages: Record<PageKey, Record<Lang, string>> = {
  home:        { en: 'Japanese acupuncture',  fr: 'Acupuncture japonaise' },
  moxibustion: { en: 'Moxibustion',           fr: 'Moxibustion' },
  children:    { en: 'Babies & children',     fr: 'Bébés & enfants' },
  fertility:   { en: 'Fertility & pregnancy', fr: 'Fertilité & grossesse' },
  facial:      { en: 'Facial acupuncture',    fr: 'Acupuncture faciale' },
  ear:         { en: 'Ear acupuncture',       fr: 'Auriculothérapie' },
  gallery:     { en: 'Gallery',               fr: 'Galerie' },
  workshops:   { en: 'Workshops & courses',   fr: 'Ateliers & formations' },
  about:       { en: 'About',                 fr: 'À propos' },
  contact:     { en: 'Contact & clinics',     fr: 'Contact & cabinets' },
  legal:       { en: 'Legal notice',          fr: 'Mentions légales' },
  privacy:     { en: 'Privacy',               fr: 'Confidentialité' },
};

/** Les soins (sous-menu « Treatments / Soins ») */
export const pagesSoins: PageKey[] = ['children', 'fertility', 'moxibustion', 'facial', 'ear'];

/** Menu principal, après le sous-menu des soins */
export const pagesMenu: PageKey[] = ['workshops', 'gallery', 'about', 'contact'];

export const pagesLegales: PageKey[] = ['legal', 'privacy'];

/** Date lisible dans la langue de la page */
export function formatDate(iso: string | Date, lang: Lang, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  const d = typeof iso === 'string' ? new Date(`${iso.slice(0, 10)}T12:00:00`) : iso;
  return d.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', options);
}

/** Période lisible : « 1 March – 10 April 2027 » / « du 1er mars au 10 avril 2027 » */
export function formatPeriode(debut: string | Date, fin: string | Date, lang: Lang) {
  const d = typeof debut === 'string' ? new Date(`${debut.slice(0, 10)}T12:00:00`) : debut;
  const f = typeof fin === 'string' ? new Date(`${fin.slice(0, 10)}T12:00:00`) : fin;
  const memeAnnee = d.getFullYear() === f.getFullYear();
  const optsDebut: Intl.DateTimeFormatOptions = memeAnnee ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' };
  const optsFin: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  if (lang === 'fr') {
    const jour = (x: Date, o: Intl.DateTimeFormatOptions) =>
      x.toLocaleDateString('fr-FR', o).replace(/^1 /, '1er ');
    return `du ${jour(d, optsDebut)} au ${jour(f, optsFin)}`;
  }
  return `${d.toLocaleDateString('en-GB', optsDebut)} – ${f.toLocaleDateString('en-GB', optsFin)}`;
}
