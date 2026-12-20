/* Univers Syntropie — beta. Application navigateur.
   Un grand espace unique et continu : les poésies de Jackson
   Cardoso Leite circulent en résonance vibratile parmi plus de
   trois cents images des archives, composées en séries, en anneau
   et en labyrinthe. Scène A-Frame construite depuis la logique
   partagée (logique.js) et les données (donnees.js), état persisté
   en localStorage, dialogue adossé au pack de connaissances du
   concierge épistémique (data/connaissances.json).

   Chargement progressif : la porte, le hub, l'anneau, les séries
   proches et les écritures arrivent dès l'ouverture ; les panneaux
   lointains et le labyrinthe complètent la scène juste après, pour
   garder le premier affichage léger. */
(function () {
  "use strict";
  var L = window.UniversLogique;
  var CLE = "univers-syntropie-beta-v1";
  var DEBUT = Date.now();

  var etat = L.nouvelEtat();
  try {
    var lu = JSON.parse(localStorage.getItem(CLE) || "null");
    if (lu) etat = L.migrerEtat(lu);
  } catch (e) { /* état neuf */ }

  function sauver() { localStorage.setItem(CLE, JSON.stringify(etat)); }
  function temps() { return (Date.now() - DEBUT) / 1000; }

  function echap(s) { return String(s).replace(/"/g, "&quot;"); }
  function vers(s) { return String(s).replace(/\n/g, "<br>"); }

  var PLACEMENTS = L.placementsImages();

  function panneauImage(p, vibrant) {
    var h = 2.1 * p.echelle, w = h * 1.35;
    var anim = vibrant
      ? ' animation="property: scale; dir: alternate; dur: 2600; loop: true; easing: easeInOutSine; to: 1.03 1.03 1.03"' +
        ' animation__lum="property: material.opacity; dir: alternate; dur: 2600; loop: true; easing: easeInOutSine; to: 0.82"'
      : ' animation="property: position; dir: alternate; dur: ' + (5600 + (p.x * 7 % 5) * 600) + '; loop: true; easing: easeInOutSine; to: ' +
        p.x + " " + (p.y + 0.35).toFixed(2) + " " + p.z + '"';
    return '<a-plane src="assets/img/' + p.fichier + '" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '"' +
      ' position="' + p.x + " " + p.y + " " + p.z + '" rotation="0 ' + p.rotationY + ' 0"' +
      ' material="side: double; opacity: 0.95"' + anim + "></a-plane>";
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

    /* Séparabilités : anneaux au sol, arcs de cloisons basses, seuils */
    L.SEPARATIONS.anneaux.forEach(function (r) {
      html += '<a-ring radius-inner="' + (r - 0.12) + '" radius-outer="' + r + '" rotation="-90 0 0" color="#2a3a63" position="0 0.02 0"></a-ring>';
    });
    L.SEPARATIONS.arcs.forEach(function (arc) {
      html += '<a-cylinder radius="' + arc.rayon + '" height="' + arc.hauteur + '" open-ended="true"' +
        ' theta-start="' + arc.debut + '" theta-length="' + arc.longueur + '"' +
        ' position="0 ' + (arc.hauteur / 2) + ' 0" material="color: #22304f; side: double; opacity: 0.55; transparent: true"></a-cylinder>';
    });
    L.SEPARATIONS.seuils.forEach(function (s) {
      var a = s.angle * Math.PI / 180;
      var x = s.rayon * Math.cos(a), z = -s.rayon * Math.sin(a);
      html += '<a-box width="0.5" height="3.4" depth="0.5" position="' + x.toFixed(1) + ' 1.7 ' + z.toFixed(1) + '" color="#3a6ea5"></a-box>';
    });

    /* Hub central : socle de l'entité */
    html += '<a-cylinder radius="2.2" height="0.35" position="0 0.17 0" color="#1d2547"></a-cylinder>';
    html += '<a-entity id="avatar3d" position="0 1.9 0"></a-entity>';
    html += '<a-text value="UNIVERS SYNTROPIE" align="center" color="#cfe3f5" width="16" position="0 6.2 0" look-at="[camera]"></a-text>';

    /* Première couche : anneau, séries et images libres */
    html += '<a-entity id="couche-images"></a-entity>';
    /* Seconde couche (chargement progressif) : le labyrinthe vibrant */
    html += '<a-entity id="couche-labyrinthe"></a-entity>';

    /* Les écritures : les poésies circulent dans tout l'espace, en
       pulsation douce — la résonance vibratile. */
    L.ECRITURES.forEach(function (e) {
      var duree = Math.round(360 / Math.abs(e.vitesse) * 1000);
      var arrivee = e.vitesse >= 0 ? e.angle + 360 : e.angle - 360;
      html += '<a-entity rotation="0 ' + e.angle + ' 0" animation="property: rotation; from: 0 ' + e.angle + ' 0; to: 0 ' + arrivee + ' 0; dur: ' + duree + '; loop: true; easing: linear">';
      html += '<a-entity position="' + e.rayon + ' ' + e.hauteur + ' 0" rotation="0 -90 0">';
      html += '<a-plane width="7.2" height="2.9" color="#101736" material="opacity: 0.62; transparent: true; side: double"' +
        ' animation="property: scale; dir: alternate; dur: 2600; delay: ' + Math.round(e.phase * 2600) + '; loop: true; easing: easeInOutSine; to: 1.04 1.04 1.04"></a-plane>';
      html += '<a-text value="' + echap(e.texte) + '" align="center" color="#e8eef7" width="6.4" position="0 0.18 0.02"></a-text>';
      html += '<a-text value="' + echap("— " + e.poeme) + '" align="center" color="#f0d48a" width="5.4" position="0 -1.12 0.02"></a-text>';
      html += '<a-sphere radius="0.09" position="0 -1.32 0" color="#7fb2d9" material="emissive: #7fb2d9; emissiveIntensity: 0.9"' +
        ' animation="property: scale; dir: alternate; dur: 1300; delay: ' + Math.round(e.phase * 1300) + '; loop: true; easing: easeInOutSine; to: 1.5 1.5 1.5"></a-sphere>';
      html += '</a-entity></a-entity>';
    });

    /* Légendes discrètes des séries : un petit texte au pied de la
       première image de chaque série composée. */
    L.SERIES.forEach(function (s) {
      var p = PLACEMENTS.find(function (x) { return x.serie === s.id; });
      if (!p) return;
      html += '<a-text value="' + echap(s.theme) + '" align="center" color="#8fa8c8" width="7" position="' +
        p.x + " 0.55 " + p.z + '" rotation="0 ' + p.rotationY + ' 0"></a-text>';
    });

    /* Joueur */
    html += '<a-entity id="rig" position="0 0 13"><a-camera wasd-controls="acceleration: 30" look-controls="pointerLockEnabled: false"><a-cursor color="#cfe3f5"></a-cursor></a-camera></a-entity>';
    html += "</a-scene>";
    conteneur.innerHTML = html;

    /* Couche 1 : toutes les images hors labyrinthe */
    var couche = document.getElementById("couche-images");
    couche.innerHTML = PLACEMENTS.filter(function (p) { return p.role !== "labyrinthe"; })
      .map(function (p) { return panneauImage(p, false); }).join("");

    /* Couche 2 : le labyrinthe, juste après le premier affichage */
    setTimeout(function () {
      var lab = document.getElementById("couche-labyrinthe");
      if (!lab) return;
      lab.innerHTML = PLACEMENTS.filter(function (p) { return p.role === "labyrinthe"; })
        .map(function (p) { return panneauImage(p, true); }).join("");
    }, 900);
  }

  function rendreAvatar() {
    var zone = document.getElementById("avatar3d");
    if (!zone || !etat.entite) return;
    var e = etat.entite;
    var geo = { sphere: "a-sphere", box: "a-box", cone: "a-cone", torus: "a-torus", octahedron: "a-octahedron" }[e.forme] || "a-sphere";
    var dims = { sphere: 'radius="0.85"', box: 'width="1.3" height="1.3" depth="1.3"', cone: 'radius-bottom="0.9" radius-top="0.15" height="1.8"', torus: 'radius="0.8" radius-tubular="0.28"', octahedron: 'radius="1"' }[e.forme];
    var pm = e.proprietesMatiere;
    zone.innerHTML =
      "<" + geo + " " + dims + ' color="' + e.couleur + '" material="opacity: ' + pm.opacity + "; transparent: " + pm.transparent + "; roughness: " + pm.roughness + "; metalness: " + pm.metalness + '"' +
      ' animation="property: rotation; to: 0 360 0; dur: ' + e.dureeRotation + '; loop: true; easing: linear"' +
      ' animation__pulse="property: scale; dir: alternate; dur: ' + e.dureePulsation + '; loop: true; to: 1.12 1.12 1.12"></' + geo + ">" +
      '<a-torus radius="1.35" radius-tubular="0.045" rotation="90 0 0" color="' + e.halo + '" material="opacity: 0.75; transparent: true"></a-torus>' +
      '<a-text value="' + e.nom.replace(/"/g, "") + '" align="center" color="#ffffff" width="7" position="0 -1.5 0"></a-text>';
  }

  /* ---------- Interfaces ---------- */
  function majHud() {
    var hud = document.getElementById("hud-entite");
    if (!etat.entite) { hud.textContent = ""; return; }
    var total = L.ECRITURES.length;
    var niv = L.niveauPour(etat.ecrituresRencontrees.length);
    hud.innerHTML = "<strong>" + etat.entite.nom + "</strong> · entité " + etat.entite.element +
      " · niveau d'articulation : <strong>" + niv + "</strong> (" + etat.ecrituresRencontrees.length + "/" + total + " poésies rencontrées)";
    document.getElementById("barre-niveau").style.width = (etat.ecrituresRencontrees.length / total * 100) + "%";
    var liste = document.getElementById("liste-ecritures");
    liste.innerHTML = L.ECRITURES.map(function (e) {
      var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
      var apercu = e.texte.split("\n")[0];
      return '<li class="' + (fait ? "fait" : "") + '"><span>' + (fait ? "✓" : "○") + " " + e.poeme + " — " + apercu + '</span>' +
        '<button data-rejoindre="' + e.id + '">Rejoindre</button></li>';
    }).join("");
    liste.querySelectorAll("[data-rejoindre]").forEach(function (b) {
      b.addEventListener("click", function () { rejoindre(b.getAttribute("data-rejoindre")); });
    });
  }

  function rejoindre(ecritureId) {
    var e = L.ECRITURES.find(function (x) { return x.id === ecritureId; });
    if (!e) return;
    var pos = L.positionEcriture(e, temps());
    var rig = document.getElementById("rig");
    var d = Math.hypot(pos.x, pos.z) || 1;
    var rx = pos.x - (pos.x / d) * 3.6, rz = pos.z - (pos.z / d) * 3.6;
    rig.setAttribute("position", rx.toFixed(1) + " 0 " + rz.toFixed(1));
  }

  function ouvrirEcriture(e) {
    etat.ecritureProche = e.id;
    var p = document.getElementById("panneau-ecriture");
    var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
    p.innerHTML = "<h3>" + e.poeme + "</h3><p class='fragment'>" + vers(e.texte) + "</p>" +
      "<p class='source'>Source : " + e.source + "</p>" +
      (fait ? "<p class='validee'>Poésie rencontrée — elle résonne dans ton parcours.</p>"
            : "<p>Ce fragment circule dans l'espace ; ta proximité le fait entrer dans ton journal.</p>") +
      '<button id="btn-fermer-ecriture" class="secondaire">Fermer</button>';
    p.classList.remove("cache");
    document.getElementById("btn-fermer-ecriture").addEventListener("click", function () { p.classList.add("cache"); });
  }

  function surveillerProximite() {
    var rig = document.getElementById("rig");
    if (!rig) return;
    var pos = rig.getAttribute("position");
    var t = temps();
    var proche = null, dMin = 1e9;
    L.ECRITURES.forEach(function (e) {
      var c = L.positionEcriture(e, t);
      var d = Math.hypot(pos.x - c.x, pos.z - c.z);
      if (d < dMin) { dMin = d; proche = e; }
    });
    if (proche && dMin < 3.6) {
      if (etat.ecrituresRencontrees.indexOf(proche.id) === -1) {
        L.rencontrerEcriture(etat, proche.id);
        sauver(); majHud();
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

  /* ---------- Flux d'entrée ---------- */
  function entrer() {
    document.getElementById("ecran-porte").classList.add("cache");
    document.getElementById("ecran-avatar").classList.add("cache");
    document.getElementById("barre-haut").classList.remove("cache");
    majHud();
  }

  document.addEventListener("DOMContentLoaded", function () {
    construireScene();
    rendreAvatar();
    chargerPack();
    setInterval(surveillerProximite, 450);

    var porte = document.getElementById("ecran-porte");
    if (etat.entite) {
      document.getElementById("btn-entrer").classList.remove("cache");
      document.getElementById("txt-porte-etat").textContent = "Ton entité " + etat.entite.nom + " t'attend dans l'univers.";
    }
    document.getElementById("btn-entrer").addEventListener("click", entrer);
    document.getElementById("btn-creer").addEventListener("click", function () {
      porte.classList.add("cache");
      document.getElementById("ecran-avatar").classList.remove("cache");
    });
    document.getElementById("form-avatar").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var f = new FormData(ev.target);
      etat.entite = L.genererEntite({
        nom: f.get("nom"), element: f.get("element"), couleur: f.get("couleur"),
        rythme: f.get("rythme"), matiere: f.get("matiere"), intention: f.get("intention")
      });
      sauver(); rendreAvatar(); entrer();
    });
    document.getElementById("btn-ecritures").addEventListener("click", function () {
      document.getElementById("panneau-ecritures").classList.toggle("cache");
    });
    document.getElementById("btn-dialogue").addEventListener("click", function () {
      document.getElementById("panneau-dialogue").classList.toggle("cache");
    });
    document.getElementById("btn-question").addEventListener("click", poserQuestion);
    document.getElementById("champ-question").addEventListener("keydown", function (e) { if (e.key === "Enter") poserQuestion(); });
  });
})();

