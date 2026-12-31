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
verifie("41 mots-clés en circulation (Mots.txt, consigne du 22 déc. 2026)", L.ECRITURES.length === 41);
verifie("chaque écriture est une ligne unique de Mots.txt",
  L.ECRITURES.every(x => x.texte.length > 0 && x.texte.indexOf("\n") === -1));
verifie("chaque écriture cite sa source Mot-clé",
  L.ECRITURES.every(x => x.source.indexOf("Mot-clé") !== -1));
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
  L.NIVEAUX[0].seuil === 0 && L.NIVEAUX[1].seuil === 11 && L.NIVEAUX[2].seuil === 23 && L.NIVEAUX[3].seuil === 35);
const etat = L.nouvelEtat();
verifie("niveau initial Dialogue", L.niveauPour(0) === "Dialogue");
L.rencontrerEcriture(etat, L.ECRITURES[0].id);
verifie("rencontre enregistrée", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, L.ECRITURES[0].id);
verifie("rencontre idempotente", etat.ecrituresRencontrees.length === 1);
L.rencontrerEcriture(etat, "id-inconnu");
verifie("id inconnu ignoré", etat.ecrituresRencontrees.length === 1);
L.ECRITURES.slice(1, 11).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("11 mots-clés → Exploration", L.niveauPour(etat.ecrituresRencontrees.length) === "Exploration");
L.ECRITURES.slice(11, 23).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("23 mots-clés → Immersion", L.niveauPour(etat.ecrituresRencontrees.length) === "Immersion");
L.ECRITURES.slice(23, 35).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("35 mots-clés → Articulation continue", L.niveauPour(etat.ecrituresRencontrees.length) === "Articulation continue");
L.ECRITURES.slice(35).forEach(x => L.rencontrerEcriture(etat, x.id));
verifie("les 41 mots-clés sont rencontrables", etat.ecrituresRencontrees.length === 41);

/* 6. Migration de l'ancien état (écritures titres et whiteboard) */
const ancien = { entite: e2, ecrituresRencontrees: ["trame", "geopolitique", "noise"], sallesValidees: ["godard"] };
const migre = L.migrerEtat(ancien);
verifie("migration : l'entité du questionnaire sort de l'état, elle renaît du parcours",
  migre.entite === null);
verifie("migration : les anciennes rencontres sortent, la progression repart propre",
  Array.isArray(migre.ecrituresRencontrees) && migre.ecrituresRencontrees.length === 0 && migre.sallesValidees === undefined);
const migre2 = L.migrerEtat({ entite: null, ecrituresRencontrees: [L.ECRITURES[3].id] });
verifie("migration : une rencontre de poésie survit", migre2.ecrituresRencontrees.length === 1);
verifie("migration : état absent → état neuf", L.migrerEtat(null).entite === null);
verifie("état neuf : les systèmes de la révision vivent dans l'état de session",
  (() => { const s = L.nouvelEtat(); return s.profil && s.contemplations && Array.isArray(s.attractions) &&
    s.modifications && Array.isArray(s.traces) && Array.isArray(s.parcours) && s.perte === null; })());

/* 7. Dialogue : recherche dans le pack du concierge */
const pack = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "connaissances.json"), "utf8"));
verifie("pack du concierge chargé (221 unités attendues)", pack.unites.length >= 200);
const r = L.rechercher(pack.unites, "qu'est-ce que la sculpture cybernétique", 2);
verifie("recherche sculpture cybernétique répond", r.length > 0);
const r2 = L.rechercher(pack.unites, "énergie morphique réseau", 2);
verifie("recherche énergie morphique répond", r2.length > 0);

/* 8. Expansion par vagues et dynamiques de vie (vague 2) */
verifie("registre d'expansion présent, trois vagues consignées",
  Array.isArray(L.EXPANSIONS) && L.EXPANSIONS.length === 3);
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
   "particulesMemoire", "sillage", "haloRencontre", "fondus",
   "entiteParcours", "retroaction", "regimesDensite", "partition", "sortie"]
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

/* 9. Entité née du parcours (révision critique 02) */
verifie("profil neuf : aucune entité avant 45 secondes de parcours",
  L.entiteDepuisParcours(L.nouveauProfil(), {}, placements) === null);
verifie("émergence nulle avant 30 s, pleine à 150 s et au-delà",
  L.facteurEmergence({ duree: 20 }) === 0 && L.facteurEmergence({ duree: 90 }) > 0 &&
  L.facteurEmergence({ duree: 90 }) < 1 && L.facteurEmergence({ duree: 200 }) === 1);
