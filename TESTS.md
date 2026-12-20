# Journal de tests — Univers Syntropie beta

Journal tenu par étapes datées : chaque section décrit l'état du dépôt au moment de sa vérification. La section la plus récente (expansion — grand espace, 328 images, 133 poésies en circulation vibratile, labyrinthe) décrit l'état courant.

Vérifications du 20 décembre 2026, en local, avant publication.

## Tests de logique (Node)

Commande : `node tests/test_univers.js` — **18 tests verts, 0 échec**.

- Génération d'entité : nom automatique et nom libre, correspondance élément → forme (eau → sphère, terre → boîte), matière → propriétés (verre → transparence), rythme → durées d'animation.
- Salles : cinq salles présentes, lignée complète (godard, neorealisme, bresson, kurosawa, hitchcock), quatre images par salle, les vingt fichiers images existent sur disque.
- Progression : niveau Dialogue à 0 salle, Exploration à 1, Immersion à 3, Articulation continue à 5 ; validation de quête idempotente.
- Dialogue : pack du concierge chargé (221 unités) ; les requêtes « sculpture cybernétique » et « énergie morphique » retournent des passages.

## Serveur HTTP local

Commande : `python3 -m http.server 8931` à la racine du dépôt.

| Ressource | Résultat |
|---|---|
| `/` (index.html) | 200 — 6 748 o |
| `assets/css/univers.css` | 200 — 5 049 o |
| `assets/js/logique.js` | 200 — 8 487 o |
| `assets/js/univers.js` | 200 — 11 785 o |
| `data/connaissances.json` | 200 — 320 976 o |
| `assets/img/salle-res-01.jpg` | 200 — 340 680 o |
| `assets/img/salle-exp-10.jpg` | 200 — 197 285 o |
| CDN A-Frame 1.6.0 (aframe.io) | 200 |

Syntaxe des deux scripts vérifiée par `node --check`.

## Parcours complet simulé

Le parcours navigateur (création d'avatar → entrée → visite d'une salle → validation de quête → montée de niveau) repose sur la logique testée ci-dessus : `genererEntite`, `validerQuete`, `niveauPour` et la persistance `localStorage` partagent le même code entre la page et les tests. La couche A-Frame (rendu 3D, contrôles WASD, proximité) se vérifie visuellement à l'ouverture de la page dans un navigateur ; la scène se construit entièrement depuis `SALLES` de `logique.js`, source unique des positions, textes et quêtes affichés par les panneaux.

## Transfiguration des noms de salles — 20 décembre 2026

Correction conceptuelle de Jackson : les salles portent des concepts du vocabulaire Syntropie ; la lignée des cinéastes vit dans les textes de parcours.

| Nom précédent | Nom transfiguré | Axe |
|---|---|---|
| Salle Godard | Salle du Montage vivant | Le regard |
| Salle Néoréalisme | Salle de la Durée du réel | La durée du réel |
| Salle Bresson | Salle du Fragment fertile | Le silence et le fragment |
| Salle Kurosawa | Salle des Courants | L'espace et le mouvement |
| Salle Hitchcock | Salle des Angles morts | Le suspense du point de vue |

Les identifiants techniques des salles (godard, neorealisme, bresson, kurosawa, hitchcock) restent inchangés : la persistance `localStorage` des parcours en cours est préservée.

Vérifications après renommage : `node tests/test_univers.js` — **18 tests verts, 0 échec** ; syntaxe de `logique.js` vérifiée par `node --check` ; serveur HTTP local — `/` en 200, `assets/js/logique.js` en 200, les cinq noms transfigurés présents dans le script servi, zéro occurrence des anciens noms de salles.

## Refonte — espace unique et écritures circulantes — 20 décembre 2026

Correction de Jackson (06:04) : « Il ne doit pas contenir de salles ; ces écrits doivent habiter l'espace comme un tout ; retirez les noms de salles et créez des écritures qui circulent dans les espaces ; regardez le Canva Écritures en Recherche 1 pour des concepts ; et faites résonner plus d'images autour de l'environnement. »

