/* Univers Syntropie — beta. Application navigateur.
   Un grand espace unique et continu : les poésies de Jackson
   Cardoso Leite circulent en résonance vibratile parmi les
   images des archives, composées en séries, en anneau et en
   labyrinthe. Scène A-Frame construite depuis la logique
   partagée (logique.js) et les données (donnees.js), dialogue
   adossé au pack de connaissances du concierge épistémique
   (data/connaissances.json).

   Révision critique du 20 décembre 2026 (regard du critique
   d'art numérique contemporain, fusionné avec les critères du
   champ) : l'œuvre apparaît dès l'ouverture, sans vestibule ;
   l'entité naît du parcours, en mémoire de session uniquement ;
   une boucle de rétroaction relie contemplation, poèmes attirés
   et modifications persistantes de la session ; les deux tiers
   du corpus vivent en réserve sous cinq régimes de densité ;
   les parois du labyrinthe héritent des dessins Résonances ;
   chaque poésie suit la dramaturgie de sa structure ; les
   particules deviennent la mémoire des événements ; une
   partition de dix minutes et une perte irréversible composent
   la durée ; la sortie compose une image signée de la traversée.

   Chargement progressif : l'espace, l'anneau, les séries proches
   et les écritures arrivent dès l'ouverture ; le labyrinthe
   complète la scène juste après. */