const profCalme = L.nouveauProfil();
for (let i = 0; i < 120; i++) L.nourrirProfil(profCalme, { dt: 1, x: 2, z: 10, vitesse: 0, distImage: 9, distPoeme: 2, densiteLocale: 1 });
const entCalme = L.entiteDepuisParcours(profCalme, {}, placements);
verifie("visiteur immobile auprès des poèmes : une entité naît du parcours",
  !!entCalme && entCalme.neeDuParcours === true && entCalme.nom.length > 0);
verifie("immobilité dominante → forme sphère", entCalme.forme === "sphere");
verifie("temps auprès des poèmes → matière nuage", entCalme.matiere === "nuage");
verifie("l'entité née du parcours ne porte aucune intention déclarée", entCalme.intention === "");
const profVite = L.nouveauProfil();
for (let i = 0; i < 100; i++) L.nourrirProfil(profVite, { dt: 1, x: i * 0.5, z: 20 - i * 0.2, vitesse: 3, distImage: 20, distPoeme: 20, densiteLocale: 3 });
verifie("visiteur rapide → forme cône", L.entiteDepuisParcours(profVite, {}, placements).forme === "cone");
const profRetours = L.nouveauProfil();
[[0, 0], [20, 0], [0, 0], [20, 0], [0, 0]].forEach(([x, z], i) =>
  L.nourrirProfil(profRetours, { dt: 12, x, z, vitesse: 1, distImage: 30, distPoeme: 30, densiteLocale: 3 }));
verifie("les retours vers une cellule déjà traversée se comptent",
  L.resumerProfil(profRetours).retours >= 2);
const resumeCalme = L.resumerProfil(profCalme);
verifie("le résumé du profil donne des parts entre 0 et 1",
  resumeCalme.partImmobile === 1 && resumeCalme.partPresPoemes === 1 && resumeCalme.vitesseMoyenne === 0);

/* 10. Boucle de rétroaction (révision critique 03) */
const etatR = L.nouvelEtat();
const imgLibre = placements.find(p => p.role === "libre");
verifie("contemplation sous le seuil : aucune attraction",
  L.contempler(etatR, imgLibre.fichier, 3, 10) === null);
const attractions = L.contempler(etatR, imgLibre.fichier, 3.5, 13.5);
verifie("six secondes de contemplation chargent l'image d'attraction",
  Array.isArray(attractions) && attractions.length === 2);
verifie("l'attraction vise des poèmes réels et dure 90 secondes",
  attractions.every(a => L.ECRITURES.some(e => e.id === a.poemeId) && a.fin - a.debut === 90));
const poemeAttire = L.ECRITURES.find(e => e.id === attractions[0].poemeId);
verifie("l'attraction est active pendant sa fenêtre, inactive après",
  !!L.attractionActive(etatR, poemeAttire.id, 40) && L.attractionActive(etatR, poemeAttire.id, 200) === null);
const baseAtt = L.positionEcriture(poemeAttire, 60);
const posAtt = L.positionAttiree(baseAtt, poemeAttire, 60, etatR);
verifie("le poème attiré glisse vers l'image contemplée",
  Math.hypot(posAtt.x - imgLibre.x, posAtt.z - imgLibre.z) < Math.hypot(baseAtt.x - imgLibre.x, baseAtt.z - imgLibre.z));
const tracesAvant = etatR.traces.length;
const evFb = L.rencontreFeedback(etatR, poemeAttire, { x: imgLibre.x, y: imgLibre.y, z: imgLibre.z }, 60);
verifie("la rencontre poème-image produit un événement de rétroaction", !!evFb && evFb.type === "rencontre-poeme-image");
verifie("la rencontre modifie un troisième élément, ailleurs que l'image source",
  !!etatR.modifications[evFb.cible] && evFb.cible !== imgLibre.fichier);
verifie("la modification porte le facteur de résonance de session",
  etatR.modifications[evFb.cible].facteur === 1.18);
verifie("la rencontre dépose ses traces-mémoire", etatR.traces.length >= tracesAvant + 12);
verifie("l'attraction consommée ne se redéclenche pas",
  L.rencontreFeedback(etatR, poemeAttire, { x: imgLibre.x, y: imgLibre.y, z: imgLibre.z }, 61) === null);
verifie("une image ne charge qu'une attraction par session",
  L.contempler(etatR, imgLibre.fichier, 10, 300) === null);

