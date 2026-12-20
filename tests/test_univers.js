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
verifie("le grand espace a un rayon d'au moins 55", L.ESPACE.rayon >= 55);
verifie("séparabilités présentes (anneaux, arcs, seuils)",
  L.SEPARATIONS.anneaux.length >= 3 && L.SEPARATIONS.arcs.length >= 4 && L.SEPARATIONS.seuils.length >= 3);

/* 3. Écritures : de véritables poésies de Jackson en circulation */
verifie("au moins 100 écritures poétiques", L.ECRITURES.length >= 100);
verifie("133 fragments au total", L.ECRITURES.length === 133);
const poemesAttendus = ["J'écris à toi", "Processus", "Formation", "La puissance de l'amour", "Rêve", "Que faire avec l'âme ?", "Guérison"];
verifie("les 7 poèmes du blog alimentent l'espace",
  poemesAttendus.every(t => L.ECRITURES.some(x => x.poeme === t)));
verifie("chaque écriture cite son poème comme source",
  L.ECRITURES.every(x => x.source.indexOf(x.poeme) !== -1 && x.source.indexOf("blog") !== -1));
verifie("aucun titre d'œuvre ni fragment du whiteboard parmi les écritures",
  !L.ECRITURES.some(x => ["geopolitique", "resonances-morphiques", "champs-morphiques", "trame", "syntropie", "devenir-flux"].includes(x.id)));
verifie("chaque écriture a une orbite dans tout l'espace (rayon, angle, vitesse, hauteur)",
  L.ECRITURES.every(x => x.rayon >= 10 && x.rayon <= 55 && x.vitesse !== 0 && x.hauteur >= 2 && x.hauteur <= 9));
verifie("les écritures circulent dans les deux sens",
  L.ECRITURES.some(x => x.vitesse > 0) && L.ECRITURES.some(x => x.vitesse < 0));
verifie("chaque écriture porte une phase de pulsation vibratile",
  L.ECRITURES.every(x => typeof x.phase === "number" && x.phase >= 0 && x.phase < 1));
const ec = L.ECRITURES[0];
const p0 = L.positionEcriture(ec, 0), p60 = L.positionEcriture(ec, 60);
verifie("position à t=0 sur le rayon de l'orbite", Math.abs(Math.hypot(p0.x, p0.z) - ec.rayon) < 1e-9);
verifie("la circulation déplace l'écriture", Math.hypot(p60.x - p0.x, p60.z - p0.z) > 0.5);
const pTour = L.positionEcriture(ec, 360 / Math.abs(ec.vitesse));
verifie("un tour complet ramène l'écriture à son point de départ",
  Math.hypot(pTour.x - p0.x, pTour.z - p0.z) < 1e-6);
verifie("la pulsation vibratile oscille entre 0 et 1",
  [0, 1.3, 2.6, 3.9, 5.2].every(t => { const v = L.pulsation(0.25, t); return v >= 0 && v <= 1; }));
verifie("la pulsation varie dans le temps", L.pulsation(0, 0) !== L.pulsation(0, 1.3));

/* 4. Images : plus de 300, séries, labyrinthe, compositions, échelles */
verifie("au moins 360 images des archives", L.IMAGES.length >= 360);
verifie("368 images sélectionnées", L.IMAGES.length === 368);
const base = path.join(__dirname, "..", "assets", "img");
verifie("toutes les images existent sur disque", L.IMAGES.every(im => fs.existsSync(path.join(base, im.fichier))));
verifie("chaque image garde sa source d'archive (exp-vis)",
  L.IMAGES.every(im => /^exp-vis-\d{3,4}\.jpg$/.test(im.source)));
verifie("18 séries composées", L.SERIES.length === 18);
verifie("les compositions couvrent grille, arc, spirale et constellation",
  ["grille", "arc", "spirale", "constellation"].every(c => L.SERIES.some(s => s.composition === c)));
