# Univers Syntropie — beta

Version beta de travail, à coût zéro, de l'univers immersif de Syntropie : la **sculpture cybernétique** rendue navigable. Le système relationnel de Syntropie s'ouvre aux participants ; chaque personne y devient une **entité transsubjective**, crée son avatar depuis sa personnalité, et traverse **un grand espace unique et continu** où **les poésies de Jackson Cardoso Leite circulent en résonance vibratile** parmi plus de trois cents images des archives. La progression avance par la **rencontre des poésies** et élève le **niveau d'articulation** avec le système.

Site statique : un fichier HTML, trois scripts, une feuille de style, 368 images réduites pour le web et le pack de connaissances du concierge épistémique. Zéro serveur, zéro clé API, zéro compte. Hébergeable tel quel sur Netlify, GitHub Pages ou tout serveur de fichiers.

## Ouvrir la beta

```bash
python3 -m http.server 8000
# puis http://127.0.0.1:8000
```

La scène 3D charge A-Frame depuis son CDN officiel (`aframe.io`) ; le reste fonctionne en local. Le chargement avance en deux couches : la porte, le hub, l'anneau, les séries et les poésies arrivent dès l'ouverture ; le labyrinthe complète la scène juste après, ce qui garde le premier affichage léger.

## Le parcours

1. **La porte de la sculpture cybernétique** présente l'expérience syntropique et ses trois niveaux — Dialogue, Immersion, Articulation continue. Les prix portent la mention « à valider par Jackson » ; la beta circule librement, aucun paiement est actif.
2. **La naissance de l'entité** : élément, couleur de résonance, rythme intérieur, matière et mot-intention génèrent la forme, la couleur, le halo et le nom de l'entité, rendue en 3D au centre de l'univers. L'état persiste en `localStorage`.
3. **Le grand espace** : un seul espace continu de rayon 60, sans zones nommées, traversé par des **séparabilités** — quatre anneaux au sol, six arcs de cloisons basses, quatre seuils de piliers — qui délimitent des respirations à l'intérieur du tout. **368 images des archives Syntropie** y résonnent (copies réduites à 700 px, JPEG qualité 68, ~24,5 Mo ; les originaux vivent dans les archives de Syntropie, parmi les 1 944 images d'*Écritures en Recherche 1*) :
   - **18 séries composées**, chacune formée d'une suite d'images d'une même planche du Canva et disposée selon une composition — grille, arc, spirale ou constellation. La série *Résonances* rassemble ses vingt dessins ; les thèmes des planches vivent en légendes discrètes au pied des séries.
   - **Un anneau de résonance** de 24 images entoure tout l'espace.
   - **Un labyrinthe d'images** de 50 panneaux à hauteur de regard, avec passages et impasses douces, vibre doucement dans un secteur de l'espace.
   - **24 images libres** se répartissent en spirale d'or.
   - Les travaux vivent à des **échelles variées**, de 0,55 (petits travaux) à 2,9 (grands travaux).
