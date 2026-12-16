// Audit Lighthouse (mobile) de toutes les pages de dist/ : performance, accessibilité,
// bonnes pratiques, SEO. À lancer après `npm run build`, sur sa machine : les scores de
// performance varient selon la puissance de l'ordinateur, d'où une marge dans les seuils.
// Échoue si une page passe sous un seuil.
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from 'playwright';
import { demarrer, pages } from './lib/serveur.mjs';

const seuils = { performance: 90, accessibility: 95, 'best-practices': 95, seo: 95 };
const noms = { performance: 'Performance', accessibility: 'Accessibilité', 'best-practices': 'Bonnes pratiques', seo: 'SEO' };
// La page 404 est volontairement exclue des moteurs (noindex) : pas de score SEO exigé.
const sansSeo = ['/404'];

const serveur = await demarrer();
const liste = await pages();
const chrome = await launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ['--headless=new', '--no-sandbox']
});
const echecs = [];

try {
  console.log('Page'.padEnd(42) + 'Perf  Acc.  B.P.  SEO   CLS    Poids');
  for (const chemin of liste) {
    const { lhr } = await lighthouse(serveur.url + chemin, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: Object.keys(seuils)
    });
    const notes = Object.fromEntries(Object.keys(seuils).map((c) => [c, Math.round(lhr.categories[c].score * 100)]));
    const cls = lhr.audits['cumulative-layout-shift'].numericValue.toFixed(2);
    const poids = Math.round(lhr.audits['total-byte-weight'].numericValue / 1024);
    console.log(
      chemin.padEnd(42) +
        Object.values(notes).map((n) => String(n).padEnd(6)).join('') +
        cls.padEnd(7) + `${poids} Ko`
    );
    for (const [c, min] of Object.entries(seuils)) {
      if (c === 'seo' && sansSeo.includes(chemin)) continue;
      if (notes[c] < min) echecs.push(`${chemin} : ${noms[c]} ${notes[c]} (minimum ${min})`);
    }
  }
} finally {
  chrome.kill();
  await serveur.fermer();
}

if (echecs.length) {
  console.error('\n✗ Sous les seuils :\n  ' + echecs.join('\n  '));
  process.exit(1);
}
console.log(`\n✓ ${liste.length} pages au-dessus des seuils (performance ${seuils.performance}, autres ${seuils.seo}).`);
