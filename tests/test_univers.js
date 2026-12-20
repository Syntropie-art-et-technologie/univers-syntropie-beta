/* Tests Node de la logique de l'Univers Syntropie beta.
   Lancer : node tests/test_univers.js */
const fs = require("fs");
const path = require("path");
const L = require("../assets/js/logique.js");

let ok = 0, ko = 0;
function verifie(nom, cond) { if (cond) { ok++; console.log("✓ " + nom); } else { ko++; console.log("✗ " + nom); } }

/* 1. Création d'avatar depuis la personnalité */
const e = L.genererEntite({ element: "eau", couleur: "#7fb2d9", rythme: "pulsant", matiere: "verre", intention: "traversée" });
verifie("entité générée avec un nom", typeof e.nom === "string" && e.nom.length > 0);
verifie("eau → forme sphère", e.forme === "sphere");
verifie("verre → transparence", e.proprietesMatiere.transparent === true);
verifie("rythme pulsant → rotation rapide", e.dureeRotation === 9000);
const e2 = L.genererEntite({ nom: "RocTest", element: "terre", couleur: "#d98a4a", rythme: "lent", matiere: "pierre", intention: "" });
verifie("nom libre respecté", e2.nom === "RocTest");
verifie("terre → forme boîte", e2.forme === "box");

/* 2. Salles et quêtes */
verifie("cinq salles", L.SALLES.length === 5);
verifie("lignée complète", ["godard", "neorealisme", "bresson", "kurosawa", "hitchcock"].every(id => L.SALLES.some(s => s.id === id)));
verifie("chaque salle porte 4 images", L.SALLES.every(s => s.images.length === 4));
const base = path.join(__dirname, "..", "assets", "img");
verifie("les 20 images existent sur disque", L.SALLES.every(s => s.images.every(im => fs.existsSync(path.join(base, im)))));

/* 3. Progression MMORPG : niveau d'articulation */
const etat = L.nouvelEtat();
verifie("niveau initial Dialogue", L.niveauPour(0) === "Dialogue");
L.validerQuete(etat, "godard");
verifie("1 salle → Exploration", L.niveauPour(etat.sallesValidees.length) === "Exploration");
L.validerQuete(etat, "godard");
verifie("validation idempotente", etat.sallesValidees.length === 1);
["bresson", "kurosawa"].forEach(id => L.validerQuete(etat, id));
verifie("3 salles → Immersion", L.niveauPour(etat.sallesValidees.length) === "Immersion");
["neorealisme", "hitchcock"].forEach(id => L.validerQuete(etat, id));
verifie("5 salles → Articulation continue", L.niveauPour(etat.sallesValidees.length) === "Articulation continue");

/* 4. Dialogue : recherche dans le pack du concierge */
const pack = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "connaissances.json"), "utf8"));
verifie("pack du concierge chargé (221 unités attendues)", pack.unites.length >= 200);
const r = L.rechercher(pack.unites, "qu'est-ce que la sculpture cybernétique", 2);
verifie("recherche sculpture cybernétique répond", r.length > 0);
const r2 = L.rechercher(pack.unites, "énergie morphique réseau", 2);
verifie("recherche énergie morphique répond", r2.length > 0);

console.log(`\n${ok} tests verts, ${ko} échecs`);
process.exit(ko ? 1 : 0);
