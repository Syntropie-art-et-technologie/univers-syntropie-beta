# Univers Syntropie — beta

Version beta de travail, à coût zéro, de l'univers immersif de Syntropie : la **sculpture cybernétique** rendue navigable. Le système relationnel de Syntropie s'ouvre aux participants ; chaque personne y devient une **entité transsubjective**, crée son avatar depuis sa personnalité, traverse cinq salles de **pédagogie esthétique et phénoménologique** nourries par les archives d'images générées de Syntropie, et élève son **niveau d'articulation** avec le système.

Site statique : un fichier HTML, deux scripts, une feuille de style, vingt images réduites pour le web et le pack de connaissances du concierge épistémique. Zéro serveur, zéro clé API, zéro compte. Hébergeable tel quel sur Netlify, GitHub Pages ou tout serveur de fichiers.

## Ouvrir la beta

```bash
python3 -m http.server 8000
# puis http://127.0.0.1:8000
```

La scène 3D charge A-Frame depuis son CDN officiel (`aframe.io`) ; le reste fonctionne en local.

## Le parcours

1. **La porte de la sculpture cybernétique** présente l'expérience syntropique et ses trois niveaux — Dialogue, Immersion, Articulation continue. Les prix portent la mention « à valider par Jackson » ; la beta circule librement, aucun paiement est actif.
2. **La naissance de l'entité** : élément, couleur de résonance, rythme intérieur, matière et mot-intention génèrent la forme, la couleur, le halo et le nom de l'entité, rendue en 3D au centre de l'univers. L'état persiste en `localStorage`.
3. **L'univers immersif** : un hub central, un panorama circulaire d'images d'archives, et cinq salles nommées par les concepts du vocabulaire Syntropie — **Salle du Montage vivant** (le regard), **Salle de la Durée du réel** (la durée du réel), **Salle du Fragment fertile** (le silence et le fragment), **Salle des Courants** (l'espace et le mouvement), **Salle des Angles morts** (le suspense du point de vue). La lignée des cinémas d'auteur — Godard, le néoréalisme, Bresson, Kurosawa, Hitchcock — nourrit les textes de parcours de chaque salle. Chaque salle expose quatre images des archives Syntropie (série *Résonances* et images d'expériences visuelles, copies réduites pour le web ; les originaux vivent dans Syntropie > IA).
4. **Les quêtes** : approcher une salle ouvre son texte de parcours et sa quête. Valider les quêtes fait monter le niveau d'articulation — Dialogue, Exploration, Immersion, Articulation continue — mécanique de progression empruntée aux environnements MMORPG. Le journal de quêtes garde la trace, avec téléportation vers chaque salle.
5. **Le dialogue avec le système** : le panneau de dialogue charge `data/connaissances.json`, le pack publié du [concierge épistémique](https://github.com/Syntropie-art-et-technologie/concierge-epistemique) (221 unités citables), et répond par recherche TF-IDF côté client, avec la source de chaque passage. Le mode dégradé du concierge vit ainsi dans l'univers, en attendant le branchement de sa fonction serverless.

## Architecture

| Fichier | Rôle |
|---|---|
| `index.html` | Porte, formulaire d'entité, barre de progression, panneaux (salle, quêtes, dialogue) |
| `assets/js/logique.js` | Logique pure partagée : génération d'entité, salles, quêtes, niveaux, recherche TF-IDF — testée en Node |
| `assets/js/univers.js` | Construction de la scène A-Frame, proximité des salles, persistance, branchements d'interface |
| `assets/css/univers.css` | Habillage des écrans et panneaux |
| `assets/img/` | 20 images d'archives réduites (largeur 900 px, JPEG qualité 72, ~4 Mo au total) |
| `data/connaissances.json` | Pack de connaissances du concierge épistémique, copié depuis son dépôt |
| `tests/test_univers.js` | 18 tests Node de la logique |

## Tests

```bash
node tests/test_univers.js
```

18 tests verts : génération d'entité, lignée des cinq salles, présence des images, progression des niveaux, recherche dans le pack. Le journal complet des vérifications (serveur HTTP local, ressources en 200, parcours simulé) vit dans `TESTS.md`.

## Trajectoire

Beta de travail (ce dépôt) → validation des prix de l'accès participant par Jackson → activation du paiement de la sculpture cybernétique → présence multijoueur (composant réseau A-Frame ou migration Viverse) → génération d'environnements par IA branchée sur les archives (panoramas Skybox AI, modèles Luma/Scenario en appoint) → moteur de jeu complet (Godot, export web) quand le programme le demande.

## Licence

MIT — voir `LICENSE`. Les images des archives restent la propriété de Syntropie et de Jackson Cardoso Leite ; leur présence dans ce dépôt sert la démonstration de travail de l'univers.
