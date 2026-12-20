# Univers Syntropie — beta

Version beta de travail, à coût zéro, de l'univers immersif de Syntropie : la **sculpture cybernétique** rendue navigable. L'œuvre apparaît dès l'ouverture de l'adresse : **un grand espace unique et continu** où **les poésies de Jackson Cardoso Leite circulent en résonance vibratile** parmi plus de trois cents images des archives. Le visiteur y devient progressivement une **entité transsubjective née de son parcours** — immobilités, vitesse, retours, temps auprès des images et des poèmes composent sa forme. Sa présence produit des conséquences : une image longuement contemplée attire des poèmes, leur rencontre modifie un troisième élément de l'espace, et les traces de ces événements persistent pendant la session. La progression avance par la **rencontre des poésies** et élève le **niveau d'articulation** avec le système.

Site statique : un fichier HTML, trois scripts, une feuille de style, 368 images réduites pour le web et le pack de connaissances du concierge épistémique. Zéro serveur, zéro clé API, zéro compte. Hébergeable tel quel sur Netlify, GitHub Pages ou tout serveur de fichiers.

## Ouvrir la beta

```bash
python3 -m http.server 8000
# puis http://127.0.0.1:8000
```

La scène 3D charge A-Frame depuis son CDN officiel (`aframe.io`) ; le reste fonctionne en local. Le chargement avance en deux couches : l'espace, l'anneau, les séries et les poésies arrivent dès l'ouverture ; le labyrinthe complète la scène juste après, ce qui garde le premier affichage léger.

## Le parcours

1. **Le seuil** : l'œuvre apparaît dès l'ouverture — titre, nom de l'artiste, une indication minimale de déplacement. L'accès participant et les informations économiques vivent sur une page secondaire discrète, extérieure au champ de l'œuvre (la page /acces/ du site principal de Syntropie).
2. **La naissance de l'entité** : l'entité émerge progressivement du parcours lui-même. Le moteur observe localement les caractéristiques du déplacement — durée des immobilités, vitesse, fréquence des retours, distance aux images, temps auprès des poèmes, goût des étendues ouvertes ou resserrées — et compose à partir d'elles la forme, la couleur, la matière, le rythme et le nom de l'entité, rendue en 3D au centre de l'univers. La couleur naît de la série de l'image la plus contemplée. Tout vit en mémoire de session, éphémère et local ; toute persistance entre les visites attendra un consentement distinct.
3. **Le grand espace** : un seul espace continu de rayon 60, sans zones nommées, traversé par des **séparabilités** — quatre anneaux au sol, six arcs de cloisons basses, quatre seuils de piliers — qui délimitent des respirations à l'intérieur du tout. **368 images des archives Syntropie** y résonnent (copies réduites à 700 px, JPEG qualité 68, ~24,5 Mo ; les originaux vivent dans les archives de Syntropie, parmi les 1 944 images d'*Écritures en Recherche 1*) :
   - **18 séries composées**, chacune formée d'une suite d'images d'une même planche du Canva et disposée selon une composition — grille, arc, spirale ou constellation. La série *Résonances* rassemble ses vingt dessins ; les thèmes des planches vivent en légendes discrètes au pied des séries.
   - **Un anneau de résonance** de 24 images entoure tout l'espace.
   - **Un labyrinthe d'images** de 50 panneaux à hauteur de regard, avec passages et impasses douces, vibre doucement dans un secteur de l'espace.
   - **24 images libres** se répartissent en spirale d'or.
   - Les travaux vivent à des **échelles variées**, de 0,55 (petits travaux) à 2,9 (grands travaux).
4. **Les poésies en circulation vibratile** : **133 fragments poétiques** tirés tels quels des sept poèmes du blog public de Jackson — *J'écris à toi*, *Processus*, *Formation*, *La puissance de l'amour*, *Rêve*, *Que faire avec l'âme ?*, *Guérison* — découpés en vers seuls, distiques et courtes strophes. Chaque fragment dérive sur sa propre orbite dans tout l'espace, au-dessus et à travers le labyrinthe, en pulsation douce et synchronisée — la résonance vibratile autour des résonances morphiques affectives et sensorielles. Chaque fragment cite son poème source ; la correction orthographique simple appliquée aux fragments est consignée pour relecture de Jackson.
5. **La rencontre des poésies** : approcher un fragment le fait entrer dans le journal des écritures et fait monter le niveau d'articulation — Dialogue (0), Exploration (34), Immersion (74), Articulation continue (114), seuils à 0 %, 25 %, 55 % et 85 % des 133 fragments — mécanique de progression empruntée aux environnements MMORPG. Le journal garde la trace des rencontres et permet de rejoindre chaque fragment à sa position du moment.
6. **Le dialogue avec le système** : le panneau de dialogue charge `data/connaissances.json`, le pack publié du [concierge épistémique](https://github.com/Syntropie-art-et-technologie/concierge-epistemique) (221 unités citables), et répond par recherche TF-IDF côté client, avec la source de chaque passage. Le mode dégradé du concierge vit ainsi dans l'univers, en attendant le branchement de sa fonction serverless.
7. **La sortie** : une commande discrète compose l'image finale de la traversée — la ligne du parcours, la forme de l'entité, le fragment du poème le plus rencontré et les traces résiduelles des événements — suivie du bloc de signature sobre de l'œuvre (titre, artiste, Paris 2026–, Sculpture cybernétique évolutive, état de l'œuvre daté, durée de la traversée). Le visiteur peut conserver la composition en image locale.

