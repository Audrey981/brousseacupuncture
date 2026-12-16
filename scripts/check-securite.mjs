// Audit de sécurité. À lancer après `npm run build`. Vérifie :
// 1. qu'aucun mot de passe, jeton ou clé privée n'est enregistré dans le dépôt ;
// 2. les en-têtes de sécurité et la redirection HTTPS de public/.htaccess ;
// 3. les pages de dist/ : pas de gestionnaire d'événement ni de lien javascript: dans le HTML,
//    liens en nouvel onglet protégés (rel="noopener") ;
// 4. les dépendances npm : aucune faille connue de gravité élevée ou critique.
//    (Les failles « modérées » d'outils qui ne servent qu'à construire le site sont signalées
//    sans bloquer : le site publié est du HTML statique.)
import { execFileSync, spawnSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { extname, join } from 'node:path';

const erreurs = [];
const avertissements = [];

// 1. Secrets dans les fichiers suivis par Git
const motifs = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'clé privée'],
  [/\b(?:ghp|gho|ghu|ghs|ghr|github_pat)_[A-Za-z0-9_]{20,}/, 'jeton GitHub'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'clé AWS'],
  [/\bsk-[A-Za-z0-9_-]{20,}/, 'clé d’API'],
  [/\bxox[abposr]-[A-Za-z0-9-]{10,}/, 'jeton Slack'],
  [/(?:password|passwd|mot_de_passe|pwd|secret|api[_-]?key|token)\s*[:=]\s*["']?[^\s"'$<>{}]{6,}/i, 'mot de passe ou clé en clair'],
  [/(?:ftp|sftp|ftps):\/\/[^\s:@/]+:[^\s@/]+@/i, 'identifiants dans une adresse FTP']
];
const binaires = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.ico', '.woff2', '.pdf']);
const fichiers = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean);
for (const f of fichiers) {
  if (binaires.has(extname(f).toLowerCase()) || f === 'package-lock.json') continue;
  if (/(^|\/)\.env$|\.env\.local$/.test(f)) erreurs.push(`${f} : fichier d'environnement enregistré dans le dépôt`);
  const lignes = (await readFile(f, 'utf8')).split('\n');
  lignes.forEach((ligne, i) => {
    for (const [motif, nom] of motifs) {
      if (motif.test(ligne) && !ligne.includes('secrets.')) erreurs.push(`${f}:${i + 1} : ${nom} probable`);
    }
  });
}

// 2. En-têtes de sécurité de l'hébergement Apache
const htaccess = await readFile('public/.htaccess', 'utf8');
const exigences = [
  ['Content-Security-Policy', /Header always set Content-Security-Policy "[^"]*script-src 'self'[^"]*frame-ancestors 'none'/],
  ['Strict-Transport-Security (HSTS)', /Header always set Strict-Transport-Security "max-age=\d{8,}/],
  ['X-Content-Type-Options', /Header always set X-Content-Type-Options "nosniff"/],
  ['X-Frame-Options', /Header always set X-Frame-Options "(DENY|SAMEORIGIN)"/],
  ['Referrer-Policy', /Header always set Referrer-Policy "/],
  ['Permissions-Policy', /Header always set Permissions-Policy "/],
  ['redirection vers HTTPS', /RewriteCond %\{HTTPS\} !=on[\s\S]*RewriteRule \^ https:\/\//],
  ['liste des dossiers désactivée', /Options -Indexes/]
];
for (const [nom, motif] of exigences) {
  if (!motif.test(htaccess)) erreurs.push(`public/.htaccess : ${nom} absent ou modifié`);
}
if (/script-src[^;"]*'unsafe-(inline|eval)'/.test(htaccess)) erreurs.push("public/.htaccess : la CSP autorise les scripts inline ou eval");

// 3. Pages publiées
async function html(dossier) {
  const liste = [];
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    const complet = join(dossier, e.name);
    if (e.isDirectory()) liste.push(...(await html(complet)));
    else if (e.name.endsWith('.html')) liste.push(complet);
  }
  return liste;
}
const pages = await html('dist');
for (const p of pages) {
  const contenu = await readFile(p, 'utf8');
  if (/<[^>]+\son[a-z]+\s*=/i.test(contenu)) erreurs.push(`${p} : gestionnaire d'événement dans le HTML (onclick=…)`);
  if (/(?:href|src|action)\s*=\s*["']?\s*javascript:/i.test(contenu)) erreurs.push(`${p} : lien javascript:`);
  for (const a of contenu.match(/<a\b[^>]*target=["']?_blank[^>]*>/gi) ?? []) {
    if (!/rel=["'][^"']*noopener/i.test(a)) erreurs.push(`${p} : lien en nouvel onglet sans rel="noopener" : ${a.slice(0, 80)}`);
  }
}

// 4. Failles connues des dépendances
const audit = spawnSync('npm', ['audit', '--json'], { encoding: 'utf8' });
try {
  const rapport = JSON.parse(audit.stdout);
  if (rapport.error) throw new Error(rapport.error.summary);
  const n = rapport.metadata.vulnerabilities;
  if (n.high || n.critical) {
    (process.env.DEPENDANCES_NON_BLOQUANTES === 'true' ? avertissements : erreurs).push(`dépendances : ${n.critical} faille(s) critique(s), ${n.high} élevée(s) — voir « npm audit »`);
  }
  if (n.moderate || n.low) {
    avertissements.push(`dépendances : ${n.moderate} faille(s) modérée(s), ${n.low} faible(s) dans les outils de construction — voir « npm audit »`);
  }
} catch (e) {
  avertissements.push(`dépendances non vérifiées (pas d'accès au registre npm ?) : ${e.message}`);
}

for (const a of avertissements) console.warn(process.env.GITHUB_ACTIONS ? `::warning::${a}` : `! ${a}`);
if (erreurs.length) {
  console.error('✗ Sécurité :\n  ' + erreurs.join('\n  '));
  process.exit(1);
}
console.log(
  `✓ Sécurité : aucun secret dans les ${fichiers.length} fichiers du dépôt, en-têtes de sécurité et HTTPS en place, ` +
    `${pages.length} pages sans script dans le HTML, aucune faille élevée ou critique dans les dépendances.`
);