(function () {
  "use strict";
  var L = window.UniversLogique;
  var DEBUT = Date.now();

  /* État de session : éphémère et local, le temps de la traversée. */
  var etat = L.nouvelEtat();

  function temps() { return (Date.now() - DEBUT) / 1000; }
  function echap(s) { return String(s).replace(/"/g, "&quot;"); }
  function vers(s) { return String(s).replace(/\n/g, "<br>"); }

  var PLACEMENTS = L.placementsImages();
  var DYN = L.DYNAMIQUE || {};
  var TAILLES_SERIES = {};
  PLACEMENTS.forEach(function (p) { if (p.serie) TAILLES_SERIES[p.serie] = (TAILLES_SERIES[p.serie] || 0) + 1; });
  var DOMINANTE = L.imageDominante(PLACEMENTS);
  var FAMILIER = L.elementFamilier(PLACEMENTS, DOMINANTE);
  var PREMIERE = L.anglePremiereRencontre();
  var LAB = L.positionsLabyrinthe();

  /* Éléments d'images par fichier (un fichier du labyrinthe peut
     porter plusieurs parois : la résonance les touche ensemble). */
  var elementsParFichier = {};
  function enregistrerElement(fichier, id) {
    (elementsParFichier[fichier] = elementsParFichier[fichier] || []).push(id);
  }
  PLACEMENTS.forEach(function (p, idx) { enregistrerElement(p.fichier, "img-" + idx); });

  function balancement(rotationY) {
    if (!DYN.balancementPanneaux) return "";
    var amp = DYN.amplitudeBalancementDeg || 1.2;
    return ' animation__bal="property: rotation; dir: alternate; dur: ' + (DYN.dureeBalancement || 7000) +
      '; loop: true; easing: easeInOutSine; from: 0 ' + rotationY + " " + (-amp) + '; to: 0 ' + rotationY + " " + amp + '"';
  }

  function visibleInitial(p) {
    if (!DYN.regimesDensite) return true;
    return L.imageVisible(p, 0, etat, TAILLES_SERIES);
  }

  function panneauImage(p, idx, vibrant) {
    var h = 2.1 * p.echelle, w = h * 1.35;
    var rotation = "0 " + p.rotationY + " 0";
    var px = p.x, pz = p.z;
    if (p.regime === "reapparition") {
      /* L'anneau réapparaît à la position miroir de son
         emplacement d'origine. */
      var mir0 = L.positionReapparition(p);
      px = mir0.x; pz = mir0.z;
    }
    if (vibrant && p.paroi) {
      /* Paroi généalogique : hauteur, inclinaison et interruption
         viennent de son dessin Résonances. */
      h = h * p.paroi.hauteurFacteur;
      w = w * p.paroi.largeurFacteur;
      rotation = "0 " + p.rotationY + " " + p.paroi.inclinaison;
    }
    var anim = "";
    if (vibrant) {
      if (DYN.respirationLabyrinthe) {
        var delai = Math.round((p.phase || 0) * 2600);
        anim = ' animation="property: scale; dir: alternate; dur: 2600; delay: ' + delai + '; loop: true; easing: easeInOutSine; to: 1.03 1.03 1.03"' +
          ' animation__lum="property: material.opacity; dir: alternate; dur: 2600; delay: ' + delai + '; loop: true; easing: easeInOutSine; to: 0.82"';
      }
    } else if (p.regime === "reapparition" || (FAMILIER && p.fichier === FAMILIER.fichier && p.role === "libre")) {
      /* Ces panneaux changent de place pendant la traversée
         (réapparition, déplacement) : le balancement seul les
         anime, la position reste au moteur. */
      anim = balancement(p.rotationY);
    } else {
      anim = ' animation="property: position; dir: alternate; dur: ' + (5600 + (p.x * 7 % 5) * 600) + '; loop: true; easing: easeInOutSine; to: ' +
        p.x + " " + (p.y + 0.35).toFixed(2) + " " + p.z + '"' + balancement(p.rotationY);
    }
    var echelle = "";
    if (DOMINANTE && p.fichier === DOMINANTE.fichier && p.role === "libre") echelle = ' scale="1.3 1.3 1.3"';
    return '<a-plane id="img-' + idx + '" src="assets/img/' + p.fichier + '" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '"' +
      ' position="' + px + " " + p.y + " " + pz + '" rotation="' + rotation + '"' +
      ' material="side: double; opacity: 0.95"' + echelle + anim +
      (visibleInitial(p) ? "" : ' visible="false"') + "></a-plane>";
  }

  /* Panneau d'une série composée : coordonnées locales du groupe,
     la dérive du groupe entier porte le mouvement d'ensemble. */
  function panneauSerie(p, idx) {
    var h = 2.1 * p.echelle, w = h * 1.35;
    return '<a-plane id="img-' + idx + '" src="assets/img/' + p.fichier + '" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '"' +
      ' position="' + p.lx + " " + p.y + " " + p.lz + '" rotation="0 ' + p.rotationYLocale + ' 0"' +
      ' material="side: double; opacity: 0.95"' + balancement(p.rotationYLocale) +
      (visibleInitial(p) ? "" : ' visible="false"') + "></a-plane>";
  }

  /* ---------- Gameplay : circulation de jeu, sans cliquer ----------
     Consigne de Jackson du 22 décembre 2026 : la circulation devient
     celle d'un jeu — le regard suit la souris librement, sans clic
     maintenu ni glisser ; les touches portent un déplacement
     continu, avec course et hauteur. Deux composants A-Frame :
     regard-libre (sur la caméra) et deplacement-jeu (sur le rig). */
  if (window.AFRAME) {
    AFRAME.registerComponent("regard-libre", {
      init: function () {
        var self = this;
        this.yawCible = 0; this.pitchCible = 0;
        this.yaw = 0; this.pitch = 0;
        this.dernierX = null; this.dernierY = null;
        this.tactile = null;
        var SENS = 0.0023, LIM = 1.45;
        function surInterface(e) {
          var t = e.target;
          return !!(t && t.closest && t.closest("aside, header, button, a, input, textarea, select"));
        }
        this._souris = function (e) {
          if (surInterface(e)) { self.dernierX = null; self.dernierY = null; return; }
          var dx = (typeof e.movementX === "number") ? e.movementX : (self.dernierX === null ? 0 : e.clientX - self.dernierX);
          var dy = (typeof e.movementY === "number") ? e.movementY : (self.dernierY === null ? 0 : e.clientY - self.dernierY);
          self.dernierX = e.clientX; self.dernierY = e.clientY;
          self.yawCible -= dx * SENS;
          self.pitchCible -= dy * SENS;
          self.pitchCible = Math.max(-LIM, Math.min(LIM, self.pitchCible));
        };
        window.addEventListener("mousemove", this._souris);
        this._tactileDebut = function (e) {
          if (e.touches.length === 1) self.tactile = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        };
        this._tactileBouger = function (e) {
          if (!self.tactile || e.touches.length !== 1) return;
          var t = e.touches[0];
          self.yawCible -= (t.clientX - self.tactile.x) * 0.0042;
          self.pitchCible -= (t.clientY - self.tactile.y) * 0.0042;
          self.pitchCible = Math.max(-LIM, Math.min(LIM, self.pitchCible));
          self.tactile = { x: t.clientX, y: t.clientY };
        };
        window.addEventListener("touchstart", this._tactileDebut, { passive: true });
        window.addEventListener("touchmove", this._tactileBouger, { passive: true });
        /* Un clic sur la scène capture la souris (mode jeu intégral) ;
           Échap la libère. Le regard libre fonctionne sans ce clic. */
        this._clic = function (e) {
          var scene = document.querySelector("a-scene");
          if (scene && scene.canvas && e.target === scene.canvas && scene.canvas.requestPointerLock) scene.canvas.requestPointerLock();
        };
        window.addEventListener("click", this._clic);
      },
      tick: function (t, dt) {
        var k = 1 - Math.exp(-(dt || 16) * 0.012);
        this.yaw += (this.yawCible - this.yaw) * k;
        this.pitch += (this.pitchCible - this.pitch) * k;
        var o = this.el.object3D;
        o.rotation.order = "YXZ";
        o.rotation.y = this.yaw;
        o.rotation.x = this.pitch;
        o.rotation.z = 0;
      },
      remove: function () {
        window.removeEventListener("mousemove", this._souris);
        window.removeEventListener("touchstart", this._tactileDebut);
        window.removeEventListener("touchmove", this._tactileBouger);
        window.removeEventListener("click", this._clic);
      }
    });

    AFRAME.registerComponent("deplacement-jeu", {
      init: function () {
        var self = this;
        this.touchesPressees = {};
        this.vit = { x: 0, y: 0, z: 0 };
        function saisieEnCours() {
          var a = document.activeElement;
          return !!a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA");
        }
        this._bas = function (e) {
          if (saisieEnCours() || e.metaKey || e.ctrlKey) return;
          self.touchesPressees[e.code] = true;
          if (e.code === "Space") e.preventDefault();
        };
        this._haut = function (e) { self.touchesPressees[e.code] = false; };
        window.addEventListener("keydown", this._bas);
        window.addEventListener("keyup", this._haut);
      },
      tick: function (t, dtMs) {
        var dt = Math.min(0.05, (dtMs || 16) / 1000);
        var p = this.touchesPressees;
        var cam = document.querySelector("#camera");
        var yaw = cam ? cam.object3D.rotation.y : 0;
        var pitch = cam ? cam.object3D.rotation.x : 0;
        var avant = ((p.KeyW || p.ArrowUp) ? 1 : 0) - ((p.KeyS || p.ArrowDown) ? 1 : 0);
        var cote = ((p.KeyD || p.ArrowRight) ? 1 : 0) - ((p.KeyA || p.ArrowLeft) ? 1 : 0);
        var haut = (p.Space ? 1 : 0) - (p.KeyC ? 1 : 0);
        var course = (p.ShiftLeft || p.ShiftRight) ? 13 : 6;
        /* Le déplacement se remodèle à chaque instant sur la direction
           pointée par la caméra (correction de Jackson, 31 décembre 2026) :
           l'avant est le vecteur de visée complet, cap et inclinaison —
           regarder vers le haut et avancer fait monter vers le point
           regardé, regarder vers le bas fait descendre vers lui. Le côté
           est l'axe latéral de la caméra. Les axes fixes du monde ne
           portent plus que Espace / C, montée et descente franches. */
        var sy = Math.sin(yaw), cy = Math.cos(yaw);
        var sp = Math.sin(pitch), cp = Math.cos(pitch);
        var fx = -sy * cp, fy = sp, fz = -cy * cp;
        var dx = (fx * avant + cy * cote), dy = (fy * avant), dz = (fz * avant - sy * cote);
        var norm = Math.hypot(dx, dy, dz);
        if (norm > 1) { dx /= norm; dy /= norm; dz /= norm; }
        var k = 1 - Math.exp(-dt * 6);
        this.vit.x += (dx * course - this.vit.x) * k;
        this.vit.z += (dz * course - this.vit.z) * k;
        this.vit.y += (dy * course + haut * 4.5 - this.vit.y) * k;
        var o = this.el.object3D;
        o.position.x += this.vit.x * dt;
        o.position.z += this.vit.z * dt;
        o.position.y += this.vit.y * dt;
        var rMax = L.ESPACE.rayon - 2;
        var r = Math.hypot(o.position.x, o.position.z);
        if (r > rMax) { o.position.x *= rMax / r; o.position.z *= rMax / r; }
        o.position.y = Math.max(0.4, Math.min(14, o.position.y));
      },
      remove: function () {
        window.removeEventListener("keydown", this._bas);
        window.removeEventListener("keyup", this._haut);
      }
    });
  }

  /* ---------- Construction de la scène : un grand espace unique ---------- */
  function construireScene() {
    var conteneur = document.getElementById("scene-conteneur");
    var html = "";
    html += '<a-scene fog="type: linear; color: #0b1026; near: 25; far: 150" background="color: #0b1026">';
    html += '<a-sky color="#101736"></a-sky>';
    html += '<a-entity light="type: ambient; intensity: 0.85"></a-entity>';
    html += '<a-entity light="type: directional; intensity: 0.9" position="10 18 6"></a-entity>';
    html += '<a-circle radius="' + L.ESPACE.rayon + '" rotation="-90 0 0" color="#141a33" position="0 0 0"></a-circle>';

    function deriveAutour(contenu, duree, sens) {
      if (!DYN.deriveAnneaux) return contenu;
      return '<a-entity animation="property: rotation; from: 0 0 0; to: 0 ' + (sens * 360) + ' 0; dur: ' +
        duree + '; loop: true; easing: linear">' + contenu + "</a-entity>";
    }
    L.SEPARATIONS.anneaux.forEach(function (r, ri) {
      var anneau = '<a-ring radius-inner="' + (r - 0.12) + '" radius-outer="' + r + '" rotation="-90 0 0" color="#2a3a63" position="0 0.02 0"></a-ring>';
      html += deriveAutour(anneau, Math.round((DYN.dureeDeriveAnneaux || 720000) * (1 + ri * 0.21)), ri % 2 === 0 ? 1 : -1);
    });
    L.SEPARATIONS.arcs.forEach(function (arc, ai) {
      var cyl = '<a-cylinder radius="' + arc.rayon + '" height="' + arc.hauteur + '" open-ended="true"' +
        ' theta-start="' + arc.debut + '" theta-length="' + arc.longueur + '"' +
        ' position="0 ' + (arc.hauteur / 2) + ' 0" material="color: #22304f; side: double; opacity: 0.55; transparent: true"></a-cylinder>';
      html += deriveAutour(cyl, Math.round((DYN.dureeDeriveAnneaux || 720000) * (1 + ai * 0.13)), ai % 2 === 0 ? -1 : 1);
    });
    L.SEPARATIONS.seuils.forEach(function (s) {
      var a = s.angle * Math.PI / 180;
      var x = s.rayon * Math.cos(a), z = -s.rayon * Math.sin(a);
      html += '<a-box width="0.5" height="3.4" depth="0.5" position="' + x.toFixed(1) + ' 1.7 ' + z.toFixed(1) + '" color="#3a6ea5"></a-box>';
    });

    /* Hub central : le socle où l'entité naîtra du parcours */
    html += '<a-cylinder radius="2.2" height="0.35" position="0 0.17 0" color="#1d2547"></a-cylinder>';
    html += '<a-entity id="avatar3d" position="0 1.9 0"></a-entity>';
    html += '<a-text value="UNIVERS SYNTROPIE" align="center" color="#cfe3f5" width="16" position="0 6.2 0" look-at="[camera]"></a-text>';

    /* Champ de traces-mémoire (rempli par le moteur, éteint au départ) */
    html += '<a-entity id="champ-particules"></a-entity>';

    /* Les séries composées vivent en groupes dérivants. */
    L.SERIES.forEach(function (s, si) {
      var panneaux = [];
      PLACEMENTS.forEach(function (p, idx) { if (p.groupe === s.id) panneaux.push({ p: p, idx: idx }); });
      if (!panneaux.length) return;
      var g0 = panneaux[0].p;
      var animG = "";
      if (DYN.deriveSeries) {
        var sens = si % 2 === 0 ? 1 : -1;
        animG = ' animation="property: rotation; from: 0 ' + g0.rotationGroupe + ' 0; to: 0 ' +
          (g0.rotationGroupe + sens * 360) + ' 0; dur: ' + (DYN.dureeDeriveSeries || 900000) + '; loop: true; easing: linear"';
      }
      html += '<a-entity position="' + g0.gx + " 0 " + g0.gz + '" rotation="0 ' + g0.rotationGroupe + ' 0"' + animG + ">";
      panneaux.forEach(function (entree) { html += panneauSerie(entree.p, entree.idx); });
      html += '<a-text id="etiquette-' + s.id + '" value="' + echap(s.theme) + '" align="center" color="#8fa8c8" width="7" position="' +
        g0.lx + " 0.55 " + g0.lz + '" rotation="0 ' + g0.rotationYLocale + ' 0"></a-text>';
      html += "</a-entity>";
    });

    html += '<a-entity id="couche-images"></a-entity>';
    html += '<a-entity id="couche-labyrinthe"></a-entity>';

    /* Les écritures : le moteur les déplace désormais tick par
       tick (dramaturgie, attraction, lecture stable) ; la
       pulsation de la résonance vibratile reste portée par le
       panneau. Les poèmes de perte circulent par leur première
       ligne, la suite attend une nouvelle rencontre. */
    L.ECRITURES.forEach(function (e) {
      var texteEspace = L.texteVisibleEspace(e, 0);
      html += '<a-entity id="ecr-' + e.id + '">';
      html += '<a-entity id="ecr-corps-' + e.id + '">';
      /* Consigne de Jackson du 22 décembre 2026 : les mots fluctuent
         seuls dans l'espace — aucun écran derrière le mot, aucun point
         bleu ; la pulsation porte le texte lui-même. */
      html += '<a-text class="ecr-texte" value="' + echap(texteEspace) + '" align="center" color="#e8eef7" width="6.4" position="0 0 0.02"' +
        ' animation="property: scale; dir: alternate; dur: 2600; delay: ' + Math.round(e.phase * 2600) + '; loop: true; easing: easeInOutSine; to: 1.04 1.04 1.04"></a-text>';
      html += '</a-entity></a-entity>';
    });

    /* La caméra est une entité portant le seul composant camera : la
       primitive caméra d'A-Frame attache par défaut ses propres
       contrôles de regard et de déplacement, qui entraient en conflit
       avec regard-libre et deplacement-jeu (vecteurs fixes, mesurés le
       31 décembre 2026). Hauteur d'œil 1,6 m portée par la position. */
    html += '<a-entity id="rig" position="0 0 13" deplacement-jeu><a-entity id="camera" camera position="0 1.6 0" regard-libre><a-cursor color="#cfe3f5"></a-cursor></a-entity></a-entity>';
    html += "</a-scene>";
    conteneur.innerHTML = html;

    var couche = document.getElementById("couche-images");
    var morceaux = [];
    PLACEMENTS.forEach(function (p, idx) {
      if (p.role !== "labyrinthe" && p.role !== "serie") morceaux.push(panneauImage(p, idx, false));
    });
    couche.innerHTML = morceaux.join("");

    setTimeout(function () {
      var lab = document.getElementById("couche-labyrinthe");
      if (!lab) return;
      var murs = [];
      PLACEMENTS.forEach(function (p, idx) {
        if (p.role === "labyrinthe") murs.push(panneauImage(p, idx, true));
      });
      lab.innerHTML = murs.join("");
      rafraichirRegimes(true);
    }, 900);
  }

  /* ---------- Moteur de la traversée ----------
     Chaque battement : le profil du parcours se nourrit, les
     poèmes avancent selon leur dramaturgie et les attractions,
     la contemplation charge les images, les rencontres de
     rétroaction modifient l'espace, la partition avance, la
     perte guette sa bifurcation. */
  var moteur = {
    poemes: {}, dernierePos: null, vitesse: 0, cellule: null,
    dernierEchantillon: 0, dernierParcours: 0, focus: null,
    signatureEntite: "", seauEmergence: -1, horlogeRegimes: 0,
    horlogeTraces: 0, horlogeEntite: 0, horlogeProximite: 0, horlogeFocus: 0, actif: false
  };

  L.ECRITURES.forEach(function (e) {
    var angle = (PREMIERE && PREMIERE.poemeId === e.id && DYN.partition) ? PREMIERE.angle : e.angle;
    moteur.poemes[e.id] = { angle: angle, x: 0, y: e.hauteur, z: 0, racine: null, corps: null, plan: null, texte: null };
  });

  function initialiserMoteur() {
    L.ECRITURES.forEach(function (e) {
      var m = moteur.poemes[e.id];
      m.racine = document.getElementById("ecr-" + e.id);
      m.corps = document.getElementById("ecr-corps-" + e.id);
      if (m.corps) {
        m.plan = m.corps.querySelector("a-plane");
        m.texte = m.corps.querySelector(".ecr-texte");
      }
      var pos = L.positionEcriture(Object.assign({}, e, { angle: m.angle }), 0);
      m.x = pos.x; m.z = pos.z;
    });
    moteur.actif = true;
    requestAnimationFrame(battre);
  }

  function positionRig() {
    var rig = document.getElementById("rig");
    if (!rig) return null;
    var p = rig.getAttribute("position");
    return { x: p.x, z: p.z };
  }

  /* Position effective d'un placement dans la traversée en
     cours : l'anneau vit à sa position miroir, l'élément familier
     à sa position déplacée après la phase de disparition. */
  function positionEffective(p) {
    if (etat.deplacement && p.fichier === etat.deplacement.fichier && p.role === "libre") {
      return { x: etat.deplacement.x, z: etat.deplacement.z };
    }
    if (p.regime === "reapparition") {
      var mir = L.positionReapparition(p);
      return { x: mir.x, z: mir.z };
    }
    return { x: p.x, z: p.z };
  }

  function placementEffectif(fichier) {
    var p = PLACEMENTS.filter(function (pl) { return pl.fichier === fichier; })[0];
    if (!p) return null;
    var eff = positionEffective(p);
    return { fichier: p.fichier, x: eff.x, z: eff.z, y: p.y };
  }

  function battre() {
    if (!moteur.actif) return;
    var maintenant = performance.now() / 1000;
    if (!moteur.dernierBattement) moteur.dernierBattement = maintenant;
    var dt = Math.min(0.25, maintenant - moteur.dernierBattement);
    moteur.dernierBattement = maintenant;
    var t = temps();
    var pos = positionRig();
    if (pos && dt > 0) {
      /* Vitesse du visiteur */
      if (moteur.dernierePos) {
        var vInst = Math.hypot(pos.x - moteur.dernierePos.x, pos.z - moteur.dernierePos.z) / dt;
        moteur.vitesse = moteur.vitesse * 0.7 + Math.min(12, vInst) * 0.3;
      }
      moteur.dernierePos = { x: pos.x, z: pos.z };

      /* Distances et densité locale (positions de base des
         placements ; la dérive lente des groupes déplace les
         panneaux de séries de quelques unités au plus). */
      var distImage = 1e9, distPoeme = 1e9, densite = 0;
      PLACEMENTS.forEach(function (p) {
        var eff = positionEffective(p);
        var d = Math.hypot(pos.x - eff.x, pos.z - eff.z);
        if (d < distImage) distImage = d;
        if (d < 9) densite++;
      });
      L.ECRITURES.forEach(function (e) {
        var m = moteur.poemes[e.id];
        var d = Math.hypot(pos.x - m.x, pos.z - m.z);
        if (d < distPoeme) distPoeme = d;
      });

      /* Profil du parcours — la matière de l'entité */
      if (DYN.entiteParcours) {
        L.nourrirProfil(etat.profil, {
          dt: dt, x: pos.x, z: pos.z, vitesse: moteur.vitesse,
          distImage: distImage, distPoeme: distPoeme, densiteLocale: densite
        });
      }

      /* Trajectoire répétée : une trace naît au troisième passage */
      if (DYN.particulesMemoire) {
        var cellule = Math.floor(pos.x / 4) + "," + Math.floor(pos.z / 4);
        if (cellule !== moteur.cellule) {
          moteur.cellule = cellule;
          L.noterPassage(etat, pos.x, pos.z, t);
        }
        if (t - moteur.dernierParcours > 1.5) {
          moteur.dernierParcours = t;
          etat.parcours.push({ x: Math.round(pos.x * 10) / 10, z: Math.round(pos.z * 10) / 10, t: Math.round(t) });
          if (etat.parcours.length > 1200) etat.parcours.shift();
        }
      }

      /* Contemplation : demeurer devant une image la charge */
      if (DYN.retroaction) {
        var proche = null, dProche = L.RETROACTION.rayon;
        PLACEMENTS.forEach(function (p) {
          var eff = positionEffective(p);
          var d = Math.hypot(pos.x - eff.x, pos.z - eff.z);
          if (d < dProche) { dProche = d; proche = p; }
        });
        if (proche) {
          var creees = L.contempler(etat, proche.fichier, dt, t, placementEffectif);
          if (creees && creees.length) signalerAttraction(proche);
        }
      }

      /* Poèmes : dramaturgie, attraction, rencontre */
      var lectureId = null;
      var positionsPoemes = L.ECRITURES.map(function (e) {
        var m = moteur.poemes[e.id];
        return { id: e.id, x: m.x, z: m.z };
      });
      lectureId = L.poemeEnLecture(positionsPoemes, pos.x, pos.z, 6.5);
      var denseEnLecture = null;
      if (lectureId) {
        var eDense = L.ECRITURES.filter(function (e) { return e.id === lectureId; })[0];
        if (eDense && eDense.comportement === "dense" && moteur.vitesse < 0.2) denseEnLecture = moteur.poemes[lectureId];
      }
      L.ECRITURES.forEach(function (e) {
        var m = moteur.poemes[e.id];
        var dVisiteur = Math.hypot(pos.x - m.x, pos.z - m.z);
        var gel = denseEnLecture && denseEnLecture !== m &&
          Math.hypot(denseEnLecture.x - m.x, denseEnLecture.z - m.z) < 12;
        var vEff = L.vitesseEffective(e, {
          vitesseVisiteur: moteur.vitesse, distanceVisiteur: dVisiteur,
          lecture: lectureId === e.id && moteur.vitesse < 0.2, gelDense: gel
        });
        m.angle += vEff * dt;
        var r = L.rayonEffectif(e, t);
        var a = m.angle * Math.PI / 180;
        var base = { x: r * Math.cos(a), z: -r * Math.sin(a), y: e.hauteur };
        var finale = DYN.retroaction ? L.positionAttiree(base, e, t, etat, placementEffectif) : base;
        m.x = finale.x; m.z = finale.z; m.y = finale.y;
        if (m.racine) {
          m.racine.setAttribute("position", m.x.toFixed(2) + " " + m.y.toFixed(2) + " " + m.z.toFixed(2));
          var cap = Math.atan2(-m.x, -m.z) * 180 / Math.PI;
          if (m.corps) m.corps.setAttribute("rotation", "0 " + cap.toFixed(1) + " 0");
        }
        if (DYN.retroaction && L.attractionActive(etat, e.id, t)) {
          var ev = L.rencontreFeedback(etat, e, m, t, placementEffectif);
          if (ev) appliquerModification(ev.cible);
        }
      });
      if (t - moteur.horlogeFocus > 0.25) { moteur.horlogeFocus = t; appliquerFocus(lectureId, pos); }

      /* Partition : disparition, retour transformé, perte */
      if (DYN.partition) {
        if (t >= 330 && !etat.partitionFaite.disparition && FAMILIER) {
          etat.partitionFaite.disparition = true;
          etat.deplacement = { fichier: FAMILIER.fichier, x: -FAMILIER.x, z: -FAMILIER.z, t: t };
          deplacerElement(FAMILIER);
        }
        if (t >= 480 && !etat.partitionFaite.retour) {
          etat.partitionFaite.retour = true;
          var cibleRetour = L.cibleRetourTransforme(etat, DOMINANTE, FAMILIER);
          if (cibleRetour) transformerElement(cibleRetour);
        }
        if (!etat.perte && DOMINANTE) {
          var dCentre = Math.hypot(pos.x, pos.z);
          var dLab = LAB.entree ? Math.hypot(pos.x - LAB.entree.x, pos.z - LAB.entree.z) : 1e9;
          if (dCentre > 40 || dLab < 6) {
            var declencheur = dCentre > 40 ? "anneau des 40 unités" : "entrée du labyrinthe";
            if (L.declencherPerte(etat, DOMINANTE.fichier, declencheur, t)) masquerFichier(DOMINANTE.fichier);
          }
        }
      }

      /* Horloges lentes */
      if (t - moteur.horlogeRegimes > 2) { moteur.horlogeRegimes = t; rafraichirRegimes(false); }
      if (t - moteur.horlogeTraces > 0.15) { moteur.horlogeTraces = t; majTraces(); }
      if (t - moteur.horlogeEntite > 0.5) { moteur.horlogeEntite = t; majEntite(); }
      if (t - moteur.horlogeProximite > 0.3) { moteur.horlogeProximite = t; surveillerProximite(pos); }
    }
    requestAnimationFrame(battre);
  }

  function signalerAttraction(placement) {
    (elementsParFichier[placement.fichier] || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("material", "color", "#ffe9b0");
    });
    setTimeout(function () {
      (elementsParFichier[placement.fichier] || []).forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !etat.modifications[placement.fichier]) el.setAttribute("material", "color", "#ffffff");
      });
    }, 4000);
  }

  function appliquerModification(fichier) {
    (elementsParFichier[fichier] || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.setAttribute("material", "color", "#f5cf8a");
      var p = PLACEMENTS[parseInt(id.slice(4), 10)];
      if (p && p.role !== "labyrinthe") el.setAttribute("scale", "1.18 1.18 1.18");
    });
  }

  function deplacerElement(placement) {
    (elementsParFichier[placement.fichier] || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("position", (-placement.x) + " " + placement.y + " " + (-placement.z));
    });
  }

  function transformerElement(fichier) {
    (elementsParFichier[fichier] || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.setAttribute("material", "color", "#f5cf8a");
      var p = PLACEMENTS[parseInt(id.slice(4), 10)];
      if (p && p.role !== "labyrinthe" && p.role !== "serie") el.setAttribute("scale", "1.55 1.55 1.55");
    });
  }

  function masquerFichier(fichier) {
    (elementsParFichier[fichier] || []).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("visible", "false");
    });
  }

  /* Régimes de densité : la visibilité suit le temps, les
     événements et la perte. Les images de l'anneau réapparaissent
     à leur position miroir. */
  var visibilites = {};
  function rafraichirRegimes(force) {
    if (!DYN.regimesDensite) return;
    var t = temps();
    var seriesVisibles = {};
    PLACEMENTS.forEach(function (p, idx) {
      var v = L.imageVisible(p, t, etat, TAILLES_SERIES);
      if (p.serie && v) seriesVisibles[p.serie] = true;
      if (!force && visibilites[idx] === v) return;
      visibilites[idx] = v;
      var el = document.getElementById("img-" + idx);
      if (!el) return;
      el.setAttribute("visible", v ? "true" : "false");
      if (v && p.regime === "reapparition") {
        var mir = L.positionReapparition(p);
        el.setAttribute("position", mir.x + " " + p.y + " " + mir.z);
      }
    });
    /* L'étiquette d'une série suit la présence de ses panneaux */
    L.SERIES.forEach(function (s) {
      var et = document.getElementById("etiquette-" + s.id);
      if (et) et.setAttribute("visible", seriesVisibles[s.id] ? "true" : "false");
    });
  }

  /* Focus de lecture : un seul poème pleinement lisible dans le
     champ central ; les voisins proches s'effacent doucement. */
  function appliquerFocus(lectureId, pos) {
    if (moteur.focus === lectureId && !lectureId) return;
    var changement = moteur.focus !== lectureId;
    moteur.focus = lectureId;
    L.ECRITURES.forEach(function (e) {
      var m = moteur.poemes[e.id];
      if (!m.texte) return;
      var d = Math.hypot(pos.x - m.x, pos.z - m.z);
      if (lectureId && d < 16) {
        var plein = e.id === lectureId;
        m.texte.setAttribute("opacity", plein ? "1" : "0.3");
      } else if (changement || lectureId) {
        m.texte.setAttribute("opacity", "1");
      }
    });
  }

  /* ---------- Entité née du parcours ---------- */
  function majEntite() {
    if (!DYN.entiteParcours) return;
    var entite = L.entiteDepuisParcours(etat.profil, etat.contemplations, PLACEMENTS);
    var emergence = L.facteurEmergence(etat.profil);
    etat.entite = entite;
    if (!entite) { majHud(); return; }
    var signature = [entite.forme, entite.couleur, entite.matiere, entite.nom].join("|");
    var seau = Math.round(emergence * 10);
    if (signature !== moteur.signatureEntite || seau !== moteur.seauEmergence) {
      moteur.signatureEntite = signature;
      moteur.seauEmergence = seau;
      rendreAvatar(entite, emergence);
    }
    majHud();
  }

  function rendreAvatar(e, emergence) {
    var zone = document.getElementById("avatar3d");
    if (!zone) return;
    var geo = { sphere: "a-sphere", box: "a-box", cone: "a-cone", torus: "a-torus", octahedron: "a-octahedron" }[e.forme] || "a-sphere";
    var dims = { sphere: 'radius="0.85"', box: 'width="1.3" height="1.3" depth="1.3"', cone: 'radius-bottom="0.9" radius-top="0.15" height="1.8"', torus: 'radius="0.8" radius-tubular="0.28"', octahedron: 'radius="1"' }[e.forme];
    var pm = e.proprietesMatiere;
    var opacite = Math.round(pm.opacity * (0.2 + 0.8 * emergence) * 100) / 100;
    var echelle = (0.45 + 0.55 * emergence).toFixed(2);
    zone.innerHTML =
      "<" + geo + " " + dims + ' color="' + e.couleur + '" material="opacity: ' + opacite + "; transparent: true; roughness: " + pm.roughness + "; metalness: " + pm.metalness + '"' +
      ' scale="' + echelle + " " + echelle + " " + echelle + '"' +
      ' animation="property: rotation; to: 0 360 0; dur: ' + e.dureeRotation + '; loop: true; easing: linear"' +
      ' animation__pulse="property: scale; dir: alternate; dur: ' + e.dureePulsation + '; loop: true; to: ' +
      (echelle * 1.12).toFixed(2) + " " + (echelle * 1.12).toFixed(2) + " " + (echelle * 1.12).toFixed(2) + '"></' + geo + ">" +
      '<a-torus radius="1.35" radius-tubular="0.045" rotation="90 0 0" color="' + e.halo + '" material="opacity: ' + (0.75 * emergence).toFixed(2) + '; transparent: true"></a-torus>' +
      '<a-text value="' + e.nom.replace(/"/g, "") + '" align="center" color="#ffffff" width="7" position="0 -1.5 0"></a-text>';
  }

  /* ---------- Champ de traces-mémoire ----------
     Éteint au commencement ; les points naissent des événements
     et s'effacent lentement, leur couleur glissant vers le fond. */
  var tracesPoints = null;
  function construireTraces() {
    if (!DYN.particulesMemoire || typeof THREE === "undefined") return;
    var zone = document.getElementById("champ-particules");
    if (!zone || tracesPoints) return;
    var max = L.TRACES_MAX;
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
    var mat = new THREE.PointsMaterial({
      size: 0.3, transparent: true, opacity: 0.95, vertexColors: true,
      sizeAttenuation: true, depthWrite: false
    });
    var nuage = new THREE.Points(geo, mat);
    nuage.frustumCulled = false;
    zone.setObject3D("traces", nuage);
    tracesPoints = { objet: nuage, geo: geo, max: max };
  }

  var COULEUR_TRACE = { rencontre: [1.0, 0.85, 0.45], contemplation: [0.62, 0.78, 0.95], trajectoire: [0.55, 0.85, 0.6] };
  var FOND_TRACE = [0.043, 0.063, 0.149];
  function majTraces() {
    if (!tracesPoints) return;
    var actives = L.tracesActives(etat, temps());
    var posAttr = tracesPoints.geo.getAttribute("position");
    var colAttr = tracesPoints.geo.getAttribute("color");
    var n = Math.min(actives.length, tracesPoints.max);
    for (var i = 0; i < tracesPoints.max; i++) {
      if (i < n) {
        var tr = actives[i];
        posAttr.setXYZ(i, tr.x, tr.y, tr.z);
        var c = COULEUR_TRACE[tr.type] || COULEUR_TRACE.rencontre;
        colAttr.setXYZ(i,
          FOND_TRACE[0] + (c[0] - FOND_TRACE[0]) * tr.alpha,
          FOND_TRACE[1] + (c[1] - FOND_TRACE[1]) * tr.alpha,
          FOND_TRACE[2] + (c[2] - FOND_TRACE[2]) * tr.alpha);
      } else {
        posAttr.setXYZ(i, 0, -50, 0);
        colAttr.setXYZ(i, FOND_TRACE[0], FOND_TRACE[1], FOND_TRACE[2]);
      }
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  /* ---------- Sillage lumineux du parcours ---------- */
  var dernierSillage = null, sillageEnCours = 0;
  function deposerSillage() {
    if (!DYN.sillage || sillageEnCours > 26) return;
    var rig = document.getElementById("rig");
    var scene = document.querySelector("a-scene");
    if (!rig || !scene) return;
    var pos = rig.getAttribute("position");
    if (dernierSillage &&
        Math.hypot(pos.x - dernierSillage.x, pos.z - dernierSillage.z) < (DYN.seuilSillage || 0.45)) return;
    dernierSillage = { x: pos.x, z: pos.z };
    var couleur = etat.entite ? etat.entite.couleur : "#7fb2d9";
    var duree = DYN.dureeSillage || 4200;
    var el = document.createElement("a-sphere");
    el.setAttribute("radius", "0.16");
    el.setAttribute("position", pos.x + " 0.5 " + pos.z);
    el.setAttribute("material", "color: " + couleur + "; emissive: " + couleur +
      "; emissiveIntensity: 0.8; opacity: 0.75; transparent: true");
    el.setAttribute("animation__fondu", "property: material.opacity; to: 0; dur: " + duree + "; easing: easeOutQuad");
    el.setAttribute("animation__gonfle", "property: scale; to: 2.6 2.6 2.6; dur: " + duree + "; easing: easeOutQuad");
    scene.appendChild(el);
    sillageEnCours++;
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      sillageEnCours--;
    }, duree + 100);
  }

  /* ---------- Résonance des rencontres ---------- */
  function peindrePointRencontre(id) {
    var point = document.getElementById("ecr-point-" + id);
    if (point) {
      point.setAttribute("color", "#9ed48a");
      point.setAttribute("material", "emissive: #9ed48a; emissiveIntensity: 1");
    }
  }

  function marquerRencontre(e) {
    peindrePointRencontre(e.id);
    if (!DYN.haloRencontre) return;
    var corps = document.getElementById("ecr-corps-" + e.id);
    if (!corps) return;
    var duree = DYN.dureeHalo || 2800;
    var halo = document.createElement("a-ring");
    halo.setAttribute("radius-inner", "3.9");
    halo.setAttribute("radius-outer", "4.15");
    halo.setAttribute("position", "0 0.1 0.06");
    halo.setAttribute("material", "color: #f0d48a; emissive: #f0d48a; emissiveIntensity: 0.7; opacity: 0.85; transparent: true; side: double");
    halo.setAttribute("animation__halo", "property: scale; from: 0.6 0.6 0.6; to: 1.25 1.25 1.25; dur: " + duree + "; easing: easeOutQuad");
    halo.setAttribute("animation__halo-op", "property: material.opacity; to: 0; dur: " + duree + "; easing: easeOutQuad");
    corps.appendChild(halo);
    setTimeout(function () { if (halo.parentNode) halo.parentNode.removeChild(halo); }, duree + 100);
  }

  /* Révélation des poèmes de perte : à la deuxième rencontre, le
     texte intégral entre dans l'espace. */
  function revelerPerte(e) {
    var m = moteur.poemes[e.id];
    if (m && m.texte) m.texte.setAttribute("value", e.texte);
  }

  /* ---------- Interfaces ---------- */
  var signatureHud = "";
  function majHud() {
    var total = L.ECRITURES.length;
    var niv = L.niveauPour(etat.ecrituresRencontrees.length);
    var sig = (etat.entite ? etat.entite.nom : "—") + "|" + etat.ecrituresRencontrees.length + "|" + niv;
    if (sig === signatureHud) return;
    signatureHud = sig;
    var hud = document.getElementById("hud-entite");
    if (etat.entite) {
      var tr = etat.entite.traits;
      hud.innerHTML = "<strong>" + etat.entite.nom + "</strong> · entité née du parcours — immobilité " + tr.immobilite +
        " %, retours " + tr.retours + ", poèmes " + tr.presPoemes + " %, images " + tr.presImages +
        " % · niveau d'articulation : <strong>" + niv + "</strong> (" + etat.ecrituresRencontrees.length + "/" + total + " mots-clés rencontrés)";
    } else {
      hud.textContent = "L'entité se compose de ton parcours… · " + etat.ecrituresRencontrees.length + "/" + total + " mots-clés rencontrés";
    }
    document.getElementById("barre-niveau").style.width = (etat.ecrituresRencontrees.length / total * 100) + "%";
    var liste = document.getElementById("liste-ecritures");
    liste.innerHTML = L.ECRITURES.map(function (e) {
      var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
      var apercu = e.texte.split("\n")[0];
      return '<li class="' + (fait ? "fait" : "") + '"><span>' + (fait ? "✓" : "○") + " " + (e.poeme ? e.poeme + " — " : "") + apercu + '</span>' +
        '<button data-rejoindre="' + e.id + '">Rejoindre</button></li>';
    }).join("");
    liste.querySelectorAll("[data-rejoindre]").forEach(function (b) {
      b.addEventListener("click", function () { rejoindre(b.getAttribute("data-rejoindre")); });
    });
  }

  function rejoindre(ecritureId) {
    var m = moteur.poemes[ecritureId];
    var rig = document.getElementById("rig");
    if (!m || !rig) return;
    var d = Math.hypot(m.x, m.z) || 1;
    var rx = m.x - (m.x / d) * 3.6, rz = m.z - (m.z / d) * 3.6;
    rig.setAttribute("position", rx.toFixed(1) + " 0 " + rz.toFixed(1));
  }

  function ouvrirEcriture(e) {
    etat.ecritureProche = e.id;
    var p = document.getElementById("panneau-ecriture");
    var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
    var rencontres = (etat.rencontresParPoeme || {})[e.id] || 0;
    var corpsTexte;
    if (e.comportement === "perte" && rencontres < 2) {
      corpsTexte = "<p class='fragment'>" + vers(e.texte.split("\n")[0]) + "</p>" +
        "<p>Ce poème garde sa suite : une nouvelle rencontre la révélera.</p>";
    } else {
      corpsTexte = "<p class='fragment'>" + vers(e.texte) + "</p>";
    }
    p.innerHTML = corpsTexte +
      "<p class='source'>Source : " + e.source + "</p>" +
      (fait ? "<p class='validee'>Poésie rencontrée — elle résonne dans ton parcours.</p>"
            : "<p>Ce fragment circule dans l'espace ; ta proximité le fait entrer dans ton journal.</p>") +
      '<button id="btn-fermer-ecriture" class="secondaire">Fermer</button>';
    p.classList.remove("cache");
    document.getElementById("btn-fermer-ecriture").addEventListener("click", function () { p.classList.add("cache"); });
  }

  function surveillerProximite(pos) {
    var proche = null, dMin = 1e9;
    L.ECRITURES.forEach(function (e) {
      var m = moteur.poemes[e.id];
      var d = Math.hypot(pos.x - m.x, pos.z - m.z);
      if (d < dMin) { dMin = d; proche = e; }
    });
    if (proche && dMin < 3.6) {
      if (etat.ecrituresRencontrees.indexOf(proche.id) === -1) {
        L.rencontrerEcriture(etat, proche.id);
        marquerRencontre(proche);
        majHud();
      } else {
        var avant = (etat.rencontresParPoeme || {})[proche.id] || 0;
        if (etat.ecritureProche !== proche.id) {
          L.rencontrerEcriture(etat, proche.id);
          if (proche.comportement === "perte" && avant < 2 && ((etat.rencontresParPoeme || {})[proche.id] || 0) >= 2) revelerPerte(proche);
        }
      }
      if (etat.ecritureProche !== proche.id) ouvrirEcriture(proche);
    } else if (etat.ecritureProche && dMin >= 4.4) {
      etat.ecritureProche = null;
      document.getElementById("panneau-ecriture").classList.add("cache");
    }
  }

  /* ---------- Dialogue avec le système (concierge) ---------- */
  var unites = null;
  function chargerPack() {
    fetch("data/connaissances.json").then(function (r) { return r.json(); }).then(function (d) {
      unites = d.unites || [];
    }).catch(function () { unites = []; });
  }
  function poserQuestion() {
    var champ = document.getElementById("champ-question");
    var zone = document.getElementById("zone-reponse");
    var q = champ.value.trim();
    if (!q) return;
    if (!unites) { zone.textContent = "Le pack de connaissances charge…"; return; }
    var res = L.rechercher(unites, q, 2);
    if (!res.length) {
      zone.innerHTML = "<p>Ce point appelle un échange direct avec Jackson : le corpus du système le traite sous un autre angle. Essaie les mots des concepts — résonance, articulation, énergie morphique, sculpture cybernétique.</p>";
      return;
    }
    zone.innerHTML = res.map(function (r) {
      var extrait = r.unite.texte.replace(/[#>*`]/g, "").slice(0, 620);
      return "<article><p>" + extrait + "…</p><cite>« " + r.unite.titre + " » — " + r.unite.source + "</cite></article>";
    }).join("");
  }

  /* ---------- Sortie et signature ----------
     La commande discrète de sortie compose l'image finale de la
     traversée : la ligne du parcours, les traces résiduelles,
     la forme de l'entité et le fragment du poème le plus
     rencontré. Le bloc de signature sobre suit la composition ;
     l'accès participant vit après cette conclusion. */
  function ouvrirSortie() {
    var compo = L.composerSortie(etat, temps());
    var toile = document.getElementById("toile-sortie");
    var ctx = toile.getContext("2d");
    var W = toile.width, H = toile.height;
    ctx.fillStyle = "#0b1026";
    ctx.fillRect(0, 0, W, H);
    function px(x) { return 70 + (x + 60) / 120 * (W - 140); }
    function pz(z) { return 60 + (z + 60) / 120 * (W - 140); }
    /* Anneaux de l'espace, en repère discret */
    ctx.strokeStyle = "rgba(58, 110, 165, 0.35)";
    ctx.lineWidth = 1;
    [14, 26, 40, 52].forEach(function (r) {
      ctx.beginPath();
      ctx.arc(px(0), pz(0), r / 120 * (W - 140), 0, Math.PI * 2);
      ctx.stroke();
    });
    /* Traces résiduelles */
    compo.traces.forEach(function (tr) {
      var c = COULEUR_TRACE[tr.type] || COULEUR_TRACE.rencontre;
      ctx.fillStyle = "rgba(" + Math.round(c[0] * 255) + ", " + Math.round(c[1] * 255) + ", " + Math.round(c[2] * 255) + ", " + (0.25 + 0.75 * tr.alpha).toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(px(tr.x), pz(tr.z), 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    /* Ligne du parcours */
    if (compo.parcours.length > 1) {
      ctx.strokeStyle = "#7fb2d9";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      compo.parcours.forEach(function (pt, i) {
        if (i === 0) ctx.moveTo(px(pt.x), pz(pt.z)); else ctx.lineTo(px(pt.x), pz(pt.z));
      });
      ctx.stroke();
    }
    /* Forme de l'entité, au cœur de la composition */
    if (compo.entite) {
      ctx.fillStyle = compo.entite.couleur;
      ctx.strokeStyle = compo.entite.couleur;
      var cx = px(0), cy = pz(0), R = 24;
      ctx.beginPath();
      if (compo.entite.forme === "box") ctx.rect(cx - R * 0.8, cy - R * 0.8, R * 1.6, R * 1.6);
      else if (compo.entite.forme === "cone") { ctx.moveTo(cx, cy - R); ctx.lineTo(cx + R * 0.85, cy + R * 0.8); ctx.lineTo(cx - R * 0.85, cy + R * 0.8); ctx.closePath(); }
      else if (compo.entite.forme === "torus") { ctx.arc(cx, cy, R * 0.85, 0, Math.PI * 2); ctx.moveTo(cx + R * 0.4, cy); ctx.arc(cx, cy, R * 0.4, 0, Math.PI * 2, true); }
      else if (compo.entite.forme === "octahedron") {
        for (var k = 0; k < 8; k++) { var ak = k * Math.PI / 4 + Math.PI / 8; var vx = cx + R * Math.cos(ak), vy = cy + R * Math.sin(ak); if (k === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy); }
        ctx.closePath();
      } else ctx.arc(cx, cy, R * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    /* Fragment poétique */
    var yT = W - 40;
    ctx.fillStyle = "#f0d48a";
    ctx.font = "italic 21px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(compo.poeme ? "— " + compo.poeme : "— Univers Syntropie", W / 2, yT);
    ctx.fillStyle = "#e8eef7";
    ctx.font = "24px Georgia, serif";
    var lignes = [];
    compo.fragment.split("\n").forEach(function (versLigne) {
      var mots = versLigne.split(" "), courant = "";
      mots.forEach(function (mot) {
        if ((courant + " " + mot).trim().length > 46 && courant) { lignes.push(courant); courant = mot; }
        else courant = (courant + " " + mot).trim();
      });
      if (courant) lignes.push(courant);
    });
    lignes.slice(0, 6).forEach(function (ligne, i) {
      ctx.fillText(ligne, W / 2, yT + 34 + i * 32);
    });
    /* Signature et état de la traversée */
    var duree = compo.duree;
    var dureeTxt = Math.floor(duree / 60) + " min " + String(duree % 60).padStart(2, "0") + " s";
    var dateEtat = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    document.getElementById("signature-sortie").innerHTML =
      "<p class='sig-titre'>Univers Syntropie</p>" +
      "<p>Jackson Cardoso Leite</p>" +
      "<p>Paris, 2026–</p>" +
      "<p>Sculpture cybernétique évolutive</p>" +
      "<p>État de l'œuvre · " + dateEtat + "</p>" +
      "<p>Traversée · " + dureeTxt + " · " + compo.rencontres + " mots-clés rencontrés · " +
      compo.evenements + " rencontre(s) poème-image · " + compo.modifications + " modification(s) durable(s) de la session" +
      (compo.perte ? " · une image du commencement est devenue inaccessible" : "") + "</p>";
    document.getElementById("ecran-sortie").classList.remove("cache");
    moteur.actif = false;
  }

  function fermerSortie() {
    document.getElementById("ecran-sortie").classList.add("cache");
    moteur.dernierBattement = null;
    moteur.actif = true;
    requestAnimationFrame(battre);
  }

  /* ---------- Ouverture : l'œuvre apparaît dès l'adresse ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    construireScene();
    chargerPack();
    majHud();

    var voile = document.getElementById("voile");
    if (voile) {
      if (DYN.fondus) {
        requestAnimationFrame(function () {
          setTimeout(function () {
            voile.classList.add("fondu-sortie");
            setTimeout(function () { if (voile.parentNode) voile.parentNode.removeChild(voile); }, (DYN.dureeFondu || 700) + 400);
          }, 60);
        });
      } else if (voile.parentNode) {
        voile.parentNode.removeChild(voile);
      }
    }

    var sceneEl = document.querySelector("a-scene");
    function demarrerMoteur() {
      if (moteur.actif) return;
      construireTraces();
      initialiserMoteur();
      rafraichirRegimes(true);
    }
    if (sceneEl) {
      if (sceneEl.hasLoaded) demarrerMoteur();
      else sceneEl.addEventListener("loaded", demarrerMoteur);
    }
    setTimeout(function () { if (!moteur.actif) demarrerMoteur(); }, 2500);
    setInterval(deposerSillage, DYN.intervalleSillage || 140);

    /* L'indication de déplacement s'efface doucement */
    setTimeout(function () {
      var aide = document.querySelector(".aide");
      if (aide) aide.classList.add("aide-douce");
    }, 14000);

    document.getElementById("btn-ecritures").addEventListener("click", function () {
      document.getElementById("panneau-ecritures").classList.toggle("cache");
    });
    document.getElementById("btn-dialogue").addEventListener("click", function () {
      document.getElementById("panneau-dialogue").classList.toggle("cache");
    });
    document.getElementById("btn-question").addEventListener("click", poserQuestion);
    document.getElementById("champ-question").addEventListener("keydown", function (e) { if (e.key === "Enter") poserQuestion(); });
    if (DYN.sortie) {
      document.getElementById("btn-sortie").addEventListener("click", ouvrirSortie);
      document.getElementById("btn-revenir").addEventListener("click", fermerSortie);
      document.getElementById("btn-conserver").addEventListener("click", function () {
        var toile = document.getElementById("toile-sortie");
        var lien = document.createElement("a");
        lien.download = "univers-syntropie-traversee.png";
        lien.href = toile.toDataURL("image/png");
        lien.click();
      });
    }
  });
})();