## La vie de l'espace — dynamiques (vague 2) et révision critique

L'environnement respire et bouge en continu, chaque dynamique réglable dans `DYNAMIQUE` (`assets/js/donnees.js`) et désactivable par son interrupteur :

- **Dérive des anneaux et des séries** : les anneaux au sol, les arcs de cloisons et chaque groupe de série tournent très lentement autour du centre (un tour en 12 à 15 minutes), en sens alternés.
- **Balancement des panneaux** : les panneaux libres et les panneaux de séries oscillent doucement (±1,2°) en plus de leur flottement vertical.
- **Respiration du labyrinthe** : chaque panneau pulse en échelle et en lumière avec sa propre phase décalée, sur la période commune de la résonance vibratile.
- **Sillage du parcours** : les déplacements du participant déposent des grains lumineux à la couleur de son entité (ou au bleu morphique avant sa naissance), qui gonflent et s'estompent en quelques secondes.
- **Halo de résonance** : la rencontre d'une poésie allume un halo bref autour du fragment, et son point lumineux garde la couleur verte des rencontres pendant la session.
- **Fondus** : le voile d'ouverture se lève en fondu, les panneaux apparaissent en fondu montant.

La **révision critique du 20 décembre 2026** (regard d'un critique d'art numérique contemporain, fusionné avec les critères du champ) ajoute les systèmes qui donnent à l'espace ses lois :

- **Boucle de rétroaction** : demeurer six secondes devant une image la charge d'attraction sur les deux poèmes les plus proches ; quand un poème attiré rejoint l'image, leur rencontre modifie un troisième élément, placé vers l'antipode de l'image — teinte chaude et agrandissement qui persistent pendant toute la session et transforment le retour du visiteur.
- **Régimes de densité** : les deux tiers du corpus vivent en réserve. L'apparition suit cinq régimes dans l'espace continu — **raréfaction** (les images libres, isolées, toujours présentes), **concentration** (le labyrinthe, accumulation permanente), **constellation** (fenêtre glissante de trois images par série, rotation de 45 secondes), **suspension** (une série sur quatre affleure à la phase de profondeur ou après le premier événement), **réapparition** (l'anneau entre au fil des événements, chaque image à la position miroir de son emplacement d'origine). À l'ouverture, 120 panneaux sur 377 sont visibles.
- **Parois généalogiques** : chaque paroi du labyrinthe hérite d'un dessin de la série *Résonances* (paroi n° i ← dessin i mod 20). Densité d'encre, orientation dominante, intervalles blancs et traversées, mesurés sur les dessins par `outils/analyser-resonances.py`, déterminent sa hauteur, son inclinaison et son interruption éventuelle — le dessin devient architecture.
- **Dramaturgie de la poésie** : chaque fragment reçoit un comportement lu dans sa structure littéraire — **bref** (traverse vite), **long** (ralentit à l'approche du lecteur), **répétitif** (respire en allers et retours sur son orbite), **perte** (circule par sa première ligne ; la suite se révèle à une nouvelle rencontre), **dense** (immobilise son voisinage quand il entre en lecture), **errant** (circulation ordinaire). Un seul poème est pleinement lisible à la fois dans le champ central ; quand le visiteur s'arrête auprès de lui, le poème se stabilise pour une lecture intégrale.
- **Particules-mémoire** : le champ de points démarre éteint. Les événements déposent des traces — constellation résiduelle d'une rencontre poème-image, halo d'une contemplation, densité d'une trajectoire répétée — qui s'effacent lentement, chacune selon sa durée propre.
- **Partition des dix minutes et irréversible** : une présence dominante et un espace dégagé au commencement ; une première rencontre poétique préparée vers la soixantième seconde ; la profondeur des séries suspendues vers 2 min 30 ; la première conséquence du parcours par la rétroaction ; le déplacement d'un élément familier vers 5 min 30 ; le retour transformé d'un élément du commencement vers 8 minutes. Et une perte : l'image dominante du commencement devient définitivement inaccessible après la bifurcation — franchissement de l'anneau des 40 unités ou entrée dans le labyrinthe.
- **Silence** : l'espace reste entièrement silencieux ; la matière sonore future (voix de l'artiste en portugais et en français, frottement du graphite, feuille retournée) forme un chantier séparé, documenté dans le dossier 06 de Syntropie > IA.

