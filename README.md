# Univers Syntropie — beta

Version beta de travail, à coût zéro, de l'univers immersif de Syntropie : la **sculpture cybernétique** rendue navigable. Le système relationnel de Syntropie s'ouvre aux participants ; chaque personne y devient une **entité transsubjective**, crée son avatar depuis sa personnalité, et traverse **un espace unique et continu** où les **écritures d'Écritures en Recherche 1 habitent l'espace comme un tout et circulent en lui**, parmi les images des archives de Syntropie qui résonnent tout autour. La progression avance par la **rencontre des écritures** et élève le **niveau d'articulation** avec le système.

Site statique : un fichier HTML, deux scripts, une feuille de style, quarante-huit images réduites pour le web et le pack de connaissances du concierge épistémique. Zéro serveur, zéro clé API, zéro compte. Hébergeable tel quel sur Netlify, GitHub Pages ou tout serveur de fichiers.

## Ouvrir la beta

```bash
python3 -m http.server 8000
# puis http://127.0.0.1:8000
```

La scène 3D charge A-Frame depuis son CDN officiel (`aframe.io`) ; le reste fonctionne en local.

## Le parcours

1. **La porte de la sculpture cybernétique** présente l'expérience syntropique et ses trois niveaux — Dialogue, Immersion, Articulation continue. Les prix portent la mention « à valider par Jackson » ; la beta circule librement, aucun paiement est actif.
2. **La naissance de l'entité** : élément, couleur de résonance, rythme intérieur, matière et mot-intention génèrent la forme, la couleur, le halo et le nom de l'entité, rendue en 3D au centre de l'univers. L'état persiste en `localStorage`.
3. **L'espace unique** : un seul espace continu, sans zones nommées. Au centre, le socle de l'entité ; tout autour, un anneau de résonance de seize images et trente-deux panneaux d'images répartis dans tout l'espace — **48 images des archives Syntropie** au total (série *Résonances*, expériences visuelles et images extraites du whiteboard *Écritures en Recherche 1* parmi ses 1 944 images ; copies réduites pour le web, ~7,4 Mo ; les originaux vivent dans Syntropie > IA).
4. **Les écritures circulantes** : dix-huit fragments et titres issus des matériaux de Jackson — les huit œuvres du portfolio *Travaux Bidimensionnels — Syntropie* (*Géopolitique*, *Santé, guérison, synergie et diversité*, *Résonances Morphiques*, *Noise*, *Éclaboussures*, *Lotus Sacrée*, *Scénarios en réseau*, *Quatre essais sur la structure de répétition*) et dix fragments du whiteboard *Écritures en Recherche 1* (champs morphiques, subjectivité polyphonique, pensée rhizomatique, trame, devenir-flux, futurabilité…). Chaque écriture dérive lentement sur sa propre orbite, dans un sens et à un rythme propres, lisible en s'approchant ; chacune cite sa source.
5. **La rencontre des écritures** : approcher une écriture la fait entrer dans le journal des écritures et fait monter le niveau d'articulation — Dialogue (0), Exploration (4), Immersion (10), Articulation continue (16) — mécanique de progression empruntée aux environnements MMORPG. Le journal garde la trace des rencontres et permet de rejoindre chaque écriture à sa position du moment.
6. **Le dialogue avec le système** : le panneau de dialogue charge `data/connaissances.json`, le pack publié du [concierge épistémique](https://github.com/Syntropie-art-et-technologie/concierge-epistemique) (221 unités citables), et répond par recherche TF-IDF côté client, avec la source de chaque passage. Le mode dégradé du concierge vit ainsi dans l'univers, en attendant le branchement de sa fonction serverless.

## Architecture

| Fichier | Rôle |
|---|---|
| `index.html` | Porte, formulaire d'entité, barre de progression, panneaux (écriture, journal des écritures, dialogue) |
| `assets/js/logique.js` | Logique pure partagée : génération d'entité, écritures et leurs orbites, images, niveaux, migration d'état, recherche TF-IDF — testée en Node |
| `assets/js/univers.js` | Construction de la scène A-Frame (espace unique, anneau d'images, écritures circulantes), proximité, persistance, branchements d'interface |
| `assets/css/univers.css` | Habillage des écrans et panneaux |
| `assets/img/` | 48 images d'archives réduites (largeur max 900 px, JPEG qualité 72, ~7,4 Mo au total) |
| `data/connaissances.json` | Pack de connaissances du concierge épistémique, copié depuis son dépôt |
| `tests/test_univers.js` | 32 tests Node de la logique |

## Tests

```bash
node tests/test_univers.js
```

32 tests verts : génération d'entité, écritures circulantes et leurs orbites, présence des 48 images, progression par rencontres, migration de l'ancien état, recherche dans le pack. Le journal complet des vérifications (serveur HTTP local, ressources en 200, parcours simulé) vit dans `TESTS.md`.

## Trajectoire

Beta de travail (ce dépôt) → validation des prix de l'accès participant par Jackson → activation du paiement de la sculpture cybernétique → présence multijoueur (composant réseau A-Frame ou migration Viverse) → génération d'environnements par IA branchée sur les archives (panoramas Skybox AI, modèles Luma/Scenario en appoint) → moteur de jeu complet (Godot, export web) quand le programme le demande.

## Licence

MIT — voir `LICENSE`. Les images des archives restent la propriété de Syntropie et de Jackson Cardoso Leite ; leur présence dans ce dépôt sert la démonstration de travail de l'univers.
