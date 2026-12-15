// Contenus modifiables par Sebastian dans Pages CMS (voir .pages.yml à la racine).
// Chaque texte existe en anglais (_en) et en français (_fr) : si le français est vide,
// la version française du site affiche le texte anglais.
// Images : déposées par Pages CMS dans src/assets/uploads/ (chemins relatifs « ../../assets/uploads/… »).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texte = z.string().optional().default('');

/** Actualités (page d'accueil) */
const news = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/news' }),
  schema: ({ image }) => z.object({
    published: z.boolean().default(true),
    date: z.coerce.date(),
    title_en: z.string(),
    title_fr: texte,
    text_en: z.string(),
    text_fr: texte,
    image: image().optional().nullable(),
    image_alt_en: texte,
    image_alt_fr: texte,
  }),
});

/** Ateliers & formations */
const workshops = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/workshops' }),
  schema: ({ image }) => z.object({
    published: z.boolean().default(true),
    title_en: z.string(),
    title_fr: texte,
    // Dates : facultatives (« dates à venir »). Après la date de fin, l'atelier passe dans « Ateliers passés ».
    start: z.coerce.date().optional().nullable(),
    end: z.coerce.date().optional().nullable(),
    dates_en: texte,
    dates_fr: texte,
    place: texte,
    country: z.enum(['france', 'uk', 'online']).default('france'),
    language: z.enum(['en', 'fr', 'both']).default('both'),
    audience_en: texte,
    audience_fr: texte,
    price: texte,
    summary_en: z.string(),
    summary_fr: texte,
    details_en: texte,
    details_fr: texte,
    booking_url: texte,
    image: image().optional().nullable(),
    image_alt_en: texte,
    image_alt_fr: texte,
  }),
});

/** Réglages : bandeau, calendrier des cabinets, tarifs, galerie (un fichier chacun) */
const settings = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/settings' }),
  schema: ({ image }) => z.object({
    // banner.yml
    show: z.boolean().optional(),
    text_en: z.string().optional(),
    text_fr: z.string().optional(),
    link_label_en: z.string().optional(),
    link_label_fr: z.string().optional(),
    link: z.string().optional(),
    // calendar.yml
    periods: z.array(z.object({
      country: z.enum(['france', 'uk']),
      start: z.coerce.date(),
      end: z.coerce.date(),
      note_en: texte,
      note_fr: texte,
    })).optional(),
    // fees.yml
    france: z.array(z.object({
      label_en: z.string(),
      label_fr: z.string(),
      first: texte,
      treatment: texte,
    })).optional(),
    uk: z.array(z.object({
      label_en: z.string(),
      label_fr: z.string(),
      first: texte,
      treatment: texte,
    })).optional(),
    note_en: z.string().optional(),
    note_fr: z.string().optional(),
    // gallery.yml
    photos: z.array(z.object({
      image: image(),
      alt_en: z.string(),
      alt_fr: texte,
      caption_en: texte,
      caption_fr: texte,
    })).optional(),
  }),
});

export const collections = { news, workshops, settings };