/* 11. Régimes de densité (révision critique 04) */
verifie("chaque placement porte l'un des cinq régimes",
  placements.every(p => ["rarefaction", "constellation", "concentration", "suspension", "reapparition"].includes(p.regime)));
verifie("concentration = les 50 parois, raréfaction et réapparition = 24 chacune",
  placements.filter(p => p.regime === "concentration").length === 50 &&
  placements.filter(p => p.regime === "rarefaction").length === 24 &&
  placements.filter(p => p.regime === "reapparition").length === 24);
const etatD = L.nouvelEtat();
const visibles0 = L.compterVisibles(placements, 0, etatD);
verifie("à l'ouverture, environ un tiers du corpus est visible, deux tiers en réserve",
  visibles0 >= 100 && visibles0 <= 145 && visibles0 < placements.length / 2);
verifie("la fenêtre de constellation compte trois images et tourne avec le temps",
  L.fenetreConstellation(15, 0).length === 3 &&
  JSON.stringify(L.fenetreConstellation(15, 0)) !== JSON.stringify(L.fenetreConstellation(15, 45)));
const taillesSeries = {};
placements.forEach(p => { if (p.serie) taillesSeries[p.serie] = (taillesSeries[p.serie] || 0) + 1; });
const pSusp = placements.find(p => p.regime === "suspension");
verifie("suspension : invisible au début, affleure à la phase de profondeur",
  L.imageVisible(pSusp, 10, etatD, taillesSeries) === false &&
  L.imageVisible(pSusp, 200, etatD, taillesSeries) === true);
verifie("suspension : le premier événement de rétroaction lève aussi la suspension",
  (() => { const s2 = L.nouvelEtat(); s2.evenements.push({ type: "x" }); return L.imageVisible(pSusp, 10, s2, taillesSeries) === true; })());
const pAnneau = placements.find(p => p.regime === "reapparition" && p.indice === 10);
verifie("réapparition : l'anneau entre au fil des événements",
  L.imageVisible(pAnneau, 0, etatD, taillesSeries) === false &&
  (() => { const s3 = L.nouvelEtat(); for (let i = 0; i < 4; i++) s3.evenements.push({ type: "x" });
           return L.imageVisible(pAnneau, 0, s3, taillesSeries) === true; })());
verifie("la réapparition place l'image au miroir de son emplacement",
  (() => { const m = L.positionReapparition(pAnneau); return m.x === -pAnneau.x && m.z === -pAnneau.z; })());

/* 12. Parois généalogiques (révision critique 05) */
verifie("la généalogie couvre les 20 dessins Résonances du corpus",
  L.PAROIS_GENEALOGIE.length === 20 &&
  L.PAROIS_GENEALOGIE.every((g, i) => g.fichier === "img-" + String(i + 1).padStart(3, "0") + ".jpg"));
verifie("chaque mesure de dessin est complète et bornée",
  L.PAROIS_GENEALOGIE.every(g => g.densite > 0 && g.densite < 0.6 && g.orientation >= 0 && g.orientation < 180 &&
    g.coherence >= 0 && g.coherence <= 1 && g.intervalle > 0 && g.traversees > 0));
verifie("la paroi n° i hérite du dessin (i mod 20)",
  L.parametresParoi(0).dessin === "img-001.jpg" && L.parametresParoi(20).dessin === "img-001.jpg" &&
  L.parametresParoi(7).dessin === "img-008.jpg");
verifie("les paramètres dérivés restent dans leurs plages",
  placements.filter(p => p.role === "labyrinthe").every(p => p.paroi &&
    p.paroi.hauteurFacteur >= 0.9 && p.paroi.hauteurFacteur <= 1.15 &&
    Math.abs(p.paroi.inclinaison) <= 9 && (p.paroi.largeurFacteur === 1 || p.paroi.largeurFacteur === 0.62)));
verifie("au moins une paroi s'interrompt (le blanc du dessin devient passage)",
  placements.filter(p => p.role === "labyrinthe").some(p => p.paroi.largeurFacteur === 0.62));

/* 13. Dramaturgie de la poésie (révision critique 06) */
const comportements = ["perte", "repetitif", "bref", "long", "dense", "errant"];
verifie("chaque écriture porte un comportement lu dans sa structure",
  L.ECRITURES.every(e => comportements.includes(e.comportement)));
const distComp = {};
L.ECRITURES.forEach(e => { distComp[e.comportement] = (distComp[e.comportement] || 0) + 1; });
verifie("le corpus des mots-clés vit en bref et en errant (39 + 2)",
  distComp.bref === 39 && distComp.errant === 2);
