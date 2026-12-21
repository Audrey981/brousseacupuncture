# Contenu à valider avec Sebastian

Premier jet rédigé à partir des documents fournis (ancien site, dépliant, lettre aux patients 2027).
Chaque point ci-dessous est soit une information manquante, soit une affirmation reprise
d'un document ancien qu'il faut confirmer. Une fois réglé, cocher la case.

Les textes des pages sont dans `src/views/` (anglais puis français dans le même fichier).
Le calendrier, les tarifs, le bandeau, les actualités, les ateliers et la galerie se
modifient dans Pages CMS.

## 1. Informations manquantes (bloquantes)

- [ ] **Nom de domaine et hébergement chez Amen** (comptes pas encore créés), puis raison sociale et adresse d'Amen
      pour les mentions légales (`src/config/site.ts`, `hebergeurs.production`, actuellement « À COMPLÉTER »).
- [ ] **Périodes à Bristol** : le calendrier ne contient que les périodes en France.
      Faut-il annoncer les périodes anglaises, ou dire simplement « le reste de l'année à Bristol » ?
- [ ] **Tarifs en Angleterre** (en £) : la page Contact invite pour l'instant à « demander les tarifs en vigueur à Bristol ».
- [ ] **Moyens de paiement** acceptés (FR et UK) : la FAQ de Contact renvoie pour l'instant vers Sebastian.
- [ ] **Adresses publiques** : 6 Rowland Avenue (Bristol) et 1 La Cossais (Sainte-Anne-sur-Vilaine)
      sont-elles bien des lieux de consultation que l'on peut afficher (site, Google, données structurées) ?
      Si l'une est un domicile privé, prévoir « adresse communiquée à la prise de rendez-vous ».
- [ ] **Dates des ateliers moxa** 2027 et lieu exact (la fiche affiche « dates à venir »).
      Tarif de l'atelier ? Nombre de places ?

## 2. Parcours et qualifications (page À propos)

Repris du dépliant et de l'ancien site, à confirmer **à jour en 2027** :

- [ ] Lic.Ac., The College of Traditional Acupuncture, Leamington Spa
- [ ] BA (Hons) Traditional Acupuncture, Oxford Brookes University
- [ ] « Formé auprès de Jean-Marie Lepeltier » : formulation exacte souhaitée ?
- [ ] Membre du **British Acupuncture Council** (membre « overseas ») : toujours valable ?
      Pour exercer à Bristol, l'adhésion pleine est la référence attendue par les patients.
- [ ] Membre de l'**UFPMTC**
- [ ] Membre de l'European Toyohari Association et de la Japanese Toyohari Medical Association
- [ ] Président de **La Porte du Cœur** ; fondateur de **Bambini Refugee** (toujours actifs ? lien vers un site ?)
- [ ] « Pendant plus de dix ans, il a tenu un cabinet à Nantes » (ancien dépliant) : exact ? dates ?

## 3. Pratique (à vérifier par Sebastian)

- [ ] **« Acupuncteur » en France** : l'acupuncture y est juridiquement un acte médical. Confirmer avec
      Sebastian (et l'UFPMTC) la façon dont il peut se présenter sur le site français (voir `MOTS-CLES.md`).
- [ ] Quartier de Bristol du cabinet (BS16 1BN), pour la page Contact et la fiche Google.

- [ ] **Auriculothérapie** : techniques réellement utilisées (aiguilles, graines, aimants, pression…),
      durée de la séance, utilisation chez l'enfant. Texte écrit sans source, page entièrement à relire.
- [ ] **Acupuncture faciale** : « une séance complète dure un peu plus d'une heure », nombre de séances conseillé.
- [ ] **Shonishin** : « des bébés de quelques semaines » ; « quelques minutes pour un bébé,
      quinze à vingt minutes pour un enfant plus grand ».
- [ ] **Fertilité / grossesse** : rien n'est promis (conformité ASA / DGCCRF) ; vérifier que le ton lui convient.
- [ ] Langues de consultation (anglais et français partout ?).

## 4. Photos

- [ ] **Personnes visibles** : la maman et l'enfant (galerie, page Bébés & enfants), le maître
      japonais, le groupe du séminaire Toyohari. Accord pour la diffusion en ligne ? Noms à créditer ?
- [ ] Photos de grossesse (page Fertilité) : accord des personnes.
- [ ] **Illustration du soleil et du cerisier** (accueil, appels à l'action, en-têtes, pied de page) : elle porte
      une signature d'artiste, bien visible en bas à gauche du soleil. Qui l'a dessinée ? Sebastian a-t-il le droit
      de l'utiliser en ligne ? Faut-il créditer l'auteur ? Ne pas effacer la signature.
- [ ] Crédits photo éventuels (photographe de l'ancien site ?).
- [ ] **Portrait (accueil et À propos)** : le visage a été restauré par une IA de restauration de visages
      (CodeFormer), réglée au plus près de l'original et mélangée à la photo agrandie. Sebastian doit
      confirmer qu'il se reconnaît. La photo en herboristerie (visage trop petit pour être restauré)
      n'est plus sur la page À propos, seulement en vignette dans la galerie.
- [ ] Idéalement : nouvelles photos en bonne définition (portrait récent, cabinet de Bristol,
      jardin de moxa). Les photos actuelles ont été améliorées mais restent limitées.

## 5. Textes en anglais

Sebastian fournira sa version anglaise ; la traduction française sera faite à partir de celle-ci,
puis validée par Audrey. En attendant, les deux langues sont un premier jet.

- [ ] Relecture du ton : tout est écrit **à la première personne** (« je »). Seuls les titres de pages,
      les descriptions pour Google et les textes alternatifs des images gardent « Sebastian Brousse »,
      pour le référencement et l'accessibilité.
- [ ] Orthographe retenue : **moxibustion** (forme la plus recherchée en anglais comme en français),
      « moxa » pour la matière.

## 6. Avant la mise en ligne

- [ ] Changer le mot de passe cPanel / FTP de l'hébergement de l'ancien site (il figurait en clair dans un PDF transmis).
- [ ] Créer un compte FTP/SFTP dédié au site et le renseigner dans les secrets GitHub (voir README).
- [ ] Deux fiches Google Business Profile (Bristol et Sainte-Anne-sur-Vilaine).
