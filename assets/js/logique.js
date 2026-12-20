/* Univers Syntropie — logique pure (navigateur et tests Node).
   Génération d'entité transsubjective, poésies de Jackson Cardoso
   Leite en circulation vibratile dans un grand espace unique,
   séries d'images des archives, labyrinthe d'images en résonance
   vibratile, niveaux d'articulation et recherche dans le pack de
   connaissances du concierge épistémique (même principe TF-IDF
   que son widget).

   Les écritures sont de véritables poésies : chaque fragment vient
   d'un poème du blog public de Jackson (étiquette Poésie), cité
   comme source. Les données (fragments, images, séries) vivent
   dans donnees.js, généré depuis les sources. */
(function (racine) {
  "use strict";

  var D = (typeof UniversDonnees !== "undefined") ? UniversDonnees
    : (typeof require !== "undefined" ? require("./donnees.js") : null);
  if (!D) throw new Error("UniversDonnees introuvable : charger donnees.js avant logique.js");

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

  /* ---------- Géométrie du grand espace ----------
     Un espace unique et continu, de rayon 60, traversé par des
     séparabilités : anneaux au sol, arcs de cloisons basses, seuils
     de piliers, et un labyrinthe d'images dans un secteur. */
  var ESPACE = { rayon: 60, hauteurMax: 9 };

  var SEPARATIONS = {
    anneaux: [14, 26, 40, 52],
    arcs: [
      { rayon: 20, debut: 15,  longueur: 70,  hauteur: 1.1 },
      { rayon: 20, debut: 130, longueur: 55,  hauteur: 1.1 },
      { rayon: 33, debut: 300, longueur: 80,  hauteur: 1.3 },
      { rayon: 33, debut: 60,  longueur: 45,  hauteur: 1.3 },
      { rayon: 46, debut: 170, longueur: 65,  hauteur: 1.5 },
      { rayon: 46, debut: 285, longueur: 50,  hauteur: 1.5 }
    ],
    seuils: [
      { angle: 100, rayon: 26 }, { angle: 232, rayon: 26 },
      { angle: 18,  rayon: 40 }, { angle: 322, rayon: 40 }
    ]
  };

  /* Labyrinthe d'images : plan en grille lu ligne par ligne.
     « # » = panneau d'image à hauteur de regard, « · » = passage,
     « E » = entrée du parcours. Le plan se place dans un secteur
     de l'espace (origine polaire), tourné vers le centre. */
  var LABYRINTHE = {
    cellule: 4.2,
    origine: { angle: 208, rayon: 30 },
    plan: [
      "#·#·#·#·#·#",
      "#·#·····#·#",
      "#·##·##·#·#",
      "#····#··#·#",
      "#·#·#·#·#·#",
      "#·#·······#",
      "#·##·###·##",
      "#·········#",
      "#####E#####"
    ]
  };

  function positionsLabyrinthe() {
    var o = LABYRINTHE.origine;
    var a0 = o.angle * Math.PI / 180;
    var ox = o.rayon * Math.cos(a0), oz = -o.rayon * Math.sin(a0);
    var lignes = LABYRINTHE.plan.length, cols = LABYRINTHE.plan[0].length;
    var murs = [], entree = null, k = 0;
    for (var r = 0; r < lignes; r++) {
      for (var c = 0; c < cols; c++) {
        var car = LABYRINTHE.plan[r].charAt(c);
        var lx = (c - (cols - 1) / 2) * LABYRINTHE.cellule;
        var lz = (r - (lignes - 1) / 2) * LABYRINTHE.cellule;
        /* rotation du repère local pour ouvrir le labyrinthe vers le centre */
        var rot = -a0 + Math.PI;
        var x = ox + lx * Math.cos(rot) - lz * Math.sin(rot);
        var z = oz + lx * Math.sin(rot) + lz * Math.cos(rot);
        if (car === "#") { murs.push({ x: x, z: z, rotationY: -rot * 180 / Math.PI, ordre: k++ }); }
        if (car === "E") { entree = { x: x, z: z }; }
      }
    }
    return { murs: murs, entree: entree };
  }

  /* ---------- Écritures : les poésies en circulation vibratile ----------
     Chaque fragment reçoit une orbite dans tout l'espace (rayon
     10 à 54, hauteur 2 à 8,6) et une phase de pulsation propre :
     la résonance vibratile les fait battre doucement, en phase
     décalée les unes des autres. */
  var ECRITURES = D.ECRITURES_BRUTES.map(function (e, i) {
    return {
      id: e.id, poeme: e.poeme, texte: e.texte,
      source: "Poème « " + e.poeme + " » — blog de Jackson Cardoso Leite",
      rayon: 10 + ((i * 41) % 45),
      angle: Math.round(i * (360 / D.ECRITURES_BRUTES.length) + (i % 5) * 4.3),
      vitesse: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 5) * 0.22),
      hauteur: 2 + (i % 9) * 0.8,
      phase: (i % 12) / 12
    };
  });

  function positionEcriture(ecriture, tSecondes) {
    var a = (ecriture.angle + ecriture.vitesse * tSecondes) * Math.PI / 180;
    return {
      x: ecriture.rayon * Math.cos(a),
      z: -ecriture.rayon * Math.sin(a),
      y: ecriture.hauteur
    };
  }

  /* Pulsation de la résonance vibratile : valeur 0..1, période
     commune de 5,2 s, phase propre à chaque écriture et à chaque
     panneau du labyrinthe. */
  function pulsation(phase, tSecondes) {
    return 0.5 + 0.5 * Math.sin(2 * Math.PI * (tSecondes / 5.2 + phase));
  }

  /* ---------- Images : placements dans l'espace ----------
     Chaque image reçoit un placement déterministe : les séries se
     composent (grille, arc, spirale, constellation), le labyrinthe
     suit son plan, l'anneau entoure l'espace, les images libres se
     répartissent en spirale d'or. Les échelles varient de 0,55
     (petits travaux) à 2,9 (grands travaux). */
  var ECHELLES = [0.55, 0.8, 1, 1.3, 1.7, 2.2, 2.9];

  function placementsImages() {
    var parFichier = {};
    D.IMAGES.forEach(function (im) { parFichier[im.fichier] = im; });
    var sortie = [];
    function borne(x, z) {
      var d = Math.hypot(x, z);
      if (d > 57) { x = x * 57 / d; z = z * 57 / d; }
      return [x, z];
    }
    function pousse(im, x, z, y, rotationY, extra) {
      var idx = sortie.length;
      var b = borne(x, z);
      var p = {
        fichier: im.fichier, source: im.source, role: im.role, serie: im.serie,
        x: Math.round(b[0] * 10) / 10, z: Math.round(b[1] * 10) / 10, y: y,
        rotationY: Math.round(rotationY * 10) / 10,
        echelle: ECHELLES[idx % ECHELLES.length]
      };
      if (extra) Object.keys(extra).forEach(function (k) { p[k] = extra[k]; });
      sortie.push(p);
    }
    /* Anneau de résonance : les images entourent tout l'espace */
    var anneau = D.IMAGES.filter(function (im) { return im.role === "anneau"; });
    anneau.forEach(function (im, i) {
      var a = i * (360 / anneau.length) * Math.PI / 180;
      pousse(im, 56 * Math.cos(a), -56 * Math.sin(a), 4.6, -i * (360 / anneau.length) + 90);
    });
    /* Séries composées, chacune dans son secteur de l'espace */
    D.SERIES.forEach(function (s, si) {
      var aC = (si * (360 / D.SERIES.length) + 12) * Math.PI / 180;
      var rC = 30 + (si % 3) * 7;
      var cx = rC * Math.cos(aC), cz = -rC * Math.sin(aC);
      var n = s.images.length;
      s.images.forEach(function (f, j) {
        var lx = 0, lz = 0, y = 2.6, rot = -aC * 180 / Math.PI + 90;
        if (s.composition === "grille") {
          var col = j % 5, lig = Math.floor(j / 5);
          lx = (col - 2) * 3.6; lz = lig * 1.2; y = 2.1 + lig * 2.6;
        } else if (s.composition === "arc") {
          var aa = (j - (n - 1) / 2) * 0.16;
          lx = 11 * Math.sin(aa); lz = -11 * (1 - Math.cos(aa)); rot += -aa * 180 / Math.PI; y = 2.8;
        } else if (s.composition === "spirale") {
          var as = j * 0.85, rs = 1.6 + j * 0.55;
          lx = rs * Math.cos(as); lz = rs * Math.sin(as); y = 1.9 + (j % 4) * 0.9; rot = -as * 180 / Math.PI;
        } else { /* constellation */
          lx = ((j * 47) % 17) - 8; lz = ((j * 31) % 11) - 5; y = 1.8 + (j % 6) * 1.1;
        }
        var rr = -aC + Math.PI / 2;
        /* Repère du groupe de la série : le groupe porte le centre
           (gx, gz) et la rotation du repère local ; chaque panneau
           garde ses coordonnées locales (lx, lz) et sa rotation
           locale, pour que la scène anime la dérive lente du groupe
           entier autour du centre de l'espace. */
        pousse(parFichier[f], cx + lx * Math.cos(rr) - lz * Math.sin(rr),
               cz + lx * Math.sin(rr) + lz * Math.cos(rr), y, rot, {
          groupe: s.id,
          gx: Math.round(cx * 10) / 10, gz: Math.round(cz * 10) / 10,
          lx: Math.round(lx * 10) / 10, lz: Math.round(lz * 10) / 10,
          rotationGroupe: Math.round(-rr * 180 / Math.PI * 10) / 10,
          rotationYLocale: Math.round((rot + rr * 180 / Math.PI) * 10) / 10
        });
      });
    });
    /* Labyrinthe : un panneau par mur du plan */
    var lab = positionsLabyrinthe();
    var imgLab = D.IMAGES.filter(function (im) { return im.role === "labyrinthe"; });
    lab.murs.forEach(function (m, i) {
      var im = imgLab[i % imgLab.length];
      var b = borne(m.x, m.z);
      sortie.push({
        fichier: im.fichier, source: im.source, role: "labyrinthe", serie: null,
        x: Math.round(b[0] * 10) / 10, z: Math.round(b[1] * 10) / 10, y: 2.5,
        rotationY: Math.round(m.rotationY * 10) / 10,
        echelle: 1.55, phase: (i % 12) / 12
      });
    });
    /* Images libres : spirale d'or dans tout l'espace */
    var libres = D.IMAGES.filter(function (im) { return im.role === "libre"; });
    libres.forEach(function (im, j) {
      var a = j * 137.5 * Math.PI / 180;
      var r = 13 + (j * 1.55) % 40;
      pousse(im, r * Math.cos(a), -r * Math.sin(a), 1.8 + (j % 7) * 0.95, -j * 137.5 + 90);
    });
    return sortie;
  }

  /* ---------- Progression : la rencontre des poésies ----------
     Seuils proportionnés au nombre d'écritures : 0 %, 25 %, 55 %,
     85 % des fragments poétiques rencontrés. */
  var TOTAL = ECRITURES.length;
  var NIVEAUX = [
    { seuil: 0, nom: "Dialogue" },
    { seuil: Math.ceil(TOTAL * 0.25), nom: "Exploration" },
    { seuil: Math.ceil(TOTAL * 0.55), nom: "Immersion" },
    { seuil: Math.ceil(TOTAL * 0.85), nom: "Articulation continue" }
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

  /* Migration de l'état persisté : l'entité traverse intacte ; les
     rencontres anciennes (titres d'œuvres et fragments du
     whiteboard) laissent la place aux rencontres de poésies, seuls
     les identifiants encore présents dans l'espace survivent. */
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

  /* ---------- Vie particulaire ----------
     Un champ de points lumineux en suspension dans tout l'espace :
     positions déterministes (même champ à chaque visite), dérive
     lente par rotation d'ensemble et respiration verticale propre à
     chaque particule. La luminosité du champ répond à la proximité
     du participant : facteur 1 au cœur de l'espace, 0 au-delà du
     rayon de réaction réglé dans les données (DYNAMIQUE). */
  function positionsParticules(nombre, rayon) {
    var pts = [];
    for (var i = 0; i < nombre; i++) {
      var graine = Math.sin(i * 127.1) * 43758.5453;
      var graine2 = Math.sin(i * 311.7) * 12543.1234;
      var graine3 = Math.sin(i * 74.7) * 9876.5432;
      var u = graine - Math.floor(graine);
      var v = graine2 - Math.floor(graine2);
      var w = graine3 - Math.floor(graine3);
      var a = u * Math.PI * 2;
      var r = rayon * Math.sqrt(v);
      pts.push({
        x: Math.round(r * Math.cos(a) * 100) / 100,
        z: Math.round(-r * Math.sin(a) * 100) / 100,
        y: Math.round((0.8 + w * 7.6) * 100) / 100,
        phase: Math.round(u * 1000) / 1000
      });
    }
    return pts;
  }

  function facteurProximite(distance, rayonReaction) {
    if (rayonReaction <= 0) return 0;
    var f = 1 - distance / rayonReaction;
    return Math.max(0, Math.min(1, f));
  }

  /* Dérive lente d'un repère : angle tourné après tSecondes pour
     une durée de tour complet donnée, dans le sens choisi. */
  function angleDerive(tSecondes, dureeMs, sens) {
    if (!dureeMs) return 0;
    return sens * (tSecondes * 1000 / dureeMs) * 360;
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
    ECRITURES: ECRITURES, IMAGES: D.IMAGES, SERIES: D.SERIES,
    EXPANSIONS: D.EXPANSIONS || [], DYNAMIQUE: D.DYNAMIQUE || {},
    ESPACE: ESPACE, SEPARATIONS: SEPARATIONS, LABYRINTHE: LABYRINTHE,
    positionsLabyrinthe: positionsLabyrinthe, placementsImages: placementsImages,
    positionsParticules: positionsParticules, facteurProximite: facteurProximite,
    angleDerive: angleDerive,
    pulsation: pulsation, NIVEAUX: NIVEAUX,
    niveauPour: niveauPour, genererEntite: genererEntite,
    nouvelEtat: nouvelEtat, migrerEtat: migrerEtat,
    rencontrerEcriture: rencontrerEcriture,
    positionEcriture: positionEcriture, rechercher: rechercher
  };
  racine.UniversLogique = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