const eBref = L.ECRITURES.find(e => e.comportement === "bref");
const eLong = { vitesse: 1, comportement: "long", rayon: 20, phase: 0, texte: "entrée synthétique" };
verifie("le texte bref traverse plus vite que son orbite de base",
  Math.abs(L.vitesseEffective(eBref, {})) > Math.abs(eBref.vitesse));
verifie("le texte long ralentit à l'approche du lecteur",
  Math.abs(L.vitesseEffective(eLong, { distanceVisiteur: 3 })) < Math.abs(eLong.vitesse) &&
  Math.abs(L.vitesseEffective(eLong, { distanceVisiteur: 30 })) === Math.abs(eLong.vitesse));
verifie("la lecture stable immobilise le texte en lecture",
  L.vitesseEffective(eBref, { lecture: true }) === 0 && L.vitesseEffective(eBref, { gelDense: true }) === 0);
const eRep = { vitesse: 1, comportement: "repetitif", rayon: 20, phase: 0, texte: "entrée synthétique" };
verifie("le texte répétitif respire en allers et retours sur son orbite",
  L.rayonEffectif(eRep, 0) !== L.rayonEffectif(eRep, 11.75) &&
  L.rayonEffectif(eBref, 0) === eBref.rayon && L.rayonEffectif(eBref, 30) === eBref.rayon);
const ePerte = { vitesse: 1, comportement: "perte", rayon: 20, phase: 0, texte: "première ligne\nseconde ligne" };
verifie("le poème de perte circule par sa première ligne, sa suite attend une nouvelle rencontre",
  L.texteVisibleEspace(ePerte, 0) === ePerte.texte.split("\n")[0] &&
  L.texteVisibleEspace(ePerte, 1) === ePerte.texte.split("\n")[0] &&
  L.texteVisibleEspace(ePerte, 2) === ePerte.texte &&
  L.texteVisibleEspace(eBref, 0) === eBref.texte);
verifie("le poème en lecture est le plus proche dans le rayon de lecture, un seul à la fois",
  L.poemeEnLecture([{ id: "a", x: 3, z: 0 }, { id: "b", x: 1, z: 1 }], 0, 0, 6.5) === "b" &&
  L.poemeEnLecture([{ id: "a", x: 30, z: 0 }], 0, 0, 6.5) === null);

/* 14. Particules-mémoire (révision critique 07) */
const etatT = L.nouvelEtat();
verifie("le champ de particules démarre éteint", etatT.traces.length === 0 && L.tracesActives(etatT, 0).length === 0);
verifie("deux passages dans une cellule ne déposent encore rien",
  L.noterPassage(etatT, 2, 2, 0) === 0 && L.noterPassage(etatT, 2.5, 2, 5) === 0);
verifie("le troisième passage dépose la densité de la trajectoire répétée",
  L.noterPassage(etatT, 2, 2.5, 10) === 5 && etatT.traces.length === 5);
const act10 = L.tracesActives(etatT, 10), act100 = L.tracesActives(etatT, 100);
verifie("les traces portent leur âge : pleines à la naissance, en effacement ensuite",
  act10.length === 5 && act10.every(tr => tr.alpha > 0.9) && act100.every(tr => tr.alpha < act10[0].alpha));
verifie("les traces s'effacent entièrement après leur durée propre",
  L.tracesActives(etatT, 400).length === 0);
const etatCap = L.nouvelEtat();
for (let i = 0; i < 950; i++) L.ajouterTrace(etatCap, "rencontre", i, 1, 0, 0, 100);
verifie("le champ de traces reste borné à sa capacité", etatCap.traces.length === L.TRACES_MAX);

/* 15. Partition des dix minutes et irréversible (révision critique 08) */
verifie("la partition couvre les dix premières minutes en six phases",
  L.PARTITION.length === 6 && L.phasePartition(10) === "presence" && L.phasePartition(60) === "rencontre" &&
  L.phasePartition(120) === "profondeur" && L.phasePartition(240) === "consequence" &&
  L.phasePartition(360) === "disparition" && L.phasePartition(500) === "retour" && L.phasePartition(700) === "ouverte");
const dominante = L.imageDominante(placements);
verifie("la présence dominante est une image libre, dans le regard initial, de grande échelle",
  dominante.role === "libre" && dominante.z <= 13.5 && dominante.echelle >= 1.3);
const familier = L.elementFamilier(placements, dominante);
verifie("l'élément familier est une autre image libre, proche du départ",
  familier.fichier !== dominante.fichier && Math.hypot(familier.x, familier.z - 13) < 8);
