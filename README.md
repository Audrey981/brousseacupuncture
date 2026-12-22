# brousseacupuncture.com

Site de **Sebastian Brousse**, acupuncteur japonais (Toyohari, Shonishin, moxibustion),
installé une moitié de l'année à **Bristol** (Angleterre) et l'autre à **Sainte-Anne-sur-Vilaine**
(Ille-et-Vilaine). Réalisé par Pas à page à partir du modèle `Audrey981/astro-template`.

Dépôt : [`brousse-acupuncture/brousseacupuncture`](https://github.com/brousse-acupuncture/brousseacupuncture)
(organisation GitHub de Sebastian). Préproduction : https://brousse-acupuncture.github.io/brousseacupuncture/

Astro, site statique bilingue (anglais par défaut, français sous `/fr`), **sans cookie,
sans traceur, sans ressource chargée depuis un site tiers**. Contenus modifiables par Sebastian
dans **Pages CMS** ; mise en ligne automatique chez l'hébergeur après chaque modification
(hébergement et nom de domaine prévus chez Amen, comptes pas encore créés : voir « Mise en ligne »).
L'ancien site (acupuncture-enfants.fr) n'est pas conservé : aucune redirection à prévoir.

À relire avec Sebastian avant la mise en ligne : [`CONTENU-A-VALIDER.md`](CONTENU-A-VALIDER.md).
Mots-clés visés par chaque page : [`MOTS-CLES.md`](MOTS-CLES.md).

## Commandes

| Commande | Action |
| :-- | :-- |
| `npm install` | Installe les dépendances (Node 22.12 ou plus) |
| `npm run dev` | Serveur local sur `localhost:4321` |
| `npm run build` | Site de production dans `dist/` |
| `npm run build:github` | Même chose, en « noindex » (préproduction) |
| `npm run preview` | Prévisualise `dist/` |
| `npm run check-externes` | Vérifie `dist/` : aucune ressource externe, aucun script inline, aucun traceur |
| `npm run check-seo` | Vérifie `dist/` : canoniques, hreflang réciproques, plan du site, H1, titres, images, JSON-LD, Open Graph |
| `npm run check-securite` | Aucun secret dans le dépôt, en-têtes de sécurité et HTTPS dans `.htaccess`, pas de script dans le HTML, aucune faille élevée dans les dépendances |
| `npm run check-accessibilite` | axe-core (WCAG 2.2 AA) sur toutes les pages, ordinateur et mobile |
| `npm run check-performance` | Lighthouse mobile sur toutes les pages : performance ≥ 90, accessibilité, bonnes pratiques et SEO ≥ 95 |
| `npm run audits` | Construit le site et lance tous les contrôles ci-dessus |

Les audits d'accessibilité et de performance utilisent Chromium. Sur une nouvelle machine,
l'installer une fois : `npx playwright install chromium`.

## Organisation

| Dossier / fichier | Contenu |
| :-- | :-- |
| `src/config/site.ts` | Nom, domaine, coordonnées, **les deux cabinets**, mentions légales, hébergeur |
| `src/i18n/routes.ts` | Correspondance des adresses anglaises et françaises (slugs traduits) |
| `src/i18n/ui.ts` | Textes communes (menu, boutons, pied de page) et formats de date |
| `src/i18n/soins.ts` | Textes des cartes « soins » |
| `src/views/*.astro` | **Contenu des pages**, version anglaise et française côte à côte |
| `src/pages/` et `src/pages/fr/` | Fichiers minces qui affichent une vue dans une langue |
| `src/content/` | Contenus modifiables dans Pages CMS (bandeau, calendrier, tarifs, actualités, ateliers, galerie) |
| `src/assets/uploads/` | Photos envoyées depuis Pages CMS |
| `src/images/` | Logo, cerisier, photos des pages (améliorées, voir plus bas) |
| `src/data/kanji.json` | Tracés SVG des kanji décoratifs (pas de police japonaise à charger) |
| `src/utils/schema.ts` | Données structurées (praticien, deux cabinets, service, FAQ, fil d'Ariane) |

### Adresses des pages

| Anglais | Français |
| :-- | :-- |
| `/` | `/fr` |
| `/moxibustion` | `/fr/moxibustion` |
| `/babies-children` | `/fr/bebes-enfants` |
| `/fertility-pregnancy` | `/fr/fertilite-grossesse` |
| `/facial-acupuncture` | `/fr/acupuncture-faciale` |
| `/ear-acupuncture` | `/fr/auriculotherapie` |
| `/gallery` | `/fr/galerie` |
| `/workshops-courses` | `/fr/ateliers-formations` |
| `/about` | `/fr/a-propos` |
| `/contact` | `/fr/contact` |
| `/legal-notice`, `/privacy` | `/fr/mentions-legales`, `/fr/confidentialite` |

Pour un lien interne : `lien('contact', lang)` (de `src/i18n/routes.ts`), jamais d'adresse en dur.

## SEO bilingue

- Une page par langue, chacune avec sa canonique, ses balises `hreflang` (`en`, `fr`, `x-default` → anglais)
  et les mêmes liens dans le plan du site (`sitemap-index.xml`). `check-seo` vérifie qu'ils sont réciproques.
- Ciblage par **langue** et non par pays (`en` et non `en-GB`) : les anglophones installés en Bretagne
  trouvent la version anglaise, les Français de Bristol la version française.
- Textes adaptés à chaque pays (termes NHS/GP/midwife côté anglais ; sage-femme, médecin traitant,
  communes bretonnes côté français), et non une traduction mot à mot.
- Deux entités `HealthAndBeautyBusiness` (Bristol et Sainte-Anne-sur-Vilaine) reliées au même praticien.
- **À faire par Sebastian** : deux fiches Google Business Profile (une par cabinet), avec le même nom,
  le même téléphone et un lien vers `https://brousseacupuncture.com/contact` (Bristol) et
  `https://brousseacupuncture.com/fr/contact` (France). Les horaires « saisonniers » s'y indiquent
  en fermetures temporaires.
  Une fois les fiches créées, remplacer `carteUrl` de chaque cabinet dans `src/config/site.ts`
  par le lien de partage de la fiche (bouton « Partager » dans Google Maps) : il sert au lien
  « Voir sur une carte » de la page Contact et au champ `hasMap` des données structurées.

## Pages CMS (espace d'édition de Sebastian)

Configuration : `.pages.yml`. Sebastian peut modifier, sans toucher au code :

- le **bandeau** en haut du site (afficher / masquer, texte FR/EN, lien) ;
- le **calendrier** des périodes de présence (France et Angleterre) ;
- les **tarifs** des deux pays ;
- les **actualités** (texte + photo) ;
- les **ateliers & formations** (une fiche par atelier ; les ateliers passés passent seuls dans « passés ») ;
- la **galerie** (photos, textes alternatifs, légendes).

Les champs se terminent par « (anglais) » ou « (français) ». L'anglais est obligatoire ;
si le français est vide, le site français reprend l'anglais.

Mise en place (à faire **dans l'organisation GitHub de Sebastian**, une fois le dépôt transféré) :
1. Se connecter sur [app.pagescms.org](https://app.pagescms.org) avec un compte GitHub
   propriétaire de l'organisation.
2. Installer l'application GitHub « Pages CMS » **sur l'organisation**, en ne lui donnant accès
   qu'au dépôt `brousseacupuncture`.
3. Depuis Pages CMS, inviter les autres personnes qui doivent éditer (par e-mail).

L'installation d'une application GitHub est liée au compte ou à l'organisation qui possède
le dépôt : une installation faite sur le compte d'Audrey ne suit pas le dépôt lors du transfert.

Chaque enregistrement crée un commit sur `main`, ce qui relance la mise en ligne (2 à 3 minutes).
Le site est aussi reconstruit chaque nuit : les périodes et ateliers passés disparaissent d'eux-mêmes.

## Mise en ligne

Workflow : `.github/workflows/deploy.yml`. **Les deux envois sont désactivés par défaut** :
tant que rien n'est réglé, un push sur `main` ne fait rien échouer.

Les réglages se font dans **Settings → Secrets and variables → Actions** du dépôt,
dans l'organisation de Sebastian (ses identifiants d'hébergement restent ainsi à son nom).

### Préproduction (GitHub Pages, facultative)
1. Settings → Pages → Source : **GitHub Actions**.
2. Variable `PREPRODUCTION` = `true`.

Site en `noindex`, `robots.txt` bloquant. GitHub Pages sur un dépôt **privé** demande une offre
payante (GitHub Team) : sinon, rendre le dépôt public — il ne contient aucun secret — ou s'en passer.

### Production (hébergement mutualisé Amen, une fois les comptes créés)

| Type | Nom | Valeur |
| :-- | :-- | :-- |
| Variable | `DEPLOIEMENT` | `true` (active l'envoi) |
| Variable | `FTP_HOST` | serveur indiqué par l'hébergeur |
| Variable | `FTP_DIR` | dossier racine du domaine (souvent `public_html` ou `www`) |
| Variable | `FTP_PROTOCOL` | `sftp` (par défaut) ou `ftps` si l'accès SSH n'est pas disponible |
| Secret | `FTP_USER` | identifiant FTP/SFTP |
| Secret | `FTP_PASSWORD` | mot de passe FTP/SFTP |

**Les identifiants ne vont jamais dans le dépôt**, seulement dans les secrets GitHub.
De préférence un compte FTP dédié, limité au dossier du site.

L'envoi ne se fait que si les contrôles passent (ressources externes, SEO, sécurité, accessibilité). `--delete` retire les anciens
fichiers du dossier, sauf `.well-known/` et `cgi-bin/`. Penser à activer le certificat SSL
(Let's Encrypt) chez l'hébergeur, et à compléter `hebergeurs.production` dans `src/config/site.ts`
(mentions légales).

`public/.htaccess` (testé sur Apache 2.4, le serveur des offres mutualisées courantes) :
HTTPS forcé, redirection de `www.` vers le domaine nu, URL sans `.html` ni `/` final,
vraie page 404, en-têtes de sécurité, cache longue durée pour `/_astro/`.

## Transfert du dépôt à Sebastian

Fait en décembre 2026 : `Audrey981/brousseacupuncture` → `brousse-acupuncture/brousseacupuncture`.
Une copie locale clonée avant le transfert se met à jour avec :
`git remote set-url origin https://github.com/brousse-acupuncture/brousseacupuncture.git`

Étapes suivies :

1. Sebastian crée son compte GitHub puis une organisation (offre gratuite), et invite Audrey
   comme membre ou propriétaire pour la suite du projet.
2. Audrey : Settings → General → Transfer ownership → l'organisation de Sebastian.
3. Dans l'organisation : installer Pages CMS (voir plus haut), puis, quand l'hébergement existe,
   saisir les variables et secrets de production.
4. Lancer le workflow à la main (Actions → Construction et mise en ligne → Run workflow) et vérifier le site.

## Charte graphique

| Rôle | Couleur | Contraste sur blanc |
| :-- | :-- | :-- |
| Rouge (boutons, liens, filets) | `#B3262E` | 6,5:1 |
| Rouge foncé (survol) | `#9E1F27` | 7,8:1 |
| Encre (texte) | `#231F20` | 16:1 |
| Texte secondaire | `#5E5654` | 7,2:1 |
| Washi (fonds clairs) | `#FAF5F0` | — |

Éléments récurrents : branche de **cerisier** (en-têtes de page, appel à l'action, pied de page),
**soleil rouge** derrière les photos, **kanji** verticaux tracés en SVG.

Écarts voulus par rapport à astro-template (validés, à ne pas « corriger ») : filet rouge en haut
des cartes, actualités, cabinets et sous-menu ; FAQ en lignes avec rond rouge ; trait plein sous
l'en-tête ; pied de page à filet de 3 px et titres de colonnes en police de titre ; petites capitales
espacées (sous le nom, menu mobile, sens des kanji) ; encadré à barre rouge ; interlignes 1,75 / 1,25 ;
soulignement rouge animé dans le menu ; bouton de langue à contour fin ; fil d'Ariane avec « · » ;
cartes de soins sans photo, avec kanji ; ombre douce sous les photos. Repris du modèle : tailles de texte, boutons, arrondis
(12 px images et cartes, 20 px boutons), espacements, photos sans cadre.

## Polices

| Police | Usage | Licence |
| :-- | :-- | :-- |
| Shippori Mincho (500, 700) | titres | SIL Open Font License 1.1 |
| Zen Kaku Gothic New (400, 700) | texte | SIL Open Font License 1.1 |

Sous-ensembles latins hébergés dans `src/fonts/`. Les kanji ne dépendent d'aucune police
(tracés extraits de Shippori Mincho, `src/data/kanji.json`).

## Images

Les photos de l'ancien site étaient de faible définition et sans originaux. Elles ont été
agrandies et nettoyées :
- photos **sans visage** : Real-ESRGAN (agrandissement ×4 par réseau de neurones) ;
- photos **avec visage** : EDSR + accentuation légère, plus fidèle (Real-ESRGAN « invente » des traits) ;
- **portrait** : Real-ESRGAN pour le fond, visage restauré par CodeFormer (fidélité maximale,
  mélangé à 60 % avec l'agrandissement simple pour garder les vrais traits).

Le résultat reste limité : de nouvelles photos (portrait, cabinet de Bristol, jardin de moxa)
amélioreront nettement le site. Photos de Sandra Bullock exclues (droits).

## Conventions

Celles du modèle (voir `GUIDE-DU-CODE.md`, dont les exemples citent des composants du modèle
retirés ici) : `--espace-section` / `--marge-page`, `<Image>` d'Astro, apparition au défilement
en CSS (`data-apparition`), `.bouton-fonce` / `.bouton-clair`, liens externes en nouvel onglet
avec `.sr-only`, icônes SVG en trait, aucune ressource externe.

**Formulations de santé** (ASA/CAP au Royaume-Uni, DGCCRF en France) : jamais « traite », « guérit »
ni promesse de résultat ; toujours « en complément du suivi médical ». À respecter aussi dans
les actualités et ateliers saisis dans Pages CMS.

## Avant chaque mise en ligne

Automatique, à chaque push (bloquants dans le workflow) : `check-externes`, `check-seo`,
`check-securite`, `check-accessibilite`. Sur sa machine, avant une livraison : `npm run audits`
(ajoute Lighthouse, trop variable sur les serveurs de GitHub pour bloquer l'envoi).
Les scores 96 de la galerie et des ateliers viennent de l'apparition au défilement, mesurée
pendant le fondu : ce n'est pas un défaut réel.

À la main, une fois en ligne :
- [ ] `http://`, `http://www.`, `https://www.` arrivent sur `https://brousseacupuncture.com/`.
- [ ] `/nimporte-quoi` et `/fr/nimporte-quoi` renvoient une vraie 404.
- [ ] Test des résultats enrichis de Google sur l'accueil et `/babies-children`.
- [ ] Search Console : propriété du domaine, envoi de `/sitemap-index.xml`, pages clés inspectées dans les deux langues.
- [ ] PageSpeed Insights (mobile) sur l'accueil.