Refonte appliquée :

- La structure en cinq salles (noms, zones, quêtes) a disparu du code, des tests, du README et de l'interface. L'environnement forme un espace unique et continu.
- 18 écritures habitent l'espace et circulent : les 8 titres d'œuvres du portfolio *Travaux Bidimensionnels — Syntropie* (Écritures en Recherche 1) et 10 fragments du whiteboard Canva *Écritures de Recherche 1* (design `DAHYoK1U9ZE`, lu via le connecteur Canva). Chaque écriture dérive sur sa propre orbite (rayon, sens, vitesse, hauteur) et cite sa source.
- Images : 48 images des archives résonnent autour de l'espace (16 en anneau de résonance, 32 panneaux répartis), ~7,4 Mo au total — les 28 nouvelles copies proviennent des images `exp-vis-*` extraites du whiteboard (sélection répartie sur l'ensemble des 1 944), réduites à 900 px, qualité 72 ; originaux intacts.
- Progression : la rencontre des écritures par proximité remplace les quêtes ; niveaux Dialogue (0), Exploration (4), Immersion (10), Articulation continue (16). L'ancien état persisté migre proprement : l'entité traverse, l'ancienne progression disparaît.

Vérifications après refonte : `node tests/test_univers.js` — **32 tests verts, 0 échec** (génération d'entité, absence de structure de salles, écritures et orbites, circulation aller-retour sur un tour complet, 48 images présentes sur disque, progression par rencontres, migration d'état, recherche dans le pack) ; syntaxe des deux scripts vérifiée par `node --check` ; serveur HTTP local (`python3 -m http.server 8932`) — `/`, `assets/css/univers.css`, `assets/js/logique.js`, `assets/js/univers.js`, `data/connaissances.json` et un échantillon d'images anciennes et nouvelles (`espace-01`, `espace-28`, `espace-res-01`, `espace-vis-10`) tous en 200.

## Expansion — grand espace, 328 images, 133 poésies, labyrinthe — 20 décembre 2026

Instructions de Jackson (06:14) : plus de 300 images et plus de 100 écritures en circulation ; un espace plus grand avec des séparabilités entre espaces, des espaces délimités, des sérialités de travaux, des compositions, des travaux grands et petits ; un grand espace à explorer et un labyrinthe d'images en résonance vibratile ; corrections orthographiques autour des textes ; les écritures deviennent de véritables poésies en circulation vibratile autour des résonances morphiques affectives et sensorielles, les titres d'œuvres et descriptions sortent du rôle d'écritures.

Expansion appliquée :

- **Images : 328** copies web (700 px, JPEG qualité 68, ~21,9 Mo au total ; originaux intacts), chacune traçable vers son fichier d'archive `exp-vis-*` : 15 séries composées depuis des suites d'une même planche du Canva (239 panneaux, compositions grille, arc, spirale, constellation — la série *Résonances* rassemble ses 20 dessins de la planche 4), 50 panneaux de labyrinthe (44 images), 24 images en anneau de résonance, 24 images libres en spirale d'or. Échelles de 0,55 à 2,9. Chargement progressif en deux couches (le labyrinthe complète la scène après le premier affichage).
- **Écritures : 133 fragments poétiques** tirés tels quels des 7 poèmes du blog public de Jackson (étiquette Poésie) : *J'écris à toi* 21, *Processus* 5, *Formation* 8, *La puissance de l'amour* 8, *Rêve* 14, *Que faire avec l'âme ?* 32, *Guérison* 45. Les 18 anciennes écritures (titres d'œuvres et fragments du whiteboard) sortent du rôle d'écritures ; les titres de séries subsistent en légendes discrètes. Correction orthographique simple consignée fragment par fragment dans le document de chantier (Syntropie > IA, dossier 06).
- **Espace** : rayon porté de 32 à 60 ; séparabilités — 4 anneaux au sol (rayons 14, 26, 40, 52), 6 arcs de cloisons basses (hauteurs 1,1 à 1,5), 4 seuils de piliers ; labyrinthe de 50 murs d'images à hauteur de regard (plan 9 × 11, cellule 4,2, entrée ouverte vers le centre) avec pulsation lumineuse et micro-agrandissement synchronisés (période 5,2 s, phases décalées) ; les poésies pulsent sur la même période et circulent dans tout l'espace, au-dessus et à travers le labyrinthe.
- **Progression** : seuils recalculés sur les 133 fragments — Dialogue (0), Exploration (34), Immersion (74), Articulation continue (114), soit 0 %, 25 %, 55 %, 85 %. Migration propre de l'état persisté vérifiée par test.

