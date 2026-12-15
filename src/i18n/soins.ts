// Présentation courte de chaque soin (cartes de l'accueil et « autres soins » en bas des pages).
import type { Lang, PageKey } from './routes.ts';

export const cartesSoins: Record<Lang, { page: PageKey; kanji: string; texte: string }[]> = {
  en: [
    { page: 'children', kanji: '小児針', texte: 'Shonishin, the Japanese paediatric method: gentle stroking and tapping, no needles inserted.' },
    { page: 'fertility', kanji: '命', texte: 'Calm, attentive support while trying to conceive, during pregnancy and after the birth.' },
    { page: 'moxibustion', kanji: '灸', texte: 'The gentle warmth of Japanese mugwort, used in the clinic and taught for home care.' },
    { page: 'facial', kanji: '顔', texte: 'Fine needles and gentle techniques for the face, always within a whole-body treatment.' },
    { page: 'ear', kanji: '耳', texte: 'Treatment of points on the ear, on its own or alongside a body session.' },
  ],
  fr: [
    { page: 'children', kanji: '小児針', texte: "Le Shonishin, méthode pédiatrique japonaise : effleurements et tapotements, sans aiguille piquée." },
    { page: 'fertility', kanji: '命', texte: "Un accompagnement doux et attentif pendant le projet de grossesse, la grossesse et après la naissance." },
    { page: 'moxibustion', kanji: '灸', texte: "La chaleur douce de l'armoise japonaise, au cabinet et en soins à la maison." },
    { page: 'facial', kanji: '顔', texte: "Aiguilles très fines et techniques douces pour le visage, toujours avec un soin du corps entier." },
    { page: 'ear', kanji: '耳', texte: "Le soin de points situés sur l'oreille, seul ou en complément d'une séance." },
  ],
};
