/* Univers Syntropie — logique pure (navigateur et tests Node).
   Génération d'entité transsubjective, quêtes des cinq salles,
   niveaux d'articulation et recherche dans le pack de connaissances
   du concierge épistémique (même principe TF-IDF que son widget). */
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

  /* Les cinq salles de pédagogie esthétique et phénoménologique.
     angle : position sur le cercle de l'univers (degrés).
     images : fichiers de assets/img (archives Syntropie réduites pour le web). */
  var SALLES = [
    {
      id: "godard", nom: "Salle du Montage vivant", axe: "Le regard",
      couleur: "#3a6ea5",
      texte: "Godard apprend le regard comme un montage vivant : chaque image appelle la suivante et la contredit en la prolongeant. Dans cette salle, les dessins et les images générées de Syntropie se succèdent en coupes franches. Avance lentement, laisse une image remplacer l'autre dans ton champ, et écoute la résonance qui naît entre les deux.",
      quete: "Traverse la salle en t'arrêtant devant chaque panneau au moins une fois, puis reviens au centre et valide la quête du regard.",
      images: ["salle-res-01.jpg", "salle-exp-01.jpg", "salle-res-02.jpg", "salle-exp-02.jpg"]
    },
    {
      id: "neorealisme", nom: "Salle de la Durée du réel", axe: "La durée du réel",
      couleur: "#7a8b5a",
      texte: "Le néoréalisme filme la vie comme elle vient : les rues, les gestes, le temps ordinaire deviennent matière d'attention. Cette salle dispose les images d'expériences visuelles de Syntropie comme des fragments de journées. La pédagogie commence par l'attention au plus simple : une texture, une lumière, une présence.",
      quete: "Choisis le panneau le plus ordinaire de la salle, reste devant lui le temps de trois respirations lentes, puis valide la quête de la durée.",
      images: ["salle-exp-03.jpg", "salle-res-03.jpg", "salle-exp-04.jpg", "salle-res-04.jpg"]
    },
    {
      id: "bresson", nom: "Salle du Fragment fertile", axe: "Le silence et le fragment",
      couleur: "#8d8577",
      texte: "Bresson compose par soustraction fertile : un fragment de geste, un son, un silence portent le tout. Les panneaux de cette salle laissent de grands vides entre eux. Marche dans ces vides : l'espace entre les images fait partie de l'œuvre, et ton corps y devient le lien.",
      quete: "Traverse la salle entière sans courir, en passant par chacun des vides entre les panneaux, puis valide la quête du silence.",
      images: ["salle-res-05.jpg", "salle-exp-05.jpg", "salle-res-06.jpg", "salle-exp-06.jpg"]
    },
    {
      id: "kurosawa", nom: "Salle des Courants", axe: "L'espace et le mouvement",
      couleur: "#a5533a",
      texte: "Kurosawa met le vent, la pluie et la foule en mouvement dans le cadre : l'espace respire et les corps y tracent des courants. Cette salle ouvre ses panneaux comme des plans traversés par un même flux. Suis le courant des images, laisse la cartographie de la salle se dessiner dans ton déplacement.",
      quete: "Fais le tour complet de la salle en suivant le sens des panneaux, du premier au dernier, puis valide la quête de l'espace.",
      images: ["salle-exp-07.jpg", "salle-res-07.jpg", "salle-exp-08.jpg", "salle-res-08.jpg"]
    },
    {
      id: "hitchcock", nom: "Salle des Angles morts", axe: "Le suspense du point de vue",
      couleur: "#4a3f66",
      texte: "Hitchcock construit le suspense avec le point de vue : savoir, attendre, regarder par le trou de la serrure du cadre. Cette salle joue sur les angles morts et les apparitions progressives des images. Approche chaque panneau par le côté, découvre ce que le centre de la salle cachait.",
      quete: "Découvre le panneau que le centre de la salle masquait à ton arrivée, puis valide la quête du point de vue.",
      images: ["salle-res-09.jpg", "salle-exp-09.jpg", "salle-res-10.jpg", "salle-exp-10.jpg"]
    }
  ];

  var NIVEAUX = [
    { seuil: 0, nom: "Dialogue" },
    { seuil: 1, nom: "Exploration" },
    { seuil: 3, nom: "Immersion" },
    { seuil: 5, nom: "Articulation continue" }
  ];

  function niveauPour(sallesValidees) {
    var n = NIVEAUX[0];
    NIVEAUX.forEach(function (niv) { if (sallesValidees >= niv.seuil) n = niv; });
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
    return { entite: null, sallesValidees: [], salleCourante: null };
  }

  function validerQuete(etat, salleId) {
    if (etat.sallesValidees.indexOf(salleId) === -1) etat.sallesValidees.push(salleId);
    return niveauPour(etat.sallesValidees.length);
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
    SALLES: SALLES, NIVEAUX: NIVEAUX,
    niveauPour: niveauPour, genererEntite: genererEntite,
    nouvelEtat: nouvelEtat, validerQuete: validerQuete, rechercher: rechercher
  };
  racine.UniversLogique = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
