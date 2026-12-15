# Produit — Sebastian Brousse, acupuncteur

<!-- Premier jet rédigé à partir du README, de CONTENU-A-VALIDER.md et de MOTS-CLES.md.
     Les points « À définir » sont à trancher avec Sebastian. -->

## Le client en une phrase

Acupuncteur japonais (Toyohari, Shonishin, moxibustion) qui exerce une moitié de l'année à
**Bristol** (Angleterre) et l'autre à **Sainte-Anne-sur-Vilaine** (Ille-et-Vilaine, près de Redon).

## À qui s'adresse le site

- **Visiteurs principaux** : patients des deux pays qui cherchent un acupuncteur près de chez eux,
  notamment parents de bébés et d'enfants (Shonishin) et femmes en projet de grossesse ou enceintes.
  Anglophones à Bristol et en Bretagne, francophones en Bretagne et à Bristol.
- **Visiteurs secondaires** : personnes intéressées par les ateliers moxa et les formations.
- **Ce qui les freine** : ne pas savoir s'il est présent en ce moment dans leur pays, ne pas connaître
  les tarifs, douter d'une pratique peu connue (acupuncture japonaise, aiguilles sur un bébé).

## À quoi sert le site

Faire prendre **rendez-vous** au bon cabinet, au bon moment de l'année.

## Comment on saura que ça marche

À définir avec Sebastian : nombre de demandes de rendez-vous par mois et par pays ?
Mesure : Search Console quelques semaines après la mise en ligne (pas de traceur sur le site),
et question « comment m'avez-vous trouvé ? » au premier rendez-vous.

## Positionnement

Une acupuncture japonaise douce, avec très peu d'aiguilles ou sans aiguille chez l'enfant, portée par
un praticien formé au Japon et en Angleterre. À définir : ce que Sebastian veut mettre en avant
face aux acupuncteurs « classiques » de Bristol et de Redon.

## Ce qui est prévu, et ce qui ne l'est pas

- **Dans le projet** : site bilingue (anglais par défaut, français sous `/fr`), pages par soin,
  calendrier de présence, tarifs, actualités, ateliers, galerie, tous modifiables par Sebastian
  dans Pages CMS.
- **Hors projet** : réservation en ligne (à confirmer), reprise de l'ancien site acupuncture-enfants.fr
  (abandonné, aucune redirection).
- **Contraintes** : aucune promesse de guérison ni page ciblant une maladie (ASA/CAP au Royaume-Uni,
  DGCCRF en France) ; hébergement et domaine chez Amen, aux noms de Sebastian ; dépôt transféré
  dans son organisation GitHub en fin de projet.

## Identité

Cerisier (sakura), kanji décoratifs en SVG, photos réelles du cabinet et des soins.
Ton : à définir (calme, rassurant, pédagogique ?).

## Preuves disponibles

Diplômes et adhésions (Lic.Ac., BA Oxford Brookes, British Acupuncture Council, UFPMTC, associations
Toyohari), plus de dix ans de pratique, séminaires au Japon. Tout est à confirmer, voir
CONTENU-A-VALIDER.md. Manquent : avis de patients (si la réglementation le permet).

## Principes du projet

1. On sait en un coup d'œil où est Sebastian en ce moment.
2. Les tarifs sont affichés dans les deux pays.
3. Une version par langue, écrite pour son pays, pas une traduction mot à mot.
4. Rassurer sans promettre de résultat de santé.
5. Sebastian met son site à jour seul, sans faire appel à Audrey.

## Accessibilité et respect des visiteurs

Sans cookie, sans traceur, sans ressource chargée depuis un site tiers (vérifié par
`npm run check-externes`) ; images avec `alt` ; HTML sémantique (vérifié par `npm run check-seo`).