L'expansion avance par **vagues consignées** dans le registre `EXPANSIONS` des données : vague 1 (328 images, 133 fragments), vague 2 (+40 images des planches 15, 21 et 27, total 368 images) accompagnée des dynamiques ci-dessus.

## Architecture

| Fichier | Rôle |
|---|---|
| `index.html` | Seuil direct dans l'œuvre, barre de progression, panneaux (écriture, journal des écritures, dialogue), écran de sortie signée |
| `assets/js/donnees.js` | Données générées : les 133 fragments poétiques (avec leur poème source) et la sélection des 368 images (avec leur fichier d'archive source et leur série), le registre des vagues d'expansion et les réglages des dynamiques de vie |
| `assets/js/logique.js` | Logique pure partagée : géométrie de l'espace (séparabilités, séries, labyrinthe), orbites et pulsation des poésies, niveaux, profil de parcours et entité née du parcours, boucle de rétroaction, régimes de densité, parois généalogiques, dramaturgie des poésies, traces-mémoire, partition et perte, composition de sortie, recherche TF-IDF — testée en Node |
| `assets/js/univers.js` | Construction de la scène A-Frame (grand espace, images, labyrinthe vibrant, poésies circulantes) et moteur de la traversée : positions intégrées battement par battement, profil, contemplation, attractions, régimes, traces, partition, sortie |
| `assets/css/univers.css` | Habillage de la barre, des panneaux et de l'écran de sortie |
| `assets/img/` | 368 images d'archives réduites (largeur max 700 px, JPEG qualité 68, ~24,5 Mo au total) |
| `data/connaissances.json` | Pack de connaissances du concierge épistémique, copié depuis son dépôt |
| `outils/analyser-resonances.py` | Extraction des mesures des 20 dessins Résonances (densité, orientation, intervalles, traversées) vers `outils/genealogie-resonances.json`, source de la table généalogique de la logique |
| `tests/test_univers.js` | 127 tests Node de la logique |

## Tests

```bash
node tests/test_univers.js
```

127 tests verts : espace unique sans zones nommées, 133 poésies sourcées et leurs orbites, pulsation vibratile, 368 images présentes, 18 séries composées, labyrinthe d'au moins 40 murs, échelles variées, progression par rencontres aux seuils proportionnés, migration de l'ancien état, recherche dans le pack, registre d'expansion par vagues et dynamiques de vie (dérive, repères de groupes) ; et les systèmes de la révision critique — entité née du parcours et son émergence, boucle de rétroaction complète (contemplation, attraction, modification d'un troisième élément), régimes de densité et réserve des deux tiers, parois généalogiques mesurées sur les dessins, dramaturgie des six comportements poétiques, particules-mémoire à effacement propre, partition des dix minutes, perte irréversible, composition de sortie. Le journal complet des vérifications (serveur HTTP local, fumée navigateur headless, ressources en 200) vit dans `TESTS.md`.

## Trajectoire

Beta de travail (ce dépôt) → validation par Jackson de l'accès participant (page /acces/ du site principal) → activation du paiement de la sculpture cybernétique → consentement distinct et persistance choisie des entités entre les visites → couche sonore méritée (voix de l'artiste, graphite, feuille) → présence multijoueur (composant réseau A-Frame ou migration Viverse) → génération d'environnements par IA branchée sur les archives (panoramas Skybox AI, modèles Luma/Scenario en appoint) → moteur de jeu complet (Godot, export web) quand le programme le demande.

## Licence et droits

Le **moteur** de ce dépôt — le code de l'espace, de la navigation et des dynamiques — est publié sous licence MIT (fichier `LICENSE`). Les **œuvres** qu'il fait circuler — les images des archives Syntropie et les poésies de Jackson Cardoso Leite — restent la propriété de Jackson Cardoso Leite : © Jackson Cardoso Leite, tous droits réservés. Leur présence dans ce dépôt sert la démonstration de travail de l'univers ; la licence du moteur couvre le code, les œuvres gardent leur régime propre.