Vérifications après expansion : `node tests/test_univers.js` — **53 tests verts, 0 échec** ; syntaxe des trois scripts vérifiée par `node --check` ; serveur HTTP local (`python3 -m http.server 8931`) — `/` (200), CSS, `donnees.js`, `logique.js`, `univers.js`, pack JSON et images `img-001`, `img-160`, `img-328` tous en 200.

## Vague 2 — mouvement, vie, expansion +40 images — 20 décembre 2026

Instructions de Jackson (06:45) : mettre en mouvement l'environnement immersif, le faire s'expande, lui donner plus de vie et de dynamique ; commencer à réfléchir aux recherches sonores immersives et atmosphériques ; remplir toujours des conquêtes à Syntropie > IA.

Vague appliquée :

- **Expansion** : +40 images des archives (copies web 700 px, JPEG qualité 68, 2,53 Mo ; originaux intacts), en trois séries nouvelles depuis des planches encore absentes de l'espace — planche 15 « Bio-art : installations plantes et machines, dessins de réseaux, serres » (14 images, grille), planche 21 « Dessins à l'encre, croquis biomécaniques, peintures abstraites » (14 images, arc), planche 27 « Installations et peintures pastel florales » (12 images, spirale). Total : **368 images**, 18 séries. La vague est consignée dans le registre `EXPANSIONS` des données (vague, date, ajouts, totaux, note).
- **Mouvement ambiant** : dérive très lente des anneaux au sol et des arcs (sens alternés, un tour en 12 minutes et plus) et des groupes de séries entiers (un tour en 15 minutes, sens alterné par série) — les panneaux de séries portent désormais un repère de groupe (centre, coordonnées locales, rotations) dont la recomposition redonne leur position absolue. Balancement léger (±1,2°) des panneaux libres et des panneaux de séries. Respiration du labyrinthe à phases décalées par panneau.
- **Vie particulaire** : champ de 900 points lumineux en suspension (positions déterministes), dérive lente d'ensemble et respiration verticale ; luminosité et taille croissent à l'approche du cœur de l'espace (facteur de proximité calculé dans la logique, testé en Node).
- **Sillage de l'entité** : grains lumineux à la couleur de l'entité déposés le long des déplacements, gonflement et estompage en 4,2 s, file bornée.
- **Résonance des rencontres** : halo bref (2,8 s) autour du fragment rencontré ; le point lumineux du fragment garde durablement la couleur verte des rencontres, réappliquée au chargement pour les rencontres passées.
- **Fondus** : voile d'ouverture en fondu, écrans d'entrée en fondu sortant, panneaux en fondu montant (CSS).
- Chaque dynamique se désactive par son interrupteur dans `DYNAMIQUE` (`assets/js/donnees.js`) ; la migration de l'état persisté reste inchangée et propre.

Vérifications après vague 2 : `node tests/test_univers.js` — **70 tests verts, 0 échec** (17 tests nouveaux : registre d'expansion, séries nouvelles, interrupteurs, particules déterministes, proximité, dérive, repères de groupes) ; syntaxe des trois scripts vérifiée par `node --check` ; serveur HTTP local — page, CSS, scripts, pack JSON et images `img-329`, `img-350`, `img-368` en 200.
