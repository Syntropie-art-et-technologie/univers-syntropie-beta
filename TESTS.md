# Journal de tests — Univers Syntropie beta

Journal tenu par étapes datées : chaque section décrit l'état du dépôt au moment de sa vérification. La section la plus récente (refonte — espace unique et écritures circulantes) décrit l'état courant.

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
