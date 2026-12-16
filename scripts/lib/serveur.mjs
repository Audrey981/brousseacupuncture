// Petit serveur statique pour les audits : sert dist/ comme l'hébergeur
// (adresses sans .html, /fr -> fr.html), et liste les pages du site.
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json'
};

async function fichier(racine, chemin) {
  const essais = chemin.endsWith('/')
    ? [join(chemin, 'index.html')]
    : extname(chemin) ? [chemin] : [`${chemin}.html`, join(chemin, 'index.html')];
  for (const e of essais) {
    const complet = join(racine, e);
    if (!complet.startsWith(racine)) continue;
    try {
      if ((await stat(complet)).isFile()) return complet;
    } catch {}
  }
  return null;
}

/** Démarre le serveur sur un port libre ; renvoie { url, fermer }. */
export async function demarrer(racine = join(process.cwd(), 'dist')) {
  const serveur = createServer(async (req, res) => {
    const chemin = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const trouve = await fichier(racine, chemin);
    const cible = trouve ?? join(racine, '404.html');
    try {
      const contenu = await readFile(cible);
      res.writeHead(trouve ? 200 : 404, { 'Content-Type': types[extname(cible)] ?? 'application/octet-stream' });
      res.end(contenu);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((ok) => serveur.listen(0, '127.0.0.1', ok));
  return {
    url: `http://127.0.0.1:${serveur.address().port}`,
    fermer: () => new Promise((ok) => serveur.close(ok))
  };
}

/** Adresses de toutes les pages HTML de dist/ (sans .html, comme en ligne). */
export async function pages(racine = join(process.cwd(), 'dist')) {
  const liste = [];
  async function parcourir(dossier) {
    for (const e of await readdir(dossier, { withFileTypes: true })) {
      const complet = join(dossier, e.name);
      if (e.isDirectory()) {
        if (e.name !== '_astro') await parcourir(complet);
      } else if (e.name.endsWith('.html')) {
        const rel = relative(racine, complet).split(sep).join('/').replace(/\.html$/, '');
        liste.push(rel === 'index' ? '/' : `/${rel.replace(/\/index$/, '')}`);
      }
    }
  }
  await parcourir(racine);
  return liste.sort();
}