4. **Les poésies en circulation vibratile** : **133 fragments poétiques** tirés tels quels des sept poèmes du blog public de Jackson — *J'écris à toi*, *Processus*, *Formation*, *La puissance de l'amour*, *Rêve*, *Que faire avec l'âme ?*, *Guérison* — découpés en vers seuls, distiques et courtes strophes. Chaque fragment dérive sur sa propre orbite dans tout l'espace, au-dessus et à travers le labyrinthe, en pulsation douce et synchronisée — la résonance vibratile autour des résonances morphiques affectives et sensorielles. Chaque fragment cite son poème source ; la correction orthographique simple appliquée aux fragments est consignée pour relecture de Jackson.
5. **La rencontre des poésies** : approcher un fragment le fait entrer dans le journal des écritures et fait monter le niveau d'articulation — Dialogue (0), Exploration (34), Immersion (74), Articulation continue (114), seuils à 0 %, 25 %, 55 % et 85 % des 133 fragments — mécanique de progression empruntée aux environnements MMORPG. Le journal garde la trace des rencontres et permet de rejoindre chaque fragment à sa position du moment.
6. **Le dialogue avec le système** : le panneau de dialogue charge `data/connaissances.json`, le pack publié du [concierge épistémique](https://github.com/Syntropie-art-et-technologie/concierge-epistemique) (221 unités citables), et répond par recherche TF-IDF côté client, avec la source de chaque passage. Le mode dégradé du concierge vit ainsi dans l'univers, en attendant le branchement de sa fonction serverless.

## La vie de l'espace — dynamiques (vague 2)

L'environnement respire et bouge en continu, chaque dynamique réglable dans `DYNAMIQUE` (`assets/js/donnees.js`) et désactivable par son interrupteur :

- **Dérive des anneaux et des séries** : les anneaux au sol, les arcs de cloisons et chaque groupe de série tournent très lentement autour du centre (un tour en 12 à 15 minutes), en sens alternés.
- **Balancement des panneaux** : les panneaux libres et les panneaux de séries oscillent doucement (±1,2°) en plus de leur flottement vertical.
- **Respiration du labyrinthe** : chaque panneau pulse en échelle et en lumière avec sa propre phase décalée, sur la période commune de la résonance vibratile.
- **Champ de particules** : 900 points lumineux en suspension dérivent lentement dans tout l'espace ; leur luminosité et leur taille croissent quand le participant approche du cœur de l'espace.
- **Sillage de l'entité** : les déplacements du participant déposent des grains lumineux à sa couleur, qui gonflent et s'estompent en quelques secondes.
- **Halo de résonance** : la rencontre d'une poésie allume un halo bref autour du fragment, et son point lumineux garde durablement la couleur verte des rencontres.
- **Fondus** : le voile d'ouverture se lève en fondu, les écrans d'entrée se retirent en fondu, les panneaux apparaissent en fondu montant.

L'expansion avance par **vagues consignées** dans le registre `EXPANSIONS` des données : vague 1 (328 images, 133 fragments), vague 2 (+40 images des planches 15, 21 et 27, total 368 images) accompagnée des dynamiques ci-dessus.

## Architecture

| Fichier | Rôle |
|---|---|
| `index.html` | Porte, formulaire d'entité, barre de progression, panneaux (écriture, journal des écritures, dialogue) |
| `assets/js/donnees.js` | Données générées : les 133 fragments poétiques (avec leur poème source) et la sélection des 368 images (avec leur fichier d'archive source et leur série), le registre des vagues d'expansion et les réglages des dynamiques de vie |
| `assets/js/logique.js` | Logique pure partagée : génération d'entité, géométrie de l'espace (séparabilités, séries, labyrinthe), orbites et pulsation des poésies, niveaux, migration d'état, recherche TF-IDF — testée en Node |
| `assets/js/univers.js` | Construction de la scène A-Frame (grand espace, images, labyrinthe vibrant, poésies circulantes), chargement progressif en deux couches, proximité, persistance, branchements d'interface |
| `assets/css/univers.css` | Habillage des écrans et panneaux |
| `assets/img/` | 368 images d'archives réduites (largeur max 700 px, JPEG qualité 68, ~24,5 Mo au total) |
| `data/connaissances.json` | Pack de connaissances du concierge épistémique, copié depuis son dépôt |
| `tests/test_univers.js` | 70 tests Node de la logique |

## Tests

```bash
node tests/test_univers.js
```

70 tests verts : génération d'entité, espace unique sans zones nommées, 133 poésies sourcées et leurs orbites, pulsation vibratile, 368 images présentes, 18 séries composées, labyrinthe d'au moins 40 murs, échelles variées, progression par rencontres aux seuils proportionnés, migration de l'ancien état, recherche dans le pack, registre d'expansion par vagues et dynamiques de vie (particules, proximité, dérive, repères de groupes). Le journal complet des vérifications (serveur HTTP local, ressources en 200) vit dans `TESTS.md`.

## Trajectoire

Beta de travail (ce dépôt) → validation des prix de l'accès participant par Jackson → activation du paiement de la sculpture cybernétique → présence multijoueur (composant réseau A-Frame ou migration Viverse) → génération d'environnements par IA branchée sur les archives (panoramas Skybox AI, modèles Luma/Scenario en appoint) → moteur de jeu complet (Godot, export web) quand le programme le demande.

## Licence et droits

Le **moteur** de ce dépôt — le code de l'espace, de la navigation et des dynamiques — est publié sous licence MIT (fichier `LICENSE`). Les **œuvres** qu'il fait circuler — les images des archives Syntropie et les poésies de Jackson Cardoso Leite — restent la propriété de Jackson Cardoso Leite : © Jackson Cardoso Leite, tous droits réservés. Leur présence dans ce dépôt sert la démonstration de travail de l'univers ; la licence du moteur couvre le code, les œuvres gardent leur régime propre.