const serieRes = L.SERIES.find(s => s.id === "resonances");
verifie("la série Résonances rassemble ses 20 dessins", serieRes && serieRes.images.length === 20);
verifie("les séries viennent de planches uniques du Canva",
  L.SERIES.every(s => s.theme.indexOf("planche") !== -1));
const lab = L.positionsLabyrinthe();
verifie("le labyrinthe a au moins 40 murs d'images", lab.murs.length >= 40);
verifie("le labyrinthe a une entrée", !!lab.entree);
const placements = L.placementsImages();
verifie("chaque image sélectionnée est placée", new Set(placements.map(p => p.fichier)).size === L.IMAGES.length);
verifie("au moins 40 panneaux dans le labyrinthe",
  placements.filter(p => p.role === "labyrinthe").length >= 40);
verifie("les placements restent dans le grand espace",
  placements.every(p => Math.hypot(p.x, p.z) <= L.ESPACE.rayon));
verifie("échelles variées : de très petits à de très grands travaux",
  Math.min(...placements.map(p => p.echelle)) <= 0.6 && Math.max(...placements.map(p => p.echelle)) >= 2.5);
verifie("les panneaux du labyrinthe portent une phase de vibration",
  placements.filter(p => p.role === "labyrinthe").every(p => typeof p.phase === "number"));

/* 5. Progression : la rencontre des poésies (seuils 0 / 25 % / 55 % / 85 %) */
verifie("seuils proportionnés au nombre d'écritures",
  L.NIVEAUX[0].seuil === 0 && L.NIVEAUX[1].seuil === 34 && L.NIVEAUX[2].seuil === 74 && L.NIVEAUX[3].seuil === 114);
const etat = L.nouvelEtat();
verifie("niveau initial Dialogue", L.niveauPour(0) === "Dialogue");
L.rencontrerEcriture(etat, L.ECRITURES[0].id);
verifie("rencontre enregistrée", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, L.ECRITURES[0].id);
verifie("rencontre idempotente", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, "id-inconnu");
verifie("id inconnu ignoré", etat.ecrituresRencontrees.length === 1);
L.ECRITURES.slice(1, 34).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("34 poésies → Exploration", L.niveauPour(etat.ecrituresRencontrees.length) === "Exploration");
L.ECRITURES.slice(34, 74).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("74 poésies → Immersion", L.niveauPour(etat.ecrituresRencontrees.length) === "Immersion");
L.ECRITURES.slice(74, 114).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("114 poésies → Articulation continue", L.niveauPour(etat.ecrituresRencontrees.length) === "Articulation continue");
L.ECRITURES.slice(114).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("les 133 poésies sont rencontrables", etat.ecrituresRencontrees.length === 133);

/* 6. Migration de l'ancien état (écritures titres et whiteboard) */
const ancien = { entite: e2, ecrituresRencontrees: ["trame", "geopolitique", "noise"], sallesValidees: ["godard"] };
const migre = L.migrerEtat(ancien);
verifie("migration : l'entité traverse intacte", migre.entite && migre.entite.nom === "RocTest");
verifie("migration : les anciennes rencontres sortent, la progression repart propre",
  Array.isArray(migre.ecrituresRencontrees) && migre.ecrituresRencontrees.length === 0 && migre.sallesValidees === undefined);
const migre2 = L.migrerEtat({ entite: null, ecrituresRencontrees: [L.ECRITURES[3].id] });
verifie("migration : une rencontre de poésie survit", migre2.ecrituresRencontrees.length === 1);
verifie("migration : état absent → état neuf", L.migrerEtat(null).entite === null);

/* 7. Dialogue : recherche dans le pack du concierge */
const pack = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "connaissances.json"), "utf8"));
verifie("pack du concierge chargé (221 unités attendues)", pack.unites.length >= 200);
const r = L.rechercher(pack.unites, "qu'est-ce que la sculpture cybernétique", 2);
verifie("recherche sculpture cybernétique répond", r.length > 0);
const r2 = L.rechercher(pack.unites, "énergie morphique réseau", 2);
verifie("recherche énergie morphique répond", r2.length > 0);

