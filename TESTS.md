# Journal de tests — Univers Syntropie beta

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
