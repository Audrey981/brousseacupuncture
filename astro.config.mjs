// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';
import { pageDepuisChemin, urlAbsolue, langues, locales } from './src/i18n/routes.ts';

// BASE_PATH : préfixe des URL quand le site n'est pas à la racine du domaine
// (ex. « /mon-depot » pour un site de projet GitHub Pages). Vide sur l'hébergement définitif.
const base = process.env.BASE_PATH || '/';

// Pages exclues du plan du site
const exclues = ['/404'];

export default defineConfig({
  site: siteConfig.url,
  base,
  trailingSlash: 'never',
  // « contact.html » plutôt que « contact/index.html » : URL sans « / » final
  // sur GitHub Pages comme sur Apache (production), voir public/.htaccess.
  build: { format: 'file' },
  // Scripts toujours servis en fichiers .js (jamais intégrés dans le HTML),
  // pour respecter la politique de sécurité « script-src 'self' ».
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    sitemap({
      filter: (page) => !exclues.some((p) => new URL(page).pathname.endsWith(p)),
      // Chaque page déclare ses deux versions (anglais / français) dans le plan du site,
      // avec l'adresse exacte de la canonique (accueil anglais avec « / », les autres sans).
      serialize(item) {
        const chemin = new URL(item.url).pathname.replace(base === '/' ? '' : base, '');
        const trouve = pageDepuisChemin(chemin);
        if (!trouve) return item;
        return {
          ...item,
          url: urlAbsolue(trouve.page, trouve.lang),
          links: [
            ...langues.map((l) => ({ lang: locales[l].hreflang, url: urlAbsolue(trouve.page, l) })),
            { lang: 'x-default', url: urlAbsolue(trouve.page, 'en') },
          ],
        };
      },
    }),
  ],
});
