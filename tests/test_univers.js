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

/* 2. Espace unique : aucune structure de zones nommées */
verifie("aucune structure de salles dans la logique", L.SALLES === undefined && L.validerQuete === undefined);

/* 3. Écritures circulantes issues d'Écritures en Recherche 1 */
verifie("18 écritures habitent l'espace", L.ECRITURES.length === 18);
verifie("chaque écriture cite sa source", L.ECRITURES.every(x => typeof x.source === "string" && x.source.length > 0));
verifie("les 8 titres d'œuvres du portfolio sont présents",
  ["geopolitique", "sante-guerison", "resonances-morphiques", "noise", "eclaboussures", "lotus-sacree", "scenarios-en-reseau", "structure-de-repetition"]
    .every(id => L.ECRITURES.some(x => x.id === id)));
verifie("les fragments du whiteboard sont présents",
  ["champs-morphiques", "subjectivite-polyphonique", "pensee-rhizomatique", "trame", "syntropie", "devenir-flux", "creer-un-monde", "futurabilite"]
    .every(id => L.ECRITURES.some(x => x.id === id)));
verifie("chaque écriture a une orbite (rayon, angle, vitesse, hauteur)",
  L.ECRITURES.every(x => x.rayon > 0 && x.vitesse !== 0 && x.hauteur > 0));
verifie("les écritures circulent dans les deux sens",
  L.ECRITURES.some(x => x.vitesse > 0) && L.ECRITURES.some(x => x.vitesse < 0));
const ec = L.ECRITURES[0];
const p0 = L.positionEcriture(ec, 0), p60 = L.positionEcriture(ec, 60);
verifie("position à t=0 sur le rayon de l'orbite", Math.abs(Math.hypot(p0.x, p0.z) - ec.rayon) < 1e-9);
verifie("la circulation déplace l'écriture", Math.hypot(p60.x - p0.x, p60.z - p0.z) > 0.5);
const p360 = L.positionEcriture(ec, 360 / Math.abs(ec.vitesse));
verifie("un tour complet ramène l'écriture à son point de départ",
  Math.hypot(p360.x - p0.x, p360.z - p0.z) < 1e-6);

/* 4. Images en résonance autour de l'espace */
verifie("48 images dans l'espace", L.IMAGES.length === 48);
const base = path.join(__dirname, "..", "assets", "img");
verifie("les 48 images existent sur disque", L.IMAGES.every(im => fs.existsSync(path.join(base, im))));

/* 5. Progression : la rencontre des écritures */
const etat = L.nouvelEtat();
verifie("niveau initial Dialogue", L.niveauPour(0) === "Dialogue");
L.rencontrerEcriture(etat, "trame");
verifie("rencontre enregistrée", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, "trame");
verifie("rencontre idempotente", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, "id-inconnu");
verifie("id inconnu ignoré", etat.ecrituresRencontrees.length === 1);
["syntropie", "noise", "lotus-sacree"].forEach(id => L.rencontrerEcriture(etat, id));
verifie("4 écritures → Exploration", L.niveauPour(etat.ecrituresRencontrees.length) === "Exploration");
["geopolitique", "futurabilite", "devenir-flux", "champs-morphiques", "eclaboussures", "creer-un-monde"].forEach(id => L.rencontrerEcriture(etat, id));
verifie("10 écritures → Immersion", L.niveauPour(etat.ecrituresRencontrees.length) === "Immersion");
["sante-guerison", "resonances-morphiques", "scenarios-en-reseau", "structure-de-repetition", "rythme-harmonie-melodie", "subjectivite-polyphonique"].forEach(id => L.rencontrerEcriture(etat, id));
verifie("16 écritures → Articulation continue", L.niveauPour(etat.ecrituresRencontrees.length) === "Articulation continue");
["pensee-rhizomatique", "resonance-morphique"].forEach(id => L.rencontrerEcriture(etat, id));
verifie("les 18 écritures sont rencontrables", etat.ecrituresRencontrees.length === 18);

/* 6. Migration de l'ancien état (progression par salles) */
const ancien = { entite: e2, sallesValidees: ["godard", "bresson"], salleCourante: "godard" };
const migre = L.migrerEtat(ancien);
verifie("migration : l'entité traverse intacte", migre.entite && migre.entite.nom === "RocTest");
verifie("migration : l'ancienne progression disparaît proprement",
  migre.sallesValidees === undefined && migre.salleCourante === undefined && Array.isArray(migre.ecrituresRencontrees) && migre.ecrituresRencontrees.length === 0);
verifie("migration : état absent → état neuf", L.migrerEtat(null).entite === null);

/* 7. Dialogue : recherche dans le pack du concierge */
const pack = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "connaissances.json"), "utf8"));
verifie("pack du concierge chargé (221 unités attendues)", pack.unites.length >= 200);
const r = L.rechercher(pack.unites, "qu'est-ce que la sculpture cybernétique", 2);
verifie("recherche sculpture cybernétique répond", r.length > 0);
const r2 = L.rechercher(pack.unites, "énergie morphique réseau", 2);
verifie("recherche énergie morphique répond", r2.length > 0);

console.log(`\n${ok} tests verts, ${ko} échecs`);
process.exit(ko ? 1 : 0);