const prem = L.anglePremiereRencontre();
const poemePrem = L.ECRITURES.find(e => e.id === prem.poemeId);
const posPrem = L.positionEcriture(Object.assign({}, poemePrem, { angle: prem.angle }), 60);
verifie("la première rencontre poétique passe près du départ vers la soixantième seconde",
  Math.hypot(posPrem.x - 3.5, posPrem.z - 10) < 6);
const etatP = L.nouvelEtat();
verifie("la perte se déclenche une fois et rend l'image définitivement invisible",
  !!L.declencherPerte(etatP, dominante.fichier, "anneau-40", 200) &&
  L.declencherPerte(etatP, dominante.fichier, "anneau-40", 300) === null &&
  L.imageVisible(dominante, 500, etatP, taillesSeries) === false);
verifie("le retour transformé vise la dominante vivante, puis l'élément déplacé après la perte",
  L.cibleRetourTransforme(L.nouvelEtat(), dominante, familier) === dominante.fichier &&
  (() => { const s4 = L.nouvelEtat(); s4.perte = { fichier: dominante.fichier }; s4.deplacement = { fichier: familier.fichier };
           return L.cibleRetourTransforme(s4, dominante, familier) === familier.fichier; })());

/* 16. Sortie et signature (révision critique 10) */
const etatS = L.nouvelEtat();
etatS.parcours.push({ x: 0, z: 13, t: 0 }, { x: 5, z: 8, t: 60 }, { x: -3, z: 2, t: 120 });
L.rencontrerEcriture(etatS, L.ECRITURES[5].id);
L.ajouterTrace(etatS, "rencontre", 4, 2, 6, 100, 300);
const sortie = L.composerSortie(etatS, 180);
verifie("la composition de sortie rassemble parcours, fragment, traces et durée",
  sortie.parcours.length === 3 && sortie.duree === 180 && sortie.traces.length === 1 &&
  typeof sortie.fragment === "string" && sortie.fragment.length > 0 && sortie.rencontres === 1);
verifie("le fragment de sortie vient du poème le plus rencontré",
  sortie.poeme === L.ECRITURES[5].poeme && sortie.fragment === L.ECRITURES[5].texte);
verifie("sans entité née, la composition garde la place de la forme à venir",
  sortie.entite === null);

/* 17. Panneaux de poésie : seuls les écrits, aucun titre affiché
   (instruction de Jackson, 20 décembre 2026 — les titres des poèmes,
   affichés en jaune, sortent des panneaux ; les textes demeurent) */
const srcUnivers = fs.readFileSync(path.join(__dirname, "..", "assets", "js", "univers.js"), "utf8");
verifie("le panneau dans l'espace affiche le texte du poème sans son titre",
  srcUnivers.indexOf('echap("— " + e.poeme)') === -1 && srcUnivers.indexOf("ecr-texte") !== -1);
verifie("le panneau de lecture ouvre sur le texte, sans titre de poème",
  srcUnivers.indexOf('"<h3>" + e.poeme') === -1);

/* 18. Gameplay : circulation de jeu, sans cliquer
   (instruction de Jackson, 22 décembre 2026 — le regard suit la
   souris librement ; le déplacement est continu, touches enfoncées) */
verifie("le regard libre porte la caméra, sans look-controls",
  srcUnivers.indexOf("regard-libre") !== -1 && srcUnivers.indexOf("look-controls") === -1);
verifie("le déplacement de jeu porte le rig, sans wasd-controls",
  srcUnivers.indexOf("deplacement-jeu") !== -1 && srcUnivers.indexOf("wasd-controls") === -1);
verifie("le regard suit la souris en mouvement, sans bouton maintenu",
  srcUnivers.indexOf("mousemove") !== -1 && srcUnivers.indexOf("movementX") !== -1);
verifie("la capture de la souris reste une option de jeu, jamais une obligation",
  srcUnivers.indexOf("requestPointerLock") !== -1);
verifie("le déplacement se remodèle sur la direction pointée, inclinaison comprise",
  srcUnivers.indexOf("rotation.x") !== -1 && srcUnivers.indexOf("Math.sin(pitch)") !== -1);
verifie("la caméra échappe aux contrôles par défaut d'A-Frame (primitive a-camera proscrite)",
  srcUnivers.indexOf("<a-camera") === -1 && srcUnivers.indexOf('id="camera" camera') !== -1);

console.log(`\n${ok} tests verts, ${ko} échecs`);
process.exit(ko ? 1 : 0);

