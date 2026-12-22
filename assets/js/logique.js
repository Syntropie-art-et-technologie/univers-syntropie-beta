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
  /* ---------- Dramaturgie de la poésie ----------
     Chaque fragment reçoit un comportement lu dans sa propre
     structure littéraire (règle du critique, révision 06) :
     — perte : le texte porte le lexique de la perte ; dans
       l'espace, sa première ligne seule circule, la suite se
       révèle à une nouvelle rencontre ;
     — répétitif : une ligne se répète, ou un mot revient au
       moins trois fois ; l'orbite respire en allers et retours ;
     — bref : le fragment court traverse vite le champ ;
     — long : le fragment ample ralentit à l'approche du lecteur ;
     — dense : le fragment resserré immobilise localement son
       environnement quand il entre en lecture ;
     — errant : la circulation ordinaire de la résonance. */
  var RADICAUX_PERTE = /(^|[\s'’.,;:!?…«»—-])(perd|absen|loin|jamais|oubli|vide|manqu|silenc|mort|adieu|dispara|effac|lointain|disparu)/;

  function sansAccents(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function comportementEcriture(brute) {
    var texte = brute.texte || "";
    var plat = sansAccents(texte);
    var lignes = texte.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    if (RADICAUX_PERTE.test(plat)) return "perte";
    var mots = plat.match(/[a-z]{4,}/g) || [];
    var compte = {}, maxMot = 0;
    mots.forEach(function (m) { compte[m] = (compte[m] || 0) + 1; if (compte[m] > maxMot) maxMot = compte[m]; });
    if (new Set(lignes).size < lignes.length || maxMot >= 3) return "repetitif";
    if (texte.length <= 30) return "bref";
    if (texte.length >= 110 || lignes.length >= 4) return "long";
    if (texte.length >= 80 && texte.length / Math.max(1, lignes.length) >= 40) return "dense";
    return "errant";
  }

  /* Vitesse effective d'une écriture, en degrés par seconde.
     contexte : { vitesseVisiteur, distanceVisiteur, lecture,
     gelDense } — la lecture stable (visiteur immobile auprès du
     poème en lecture) ramène la vitesse à zéro ; le gel dense
     immobilise le voisinage du poème dense en lecture. */
  function vitesseEffective(ecriture, contexte) {
    var c = contexte || {};
    if (c.lecture) return 0;
    if (c.gelDense) return 0;
    var v = ecriture.vitesse;
    if (ecriture.comportement === "bref") v *= 1.6;
    if (ecriture.comportement === "long" && typeof c.distanceVisiteur === "number" && c.distanceVisiteur < 8) v *= 0.15;
    return v;
  }

  /* Rayon effectif : les textes répétitifs respirent en allers et
     retours le long de leur orbite, période propre de 47 s. */
  function rayonEffectif(ecriture, tSecondes) {
    if (ecriture.comportement !== "repetitif") return ecriture.rayon;
    return ecriture.rayon + Math.sin(2 * Math.PI * tSecondes / 47 + ecriture.phase * Math.PI * 2) * 3;
  }

  var ECRITURES = D.ECRITURES_BRUTES.map(function (e, i) {
    return {
      id: e.id, poeme: e.poeme, texte: e.texte,
      source: e.poeme ? "Poème « " + e.poeme + " » — blog de Jackson Cardoso Leite" : "Mot-clé — Univers Syntropie, Jackson Cardoso Leite",
      rayon: 10 + ((i * 41) % 45),
      angle: Math.round(i * (360 / D.ECRITURES_BRUTES.length) + (i % 5) * 4.3),
      vitesse: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 5) * 0.22),
      hauteur: 2 + (i % 9) * 0.8,
      phase: (i % 12) / 12,
      comportement: comportementEcriture(e)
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

  /* ---------- Parois généalogiques ----------
     Mesures extraites des 20 dessins de la série Résonances
     présents dans le corpus (img-001.jpg à img-020.jpg), par le
     script outils/analyser-resonances.py : densité d'encre,
     orientation dominante des lignes (tenseur de structure),
     cohérence de cette orientation, intervalle moyen des
     plages blanches entre traits, traversées moyennes par
     ligne de balayage. La paroi n° i du labyrinthe hérite du
     dessin (i mod 20) : le dessin devient architecture. */
  var PAROIS_GENEALOGIE = [
    { fichier: "img-001.jpg", densite: 0.256, orientation: 76.7, coherence: 0.018, intervalle: 6.8, traversees: 30.2 },
    { fichier: "img-002.jpg", densite: 0.215, orientation: 142.6, coherence: 0.166, intervalle: 10.7, traversees: 20.4 },
    { fichier: "img-003.jpg", densite: 0.248, orientation: 90.8, coherence: 0.021, intervalle: 9.4, traversees: 26.2 },
    { fichier: "img-004.jpg", densite: 0.311, orientation: 121.3, coherence: 0.136, intervalle: 9.5, traversees: 24.8 },
    { fichier: "img-005.jpg", densite: 0.229, orientation: 130.6, coherence: 0.082, intervalle: 10.0, traversees: 22.2 },
    { fichier: "img-006.jpg", densite: 0.329, orientation: 127.1, coherence: 0.113, intervalle: 7.3, traversees: 28.4 },
    { fichier: "img-007.jpg", densite: 0.219, orientation: 110.3, coherence: 0.109, intervalle: 9.7, traversees: 27.0 },
    { fichier: "img-008.jpg", densite: 0.286, orientation: 99.5, coherence: 0.107, intervalle: 7.2, traversees: 32.6 },
    { fichier: "img-009.jpg", densite: 0.263, orientation: 110.3, coherence: 0.116, intervalle: 7.1, traversees: 32.0 },
    { fichier: "img-010.jpg", densite: 0.22, orientation: 110.4, coherence: 0.155, intervalle: 10.3, traversees: 25.6 },
    { fichier: "img-011.jpg", densite: 0.179, orientation: 130.0, coherence: 0.05, intervalle: 11.3, traversees: 24.0 },
    { fichier: "img-012.jpg", densite: 0.282, orientation: 71.0, coherence: 0.06, intervalle: 7.8, traversees: 29.2 },
    { fichier: "img-013.jpg", densite: 0.255, orientation: 123.5, coherence: 0.067, intervalle: 8.1, traversees: 28.8 },
    { fichier: "img-014.jpg", densite: 0.318, orientation: 116.9, coherence: 0.16, intervalle: 5.3, traversees: 43.0 },
    { fichier: "img-015.jpg", densite: 0.23, orientation: 138.8, coherence: 0.153, intervalle: 8.3, traversees: 29.4 },
    { fichier: "img-016.jpg", densite: 0.218, orientation: 130.4, coherence: 0.08, intervalle: 10.4, traversees: 25.8 },
    { fichier: "img-017.jpg", densite: 0.247, orientation: 94.4, coherence: 0.061, intervalle: 9.4, traversees: 26.8 },
    { fichier: "img-018.jpg", densite: 0.304, orientation: 124.2, coherence: 0.094, intervalle: 6.3, traversees: 36.4 },
    { fichier: "img-019.jpg", densite: 0.264, orientation: 122.6, coherence: 0.157, intervalle: 7.2, traversees: 33.8 },
    { fichier: "img-020.jpg", densite: 0.271, orientation: 103.0, coherence: 0.102, intervalle: 8.4, traversees: 28.6 }
  ];

  /* Paramètres d'une paroi, dérivés de son dessin source :
     la densité règle le facteur de hauteur, l'orientation
     dominante règle l'inclinaison, l'intervalle blanc règle
     l'interruption (une paroi aux grands intervalles se
     raccourcit : le blanc du dessin devient passage). */
  function parametresParoi(ordre) {
    var g = PAROIS_GENEALOGIE[ordre % PAROIS_GENEALOGIE.length];
    var inclinaison = Math.max(-9, Math.min(9, Math.round((g.orientation - 105) * 0.16 * 10) / 10));
    return {
      dessin: g.fichier, densite: g.densite, orientation: g.orientation,
      coherence: g.coherence, intervalle: g.intervalle, traversees: g.traversees,
      hauteurFacteur: Math.round((0.82 + g.densite * 0.9) * 100) / 100,
      inclinaison: inclinaison,
      largeurFacteur: g.intervalle >= 10 ? 0.62 : 1
    };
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
    /* Anneau de résonance : les images entourent tout l'espace.
       Régime de densité « réapparition » : elles entrent dans
       l'espace au fil des événements du parcours. */
    var anneau = D.IMAGES.filter(function (im) { return im.role === "anneau"; });
    anneau.forEach(function (im, i) {
      var a = i * (360 / anneau.length) * Math.PI / 180;
      pousse(im, 56 * Math.cos(a), -56 * Math.sin(a), 4.6, -i * (360 / anneau.length) + 90, {
        indice: i, regime: "reapparition"
      });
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
           entier autour du centre de l'espace.
           Régimes de densité : une série sur quatre entre en
           « suspension » (elle affleure plus tard dans la
           partition) ; les autres vivent en « constellation »,
           fenêtre glissante de quelques images à la fois. */
        pousse(parFichier[f], cx + lx * Math.cos(rr) - lz * Math.sin(rr),
               cz + lx * Math.sin(rr) + lz * Math.cos(rr), y, rot, {
          groupe: s.id,
          gx: Math.round(cx * 10) / 10, gz: Math.round(cz * 10) / 10,
          lx: Math.round(lx * 10) / 10, lz: Math.round(lz * 10) / 10,
          rotationGroupe: Math.round(-rr * 180 / Math.PI * 10) / 10,
          rotationYLocale: Math.round((rot + rr * 180 / Math.PI) * 10) / 10,
          indice: j,
          regime: (si % 4 === 3) ? "suspension" : "constellation"
        });
      });
    });
    /* Labyrinthe : un panneau par mur du plan. Régime de densité
       « concentration » : l'accumulation locale du parcours.
       Chaque paroi reçoit ses paramètres généalogiques, dérivés
       du dessin Résonances dont elle hérite (voir plus haut). */
    var lab = positionsLabyrinthe();
    var imgLab = D.IMAGES.filter(function (im) { return im.role === "labyrinthe"; });
    lab.murs.forEach(function (m, i) {
      var im = imgLab[i % imgLab.length];
      var b = borne(m.x, m.z);
      sortie.push({
        fichier: im.fichier, source: im.source, role: "labyrinthe", serie: null,
        x: Math.round(b[0] * 10) / 10, z: Math.round(b[1] * 10) / 10, y: 2.5,
        rotationY: Math.round(m.rotationY * 10) / 10,
        echelle: 1.55, phase: (i % 12) / 12,
        indice: i, regime: "concentration", paroi: parametresParoi(i)
      });
    });
    /* Images libres : spirale d'or dans tout l'espace.
       Régime « raréfaction » : des images isolées dans de grandes
       étendues, toujours présentes. */
    var libres = D.IMAGES.filter(function (im) { return im.role === "libre"; });
    libres.forEach(function (im, j) {
      var a = j * 137.5 * Math.PI / 180;
      var r = 13 + (j * 1.55) % 40;
      pousse(im, r * Math.cos(a), -r * Math.sin(a), 1.8 + (j % 7) * 0.95, -j * 137.5 + 90, {
        indice: j, regime: "rarefaction"
      });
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

  /* État de session : tout vit en mémoire, le temps de la
     traversée. L'entité naît du parcours (voir le profil plus
     bas) ; sa persistance entre les visites attendra un
     consentement distinct, chantier séparé. */
  function nouvelEtat() {
    return {
      entite: null, ecrituresRencontrees: [], ecritureProche: null,
      profil: nouveauProfil(),
      contemplations: {},
      attractions: [],
      modifications: {},
      evenements: [],
      traces: [],
      cellulesParcours: {},
      parcours: [],
      rencontresParPoeme: {},
      perte: null,
      deplacement: null,
      partitionFaite: {}
    };
  }

  /* Migration de l'état persisté des versions antérieures : les
     rencontres de poésies encore présentes dans l'espace
     survivent ; l'entité née de l'ancien questionnaire sort de
     l'état — l'entité renaît désormais du parcours, dans la
     session en cours. */
  function migrerEtat(brut) {
    var etat = nouvelEtat();
    if (!brut || typeof brut !== "object") return etat;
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
    if (etat.rencontresParPoeme) {
      etat.rencontresParPoeme[ecritureId] = (etat.rencontresParPoeme[ecritureId] || 0) + 1;
    }
    return niveauPour(etat.ecrituresRencontrees.length);
  }

  /* ---------- Entité née du parcours ----------
     L'entité émerge du déplacement lui-même (révision 02 du
     critique) : un profil local et éphémère accumule les
     immobilités, la vitesse, les retours, les distances aux
     images, le temps auprès des poèmes et le goût des étendues
     ouvertes ou resserrées. À partir de 45 secondes de parcours,
     une forme se compose depuis ces relations ; elle grandit
     jusqu'à sa pleine présence vers 150 secondes. Aucune donnée
     ne quitte la session. */
  function nouveauProfil() {
    return {
      duree: 0, distance: 0, tempsImmobile: 0, retours: 0,
      tempsPresImages: 0, tempsPresPoemes: 0, tempsOuvert: 0, tempsResserre: 0,
      cellules: {}, derniereCellule: null, mesures: 0
    };
  }

  /* mesure : { dt, x, z, vitesse, distImage, distPoeme, densiteLocale } */
  function nourrirProfil(profil, mesure) {
    var dt = Math.max(0, mesure.dt || 0);
    profil.duree += dt;
    profil.mesures++;
    profil.distance += (mesure.vitesse || 0) * dt;
    if ((mesure.vitesse || 0) < 0.25) profil.tempsImmobile += dt;
    if (typeof mesure.distImage === "number" && mesure.distImage <= 5) profil.tempsPresImages += dt;
    if (typeof mesure.distPoeme === "number" && mesure.distPoeme <= 4) profil.tempsPresPoemes += dt;
    if (typeof mesure.densiteLocale === "number") {
      if (mesure.densiteLocale <= 2) profil.tempsOuvert += dt;
      if (mesure.densiteLocale >= 6) profil.tempsResserre += dt;
    }
    var cellule = Math.floor(mesure.x / 6) + "," + Math.floor(mesure.z / 6);
    if (profil.derniereCellule !== cellule) {
      if (profil.cellules[cellule]) profil.retours++;
      profil.cellules[cellule] = (profil.cellules[cellule] || 0) + 1;
      profil.derniereCellule = cellule;
    }
    return profil;
  }

  function resumerProfil(profil) {
    var d = Math.max(1e-9, profil.duree);
    return {
      duree: profil.duree,
      partImmobile: profil.tempsImmobile / d,
      vitesseMoyenne: profil.distance / d,
      retours: profil.retours,
      cellulesDistinctes: Object.keys(profil.cellules).length,
      partPresImages: profil.tempsPresImages / d,
      partPresPoemes: profil.tempsPresPoemes / d,
      partOuvert: profil.tempsOuvert / d,
      partResserre: profil.tempsResserre / d
    };
  }

  function facteurEmergence(profil) {
    if (profil.duree < 30) return 0;
    return Math.max(0, Math.min(1, (profil.duree - 30) / 120));
  }

  function teinteDepuisChaine(chaine) {
    var h = 0;
    for (var i = 0; i < chaine.length; i++) h = (h * 31 + chaine.charCodeAt(i)) >>> 0;
    var teinte = h % 360, s = 0.55, l = 0.68;
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((teinte / 60) % 2 - 1)), m = l - c / 2;
    var r = 0, g = 0, b = 0;
    if (teinte < 60) { r = c; g = x; } else if (teinte < 120) { r = x; g = c; }
    else if (teinte < 180) { g = c; b = x; } else if (teinte < 240) { g = x; b = c; }
    else if (teinte < 300) { r = x; b = c; } else { r = c; b = x; }
    function hex(v) { var s2 = Math.round((v + m) * 255).toString(16); return s2.length < 2 ? "0" + s2 : s2; }
    return "#" + hex(r) + hex(g) + hex(b);
  }

  var FORMES_ELEMENTS = { sphere: "eau", box: "terre", cone: "feu", torus: "air", octahedron: "lumiere" };

  /* contemplations : { fichier: {s, fait} } ; placements : la
     liste des placements (pour retrouver la série contemplée). */
  function entiteDepuisParcours(profil, contemplations, placements) {
    if (!profil || profil.duree < 45) return null;
    var r = resumerProfil(profil);
    var forme;
    if (r.partImmobile >= 0.45) forme = "sphere";
    else if (r.vitesseMoyenne >= 2.2) forme = "cone";
    else if (r.cellulesDistinctes > 0 && r.retours / r.cellulesDistinctes >= 0.8) forme = "torus";
    else if (r.partPresPoemes >= r.partPresImages) forme = "octahedron";
    else forme = "box";
    var element = FORMES_ELEMENTS[forme];
    var matiere = r.partPresPoemes > 0.35 ? "nuage"
      : r.partImmobile > 0.5 ? "pierre"
      : r.vitesseMoyenne > 2 ? "metal" : "verre";
    var rythme = r.partImmobile > 0.5 ? "lent"
      : (r.cellulesDistinctes > 0 && r.retours / r.cellulesDistinctes >= 0.5) ? "pulsant" : "continu";
    var fichierContemple = null, maxS = 0;
    Object.keys(contemplations || {}).forEach(function (f) {
      if (contemplations[f].s > maxS) { maxS = contemplations[f].s; fichierContemple = f; }
    });
    var couleur = "#7fb2d9", serieContemplee = null;
    if (fichierContemple && placements) {
      var p = placements.filter(function (pl) { return pl.fichier === fichierContemple; })[0];
      if (p) { serieContemplee = p.serie || p.role; couleur = teinteDepuisChaine(serieContemplee + ":" + fichierContemple); }
    }
    var el = ELEMENTS[element];
    var signature = [Math.round(r.partImmobile * 20), Math.round(r.vitesseMoyenne * 10),
      r.retours, Math.round(r.partPresPoemes * 20), Math.round(r.partPresImages * 20)].join("-");
    var h = 0;
    for (var i = 0; i < signature.length; i++) h = (h * 31 + signature.charCodeAt(i)) >>> 0;
    var nom = el.syllabes[h % el.syllabes.length] + ["ia", "os", "éa", "un"][Math.floor(h / 7) % 4];
    var ryt = RYTHMES[rythme];
    return {
      nom: nom, element: element, forme: forme, couleur: couleur, halo: couleur,
      matiere: matiere, proprietesMatiere: MATIERES[matiere], rythme: rythme,
      dureeRotation: ryt.dureeRotation, dureePulsation: ryt.dureePulsation,
      intention: "", neeDuParcours: true, serieContemplee: serieContemplee,
      traits: {
        immobilite: Math.round(r.partImmobile * 100),
        retours: r.retours,
        presPoemes: Math.round(r.partPresPoemes * 100),
        presImages: Math.round(r.partPresImages * 100)
      }
    };
  }

  /* ---------- Boucle de rétroaction ----------
     Demeurer devant une image la charge d'attraction : deux
     poèmes proches reçoivent son appel ; quand l'un d'eux la
     rejoint, leur rencontre modifie un troisième élément, placé
     vers l'antipode de l'image dans l'espace. La modification
     vit pendant toute la session et transforme le retour du
     visiteur (révision 03 du critique). */
  var RETROACTION = { rayon: 5, seuilSecondes: 6, dureeAttraction: 90, rayonRencontre: 4.5, poemeParImage: 2 };

  var _placementsCache = null;
  function placementsCache() {
    if (!_placementsCache) _placementsCache = placementsImages();
    return _placementsCache;
  }
  function placementDe(fichier) {
    return placementsCache().filter(function (p) { return p.fichier === fichier; })[0] || null;
  }

  /* resolveur : fonction optionnelle fichier → placement
     effectif (la scène y branche les positions réelles des
     panneaux déplacés : réapparition miroir, déplacement de la
     partition). Sans resolveur, le placement de base fait foi. */
  function contempler(etat, fichier, dt, t, resolveur) {
    var c = etat.contemplations[fichier] || (etat.contemplations[fichier] = { s: 0, fait: false });
    c.s += dt;
    if (c.fait || c.s < RETROACTION.seuilSecondes) return null;
    var cible = resolveur ? resolveur(fichier) : placementDe(fichier);
    if (!cible) return null;
    c.fait = true;
    var candidats = ECRITURES.map(function (e) {
      var pos = positionEcriture(e, t);
      return { e: e, d: Math.hypot(pos.x - cible.x, pos.z - cible.z) };
    }).sort(function (a, b) { return a.d - b.d; }).slice(0, RETROACTION.poemeParImage);
    var creees = [];
    candidats.forEach(function (cand) {
      var att = { poemeId: cand.e.id, fichier: fichier, debut: t, fin: t + RETROACTION.dureeAttraction, consommee: false };
      etat.attractions.push(att);
      creees.push(att);
    });
    tracesPourContemplation(etat, cible, t);
    return creees;
  }

  function attractionActive(etat, poemeId, t) {
    return etat.attractions.filter(function (a) {
      return a.poemeId === poemeId && !a.consommee && t >= a.debut && t <= a.fin;
    })[0] || null;
  }

  /* Position d'un poème attiré : la position de base glisse vers
     l'image qui l'appelle, montée en 20 s, relâche dans les
     10 dernières secondes de l'attraction. */
  function positionAttiree(base, ecriture, t, etat, resolveur) {
    var att = attractionActive(etat, ecriture.id, t);
    if (!att) return { x: base.x, y: base.y, z: base.z, attiree: false };
    var cible = resolveur ? resolveur(att.fichier) : placementDe(att.fichier);
    if (!cible) return { x: base.x, y: base.y, z: base.z, attiree: false };
    var montee = Math.min(1, (t - att.debut) / 20);
    var relache = t > att.fin - 10 ? Math.max(0, (att.fin - t) / 10) : 1;
    var w = 0.85 * montee * relache;
    return {
      x: base.x + (cible.x - base.x) * w,
      y: base.y + ((cible.y + 0.4) - base.y) * w,
      z: base.z + (cible.z - base.z) * w,
      attiree: true
    };
  }

  function rencontreFeedback(etat, ecriture, position, t, resolveur) {
    var att = attractionActive(etat, ecriture.id, t);
    if (!att) return null;
    var source = resolveur ? resolveur(att.fichier) : placementDe(att.fichier);
    if (!source) return null;
    var d = Math.hypot(position.x - source.x, position.z - source.z);
    if (d >= RETROACTION.rayonRencontre) return null;
    att.consommee = true;
    var ax = -source.x, az = -source.z;
    var cible = null, dMin = 1e18;
    placementsCache().forEach(function (p) {
      if (p.fichier === source.fichier) return;
      var dd = Math.hypot(p.x - ax, p.z - az);
      if (dd < dMin) { dMin = dd; cible = p; }
    });
    if (!cible) return null;
    etat.modifications[cible.fichier] = { type: "resonance", facteur: 1.18, depuis: t, source: source.fichier, poeme: ecriture.id };
    var ev = { type: "rencontre-poeme-image", poeme: ecriture.id, image: source.fichier, cible: cible.fichier, t: t };
    etat.evenements.push(ev);
    tracesPourRencontre(etat, (position.x + source.x) / 2, (position.z + source.z) / 2, source.y, t);
    return ev;
  }

  /* ---------- Régimes de densité ----------
     Les deux tiers du corpus vivent en réserve ; l'apparition
     suit cinq régimes dans l'espace continu (révision 04) :
     raréfaction (toujours là, isolée), concentration (le
     labyrinthe, toujours là, accumulé), constellation (fenêtre
     glissante de trois images par série), suspension (affleure
     à la phase de profondeur ou après le premier événement),
     réapparition (l'anneau entre au fil des événements, chaque
     image à la position miroir de son emplacement d'origine). */
  var REGIMES = {
    fenetreConstellation: 3, periodeConstellation: 45,
    apparitionSuspension: 150, anneauInitial: 4, anneauParEvenement: 2
  };

  function fenetreConstellation(nombre, t) {
    if (nombre <= REGIMES.fenetreConstellation) {
      var tous = [];
      for (var i = 0; i < nombre; i++) tous.push(i);
      return tous;
    }
    var debut = Math.floor(t / REGIMES.periodeConstellation) % nombre;
    var idx = [];
    for (var k = 0; k < REGIMES.fenetreConstellation; k++) idx.push((debut + k) % nombre);
    return idx;
  }

  function seuilReapparition(etat) {
    return REGIMES.anneauInitial + REGIMES.anneauParEvenement * etat.evenements.length;
  }

  function positionReapparition(placement) {
    return { x: -placement.x, z: -placement.z };
  }

  function imageVisible(placement, t, etat, taillesSeries) {
    if (etat.perte && placement.fichier === etat.perte.fichier) return false;
    switch (placement.regime) {
      case "concentration": return true;
      case "rarefaction": return true;
      case "constellation": {
        var n = (taillesSeries && taillesSeries[placement.serie]) || 1;
        return fenetreConstellation(n, t).indexOf(placement.indice) !== -1;
      }
      case "suspension":
        return t >= REGIMES.apparitionSuspension || etat.evenements.length > 0;
      case "reapparition":
        return placement.indice < seuilReapparition(etat);
      default: return true;
    }
  }

  function compterVisibles(placements, t, etat) {
    var tailles = {};
    placements.forEach(function (p) { if (p.serie) tailles[p.serie] = (tailles[p.serie] || 0) + 1; });
    return placements.filter(function (p) { return imageVisible(p, t, etat, tailles); }).length;
  }

  /* ---------- Particules-mémoire ----------
     Le champ démarre éteint (révision 07) : les points naissent
     des événements — rencontres poème-image, contemplations,
     trajectoires répétées — et s'effacent lentement, chacun
     selon sa durée propre. La trace atteste ; elle décore
     seulement par ce qu'elle atteste. */
  var TRACES_MAX = 900;

  function ajouterTrace(etat, type, x, y, z, t, duree) {
    etat.traces.push({ type: type, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, z: Math.round(z * 100) / 100, naissance: t, duree: duree });
    while (etat.traces.length > TRACES_MAX) etat.traces.shift();
  }

  function tracesPourRencontre(etat, x, z, y, t) {
    for (var i = 0; i < 12; i++) {
      var a = i * (Math.PI * 2 / 12);
      var r = 0.8 + (i % 3) * 0.5;
      ajouterTrace(etat, "rencontre", x + r * Math.cos(a), y + (i % 4) * 0.3, z + r * Math.sin(a), t, 150 + (i % 5) * 30);
    }
  }

  function tracesPourContemplation(etat, placement, t) {
    for (var i = 0; i < 8; i++) {
      var a = i * (Math.PI * 2 / 8);
      ajouterTrace(etat, "contemplation", placement.x + 1.6 * Math.cos(a), placement.y + (i % 3) * 0.4, placement.z + 1.6 * Math.sin(a), t, 120 + (i % 4) * 30);
    }
  }

  /* Passage répété : une cellule de 4 unités traversée une
     troisième fois (puis chaque troisième fois) dépose sa
     densité de points le long du passage. */
  function noterPassage(etat, x, z, t) {
    var cle = Math.floor(x / 4) + "," + Math.floor(z / 4);
    var n = (etat.cellulesParcours[cle] || 0) + 1;
    etat.cellulesParcours[cle] = n;
    if (n % 3 !== 0) return 0;
    for (var i = 0; i < 5; i++) {
      ajouterTrace(etat, "trajectoire", x + (i - 2) * 0.7, 0.6 + (i % 3) * 0.35, z + ((i * 7) % 3 - 1) * 0.7, t, 180);
    }
    return 5;
  }

  function tracesActives(etat, t) {
    var actives = [];
    etat.traces = etat.traces.filter(function (tr) { return t - tr.naissance < tr.duree; });
    etat.traces.forEach(function (tr) {
      actives.push({ x: tr.x, y: tr.y, z: tr.z, type: tr.type, alpha: Math.round((1 - (t - tr.naissance) / tr.duree) * 1000) / 1000 });
    });
    return actives;
  }

  /* ---------- Partition des dix minutes et irréversible ----------
     La partition du critique (révision 08), souple : le visiteur
     peut déplacer, retarder ou manquer chaque événement. */
  var PARTITION = [
    { cle: "presence", debut: 0, fin: 30 },
    { cle: "rencontre", debut: 30, fin: 90 },
    { cle: "profondeur", debut: 90, fin: 180 },
    { cle: "consequence", debut: 180, fin: 300 },
    { cle: "disparition", debut: 300, fin: 420 },
    { cle: "retour", debut: 420, fin: 600 }
  ];

  function phasePartition(t) {
    for (var i = 0; i < PARTITION.length; i++) {
      if (t >= PARTITION[i].debut && t < PARTITION[i].fin) return PARTITION[i].cle;
    }
    return "ouverte";
  }

  var DEPART = { x: 0, z: 13 };

  /* Présence dominante du commencement : parmi les images libres
     proches du point de départ et placées dans l'hémisphère du
     regard initial (vers le centre), la plus grande. */
  function imageDominante(placements) {
    var candidats = placements.filter(function (p) {
      return p.role === "libre" && p.z <= DEPART.z + 0.5 &&
        Math.hypot(p.x - DEPART.x, p.z - DEPART.z) <= 24;
    });
    if (!candidats.length) return null;
    candidats.sort(function (a, b) {
      if (b.echelle !== a.echelle) return b.echelle - a.echelle;
      return Math.hypot(a.x - DEPART.x, a.z - DEPART.z) - Math.hypot(b.x - DEPART.x, b.z - DEPART.z);
    });
    return candidats[0];
  }

  /* Élément devenu familier : l'image libre la plus proche du
     départ, hors la dominante — celle que la phase de disparition
     déplace. */
  function elementFamilier(placements, dominante) {
    var candidats = placements.filter(function (p) {
      return p.role === "libre" && (!dominante || p.fichier !== dominante.fichier);
    });
    candidats.sort(function (a, b) {
      return Math.hypot(a.x - DEPART.x, a.z - DEPART.z) - Math.hypot(b.x - DEPART.x, b.z - DEPART.z);
    });
    return candidats[0] || null;
  }

  /* Première rencontre poétique : le poème dont l'orbite passe
     au plus près du voisinage du départ reçoit l'angle initial
     qui le fait passer là vers la soixantième seconde. */
  function anglePremiereRencontre() {
    var cible = { x: 3.5, z: 10 };
    var dCible = Math.hypot(cible.x, cible.z);
    var choisi = null, ecartMin = 1e9;
    ECRITURES.forEach(function (e) {
      var ecart = Math.abs(e.rayon - dCible);
      if (ecart < ecartMin) { ecartMin = ecart; choisi = e; }
    });
    var aDeg = Math.atan2(-cible.z, cible.x) * 180 / Math.PI;
    return { poemeId: choisi.id, angle: Math.round((aDeg - choisi.vitesse * 60) * 10) / 10 };
  }

  /* La perte : l'image du commencement devient définitivement
     inaccessible après la bifurcation (franchissement de
     l'anneau des 40 unités, ou entrée dans le labyrinthe). */
  function declencherPerte(etat, fichier, declencheur, t) {
    if (etat.perte || !fichier) return null;
    etat.perte = { fichier: fichier, declencheur: declencheur, t: t };
    return etat.perte;
  }

  /* Retour transformé : la dominante revient transformée quand
     elle vit encore ; après la perte, l'élément déplacé revient
     transformé à sa place. */
  function cibleRetourTransforme(etat, dominante, familier) {
    if (etat.perte) return etat.deplacement ? etat.deplacement.fichier : null;
    return dominante ? dominante.fichier : (familier ? familier.fichier : null);
  }

  /* ---------- Poème en lecture ----------
     Un seul poème pleinement lisible à la fois dans le champ
     central : le plus proche du visiteur dans le rayon de
     lecture. positions : [{ id, x, z }]. */
  function poemeEnLecture(positions, x, z, rayon) {
    var id = null, dMin = rayon || 6.5;
    positions.forEach(function (p) {
      var d = Math.hypot(p.x - x, p.z - z);
      if (d < dMin) { dMin = d; id = p.id; }
    });
    return id;
  }

  /* Texte visible d'un poème de perte dans l'espace : la
     première ligne seule, jusqu'à la deuxième rencontre ; le
     texte intégral vit dans les données, intact. */
  function texteVisibleEspace(ecriture, rencontres) {
    if (ecriture.comportement === "perte" && (rencontres || 0) < 2) {
      return ecriture.texte.split("\n")[0];
    }
    return ecriture.texte;
  }

  /* ---------- Sortie et signature ----------
     La composition de sortie rassemble la matière de la
     traversée : la ligne du parcours, la forme de l'entité, le
     fragment du poème le plus rencontré, les traces résiduelles
     et les modifications que le parcours a produites. */
  function composerSortie(etat, t) {
    var poemeChoisi = null, maxR = -1;
    ECRITURES.forEach(function (e) {
      var n = (etat.rencontresParPoeme || {})[e.id] || 0;
      if (n > maxR) { maxR = n; poemeChoisi = e; }
    });
    if (!poemeChoisi || maxR <= 0) {
      poemeChoisi = ECRITURES.filter(function (e) {
        return etat.ecrituresRencontrees.indexOf(e.id) !== -1;
      })[0] || ECRITURES[0];
    }
    return {
      parcours: etat.parcours.slice(),
      fragment: poemeChoisi ? poemeChoisi.texte : "",
      poeme: poemeChoisi ? poemeChoisi.poeme : "",
      traces: tracesActives(etat, t),
      modifications: Object.keys(etat.modifications).length,
      evenements: etat.evenements.length,
      rencontres: etat.ecrituresRencontrees.length,
      duree: Math.round(t),
      entite: etat.entite ? { nom: etat.entite.nom, forme: etat.entite.forme, couleur: etat.entite.couleur } : null,
      perte: etat.perte ? etat.perte.fichier : null
    };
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
    positionEcriture: positionEcriture, rechercher: rechercher,
    comportementEcriture: comportementEcriture, vitesseEffective: vitesseEffective,
    rayonEffectif: rayonEffectif,
    PAROIS_GENEALOGIE: PAROIS_GENEALOGIE, parametresParoi: parametresParoi,
    nouveauProfil: nouveauProfil, nourrirProfil: nourrirProfil,
    resumerProfil: resumerProfil, facteurEmergence: facteurEmergence,
    entiteDepuisParcours: entiteDepuisParcours, teinteDepuisChaine: teinteDepuisChaine,
    RETROACTION: RETROACTION, contempler: contempler,
    attractionActive: attractionActive, positionAttiree: positionAttiree,
    rencontreFeedback: rencontreFeedback, placementDe: placementDe,
    REGIMES: REGIMES, fenetreConstellation: fenetreConstellation,
    seuilReapparition: seuilReapparition, positionReapparition: positionReapparition,
    imageVisible: imageVisible, compterVisibles: compterVisibles,
    TRACES_MAX: TRACES_MAX, ajouterTrace: ajouterTrace,
    tracesPourRencontre: tracesPourRencontre, tracesPourContemplation: tracesPourContemplation,
    noterPassage: noterPassage, tracesActives: tracesActives,
    PARTITION: PARTITION, phasePartition: phasePartition,
    imageDominante: imageDominante, elementFamilier: elementFamilier,
    anglePremiereRencontre: anglePremiereRencontre, declencherPerte: declencherPerte,
    cibleRetourTransforme: cibleRetourTransforme,
    poemeEnLecture: poemeEnLecture, texteVisibleEspace: texteVisibleEspace,
    composerSortie: composerSortie
  };
  racine.UniversLogique = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
