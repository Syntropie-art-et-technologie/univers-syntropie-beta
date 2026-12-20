/* Univers Syntropie — logique pure (navigateur et tests Node).
   Génération d'entité transsubjective, écritures circulantes dans
   un espace unique et continu, niveaux d'articulation et recherche
   dans le pack de connaissances du concierge épistémique
   (même principe TF-IDF que son widget).

   Les écritures portent des fragments et des titres issus des
   matériaux de Jackson : le whiteboard Canva « Écritures de
   Recherche 1 » (design DAHYoK1U9ZE) et le portfolio « Travaux
   Bidimensionnels — Syntropie » (Écritures en Recherche 1,
   08/10/2026). Chaque écriture cite sa source. */
(function (racine) {
  "use strict";

  var ELEMENTS = {
    eau:     { forme: "sphere",    syllabes: ["Ond", "Mar", "Flu", "Ner"],  matiereDefaut: "verre" },
    terre:   { forme: "box",       syllabes: ["Ter", "Arg", "Sed", "Roc"],  matiereDefaut: "pierre" },
    feu:     { forme: "cone",      syllabes: ["Ign", "Sol", "Bra", "Pyrr"], matiereDefaut: "metal" },
    air:     { forme: "torus",     syllabes: ["Ael", "Ven", "Sou", "Zeph"], matiereDefaut: "nuage" },
    lumiere: { forme: "octahedron", syllabes: ["Lux", "Pho", "Aur", "Hel"], matiereDefaut: "verre" }
  };

  var MATIERES = {
    verre:  { opacity: 0.55, transparent: true,  roughness: 0.1, metalness: 0.1 },
    metal:  { opacity: 1,    transparent: false, roughness: 0.35, metalness: 0.9 },
    pierre: { opacity: 1,    transparent: false, roughness: 0.95, metalness: 0.0 },
    nuage:  { opacity: 0.35, transparent: true,  roughness: 1, metalness: 0.0 }
  };

  var RYTHMES = {
    lent:   { dureeRotation: 24000, dureePulsation: 6000 },
    pulsant:{ dureeRotation: 9000,  dureePulsation: 1600 },
    continu:{ dureeRotation: 14000, dureePulsation: 3200 }
  };

  var SRC_CANVA = "Whiteboard « Écritures de Recherche 1 » — Canva";
  var SRC_PORTFOLIO = "Travaux Bidimensionnels — Syntropie (Écritures en Recherche 1)";

  /* Les écritures qui habitent l'espace comme un tout et circulent
     en lui. rayon : distance au centre ; angle : position initiale
     (degrés) ; vitesse : dérive angulaire (degrés/seconde, le signe
     donne le sens) ; hauteur : altitude du fragment. */
  var ECRITURES_BRUTES = [
    /* — Titres d'œuvres du portfolio Travaux Bidimensionnels — */
    { id: "geopolitique", titre: "Géopolitique",
      texte: "Œuvre en p5.js.", source: SRC_PORTFOLIO },
    { id: "sante-guerison", titre: "Santé, guérison, synergie et diversité",
      texte: "Œuvre en MS Paint.", source: SRC_PORTFOLIO },
    { id: "resonances-morphiques", titre: "Résonances Morphiques",
      texte: "Stylo sur papier — pièce originale.", source: SRC_PORTFOLIO },
    { id: "noise", titre: "Noise",
      texte: "Œuvre en p5.js.", source: SRC_PORTFOLIO },
    { id: "eclaboussures", titre: "Éclaboussures",
      texte: "Œuvre sous Photoshop.", source: SRC_PORTFOLIO },
    { id: "lotus-sacree", titre: "Lotus Sacrée",
      texte: "Œuvre en p5.js.", source: SRC_PORTFOLIO },
    { id: "scenarios-en-reseau", titre: "Scénarios en réseau",
      texte: "Œuvre en p5.js.", source: SRC_PORTFOLIO },
    { id: "structure-de-repetition", titre: "Quatre essais sur la structure de répétition",
      texte: "Œuvre en p5.js.", source: SRC_PORTFOLIO },
    /* — Fragments du whiteboard Écritures de Recherche 1 — */
    { id: "champs-morphiques", titre: "Champs morphiques",
      texte: "Champs énergétiques, morphiques, gravitationnels et vibrationnels.",
      source: SRC_CANVA },
    { id: "rythme-harmonie-melodie", titre: "Rythme · Harmonie · Mélodie",
      texte: "Modulation, répétition, transposition, juxtaposition.",
      source: SRC_CANVA },
    { id: "subjectivite-polyphonique", titre: "Subjectivité polyphonique",
      texte: "Pulsion, affection, cognition — champs de virtualités, tentacularité.",
      source: SRC_CANVA },
    { id: "pensee-rhizomatique", titre: "Pensée rhizomatique",
      texte: "Racines et parcours ; connexions, intégrations.",
      source: SRC_CANVA },
    { id: "trame", titre: "Trame",
      texte: "Relais de narratives morphiques-sémiotiques transversales : enfilage, feutrage, emmêlement, suivi, tri.",
      source: SRC_CANVA },
    { id: "syntropie", titre: "Syntropie",
      texte: "Harmonie, synergie, gestion, durabilité, bien-vivre.",
      source: SRC_CANVA },
    { id: "devenir-flux", titre: "Devenir-flux",
      texte: "Devenir-flux d'intensités vibratiles, cosmiques, dans un paysage morphique.",
      source: SRC_CANVA },
    { id: "creer-un-monde", titre: "Créer un monde",
      texte: "Créer c'est remplir un monde avec des images, et alors les synergiser avec la théorie ; les images se transforment en quelque chose de vivant, et nous continuons à les nourrir.",
      source: SRC_CANVA },
    { id: "futurabilite", titre: "Futurabilité(s)",
      texte: "Hybridations humain-machine-organismes ; imaginaires post-cybernétiques.",
      source: SRC_CANVA },
    { id: "resonance-morphique", titre: "Résonance morphique",
      texte: "Production de réalités multiversiques ; mundifications — créer des mondes.",
      source: SRC_CANVA }
  ];

  var ECRITURES = ECRITURES_BRUTES.map(function (e, i) {
    return {
      id: e.id, titre: e.titre, texte: e.texte, source: e.source,
      rayon: 9 + ((i * 37) % 13),
      angle: Math.round(i * (360 / ECRITURES_BRUTES.length) + (i % 3) * 7),
      vitesse: (i % 2 === 0 ? 1 : -1) * (1.1 + (i % 4) * 0.35),
      hauteur: 2.1 + (i % 5) * 0.55
    };
  });

  /* Position d'une écriture à l'instant t (secondes) : la dérive
     angulaire la fait circuler autour du centre de l'espace. */
  function positionEcriture(ecriture, tSecondes) {
    var a = (ecriture.angle + ecriture.vitesse * tSecondes) * Math.PI / 180;
    return {
      x: ecriture.rayon * Math.cos(a),
      z: -ecriture.rayon * Math.sin(a),
      y: ecriture.hauteur
    };
  }

  /* Les 48 images des archives qui résonnent autour de l'espace :
     série Résonances (espace-res), premières expériences visuelles
     (espace-vis) et images du whiteboard Écritures de Recherche 1
     (espace-01 à espace-28, extraites des 1 944 images du Canva). */
  var IMAGES = [];
  (function () {
    var i, n;
    for (i = 1; i <= 10; i++) { n = String(i).padStart(2, "0"); IMAGES.push("espace-res-" + n + ".jpg"); }
    for (i = 1; i <= 10; i++) { n = String(i).padStart(2, "0"); IMAGES.push("espace-vis-" + n + ".jpg"); }
    for (i = 1; i <= 28; i++) { n = String(i).padStart(2, "0"); IMAGES.push("espace-" + n + ".jpg"); }
  })();

  /* Niveaux d'articulation : seuils recalculés sur les 18 écritures
     rencontrées. */
  var NIVEAUX = [
    { seuil: 0,  nom: "Dialogue" },
    { seuil: 4,  nom: "Exploration" },
    { seuil: 10, nom: "Immersion" },
    { seuil: 16, nom: "Articulation continue" }
  ];

  function niveauPour(ecrituresRencontrees) {
    var n = NIVEAUX[0];
    NIVEAUX.forEach(function (niv) { if (ecrituresRencontrees >= niv.seuil) n = niv; });
    return n.nom;
  }

  function genererEntite(reponses) {
    var el = ELEMENTS[reponses.element] || ELEMENTS.lumiere;
    var mat = MATIERES[reponses.matiere] || MATIERES[el.matiereDefaut];
    var ryt = RYTHMES[reponses.rythme] || RYTHMES.continu;
    var graine = (reponses.intention || "") + (reponses.element || "") + (reponses.couleur || "");
    var h = 0;
    for (var i = 0; i < graine.length; i++) h = (h * 31 + graine.charCodeAt(i)) >>> 0;
    var nom = (reponses.nom && reponses.nom.trim())
      ? reponses.nom.trim()
      : el.syllabes[h % el.syllabes.length] + ["ia", "os", "éa", "un"][Math.floor(h / 7) % 4];
    return {
      nom: nom,
      element: reponses.element,
      forme: el.forme,
      couleur: reponses.couleur || "#7fb2d9",
      halo: reponses.couleur || "#7fb2d9",
      matiere: reponses.matiere || el.matiereDefaut,
      proprietesMatiere: mat,
      rythme: reponses.rythme || "continu",
      dureeRotation: ryt.dureeRotation,
      dureePulsation: ryt.dureePulsation,
      intention: reponses.intention || "",
      creeeLe: new Date().toISOString()
    };
  }

  function nouvelEtat() {
    return { entite: null, ecrituresRencontrees: [], ecritureProche: null };
  }

  /* Migration de l'état persisté : l'ancienne progression par salles
     laisse place à la rencontre des écritures ; l'entité du
     participant traverse la migration intacte. */
  function migrerEtat(brut) {
    var etat = nouvelEtat();
    if (!brut || typeof brut !== "object") return etat;
    if (brut.entite) etat.entite = brut.entite;
    if (Array.isArray(brut.ecrituresRencontrees)) {
      etat.ecrituresRencontrees = brut.ecrituresRencontrees.filter(function (id) {
        return ECRITURES.some(function (e) { return e.id === id; });
      });
    }
    return etat;
  }

  function rencontrerEcriture(etat, ecritureId) {
    if (!ECRITURES.some(function (e) { return e.id === ecritureId; })) {
      return niveauPour(etat.ecrituresRencontrees.length);
    }
    if (etat.ecrituresRencontrees.indexOf(ecritureId) === -1) {
      etat.ecrituresRencontrees.push(ecritureId);
    }
    return niveauPour(etat.ecrituresRencontrees.length);
  }

  /* --- Recherche TF-IDF dans le pack de connaissances du concierge --- */
  function normaliser(texte) {
    return (texte || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function jetons(texte) { return normaliser(texte).match(/[a-z0-9]+/g) || []; }

  function rechercher(unites, question, limite) {
    limite = limite || 3;
    var df = {};
    var freqs = unites.map(function (u) {
      var c = {};
      jetons(u.titre + " " + u.texte).forEach(function (m) { c[m] = (c[m] || 0) + 1; });
      Object.keys(c).forEach(function (m) { df[m] = (df[m] || 0) + 1; });
      return c;
    });
    var idf = function (m) { return Math.log((unites.length + 1) / ((df[m] || 0) + 1)) + 1; };
    var q = {};
    var qn = 0;
    Array.from(new Set(jetons(question))).forEach(function (m) { q[m] = idf(m); qn += q[m] * q[m]; });
    qn = Math.sqrt(qn) || 1;
    var res = [];
    unites.forEach(function (u, i) {
      var dot = 0, n = 0;
      Object.keys(freqs[i]).forEach(function (m) {
        var p = freqs[i][m] * idf(m);
        n += p * p;
        if (q[m]) dot += p * q[m];
      });
      var score = dot / ((Math.sqrt(n) || 1) * qn);
      if (score > 0.05) res.push({ unite: u, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, limite);
  }

  var api = {
    ELEMENTS: ELEMENTS, MATIERES: MATIERES, RYTHMES: RYTHMES,
    ECRITURES: ECRITURES, IMAGES: IMAGES, NIVEAUX: NIVEAUX,
    niveauPour: niveauPour, genererEntite: genererEntite,
    nouvelEtat: nouvelEtat, migrerEtat: migrerEtat,
    rencontrerEcriture: rencontrerEcriture,
    positionEcriture: positionEcriture, rechercher: rechercher
  };
  racine.UniversLogique = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