/* 8. Expansion par vagues et dynamiques de vie (vague 2) */
verifie("registre d'expansion présent, deux vagues consignées",
  Array.isArray(L.EXPANSIONS) && L.EXPANSIONS.length === 2);
verifie("la vague 2 ajoute 40 images",
  L.EXPANSIONS[1].imagesAjoutees === 40 && L.EXPANSIONS[1].fragmentsAjoutes === 0);
verifie("les totaux du registre suivent les données réelles",
  L.EXPANSIONS[L.EXPANSIONS.length - 1].totalImages === L.IMAGES.length &&
  L.EXPANSIONS[L.EXPANSIONS.length - 1].totalFragments === L.ECRITURES.length);
verifie("chaque vague porte une date et une note de conquête",
  L.EXPANSIONS.every(v => /^\d{4}-\d{2}-\d{2}$/.test(v.date) && typeof v.note === "string" && v.note.length > 20));
["planche-15", "planche-21", "planche-27"].forEach(id => {
  const s = L.SERIES.find(x => x.id === id);
  verifie("série nouvelle " + id + " composée depuis sa planche",
    !!s && s.images.length >= 12 && s.theme.indexOf("planche") !== -1);
});
verifie("les images de la vague 2 viennent des planches 15, 21 et 27",
  L.IMAGES.slice(328).every(im => ["planche-15", "planche-21", "planche-27"].includes(im.serie)));
verifie("chaque réglage de dynamique est un interrupteur booléen",
  ["deriveAnneaux", "deriveSeries", "balancementPanneaux", "respirationLabyrinthe",
   "particules", "sillage", "haloRencontre", "fondus"]
    .every(k => typeof L.DYNAMIQUE[k] === "boolean"));
const ptsP = L.positionsParticules(900, 58);
verifie("le champ de particules compte le nombre demandé", ptsP.length === 900);
verifie("les particules restent dans l'espace, en suspension",
  ptsP.every(p => Math.hypot(p.x, p.z) <= 58 && p.y >= 0.5 && p.y <= 9));
verifie("le champ de particules est déterministe",
  JSON.stringify(L.positionsParticules(12, 58)) === JSON.stringify(L.positionsParticules(12, 58)));
verifie("la proximité éclaire le champ : plein au cœur, nul au loin",
  L.facteurProximite(0, 26) === 1 && L.facteurProximite(26, 26) === 0 && L.facteurProximite(60, 26) === 0);
verifie("la proximité croît en approchant du cœur",
  L.facteurProximite(6, 26) > L.facteurProximite(18, 26));
verifie("la dérive tourne d'un tour complet sur sa durée",
  Math.abs(L.angleDerive(900, 900000, 1) - 360) < 1e-9 && Math.abs(L.angleDerive(450, 900000, -1) + 180) < 1e-9);
const groupes = placements.filter(p => p.groupe);
verifie("chaque panneau de série porte son repère de groupe",
  groupes.length === L.IMAGES.filter(im => im.role === "serie").length &&
  groupes.every(p => typeof p.lx === "number" && typeof p.rotationGroupe === "number" && typeof p.rotationYLocale === "number"));
verifie("le repère de groupe recompose la position absolue du panneau",
  groupes.every(p => {
    const th = p.rotationGroupe * Math.PI / 180;
    const x = p.gx + p.lx * Math.cos(th) + p.lz * Math.sin(th);
    const z = p.gz - p.lx * Math.sin(th) + p.lz * Math.cos(th);
    return Math.hypot(x - p.x, z - p.z) < 0.25;
  }));

console.log(`\n${ok} tests verts, ${ko} échecs`);
process.exit(ko ? 1 : 0);

