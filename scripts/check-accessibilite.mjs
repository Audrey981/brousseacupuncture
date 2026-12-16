// Audit d'accessibilité (axe-core, WCAG 2.2 A et AA + bonnes pratiques) de toutes les pages
// de dist/, sur ordinateur et sur mobile. À lancer après `npm run build`.
// Échoue s'il reste une violation. Animations réduites : l'apparition au défilement
// (data-apparition) fausserait sinon la mesure des contrastes.
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { demarrer, pages } from './lib/serveur.mjs';

const formats = [
  { nom: 'ordinateur', viewport: { width: 1280, height: 800 } },
  { nom: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
];
const regles = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const serveur = await demarrer();
const liste = await pages();
const navigateur = await chromium.launch();
let total = 0;

try {
  for (const format of formats) {
    const contexte = await navigateur.newContext({ ...format, reducedMotion: 'reduce' });
    const page = await contexte.newPage();
    for (const chemin of liste) {
      await page.goto(serveur.url + chemin, { waitUntil: 'load' });
      const { violations } = await new AxeBuilder({ page }).withTags(regles).analyze();
      for (const v of violations) {
        total += v.nodes.length;
        console.error(`✗ ${chemin} (${format.nom}) : ${v.id} – ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.error(`    ${n.target.join(' ')}`);
        console.error(`    ${v.helpUrl}`);
      }
    }
    await contexte.close();
  }
} finally {
  await navigateur.close();
  await serveur.fermer();
}

if (total) {
  console.error(`\n${total} défaut(s) d'accessibilité sur ${liste.length} pages.`);
  process.exit(1);
}
console.log(`✓ ${liste.length} pages vérifiées sur ordinateur et mobile : aucun défaut d'accessibilité (WCAG 2.2 AA, axe-core).`);
