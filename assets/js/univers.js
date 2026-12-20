/* Univers Syntropie — beta. Application navigateur.
   Un espace unique et continu : les écritures d'Écritures en
   Recherche 1 habitent l'espace comme un tout et circulent en lui,
   les images des archives résonnent tout autour. Scène A-Frame
   construite depuis la logique partagée (logique.js), état persisté
   en localStorage, dialogue adossé au pack de connaissances du
   concierge épistémique (data/connaissances.json). */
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

  /* ---------- Construction de la scène : un espace unique ---------- */
  function construireScene() {
    var conteneur = document.getElementById("scene-conteneur");
    var html = "";
    html += '<a-scene fog="type: linear; color: #0b1026; near: 20; far: 78" background="color: #0b1026">';
    html += '<a-sky color="#101736"></a-sky>';
    html += '<a-entity light="type: ambient; intensity: 0.8"></a-entity>';
    html += '<a-entity light="type: directional; intensity: 0.9" position="6 12 4"></a-entity>';
    html += '<a-circle radius="32" rotation="-90 0 0" color="#141a33" position="0 0 0"></a-circle>';
    html += '<a-ring radius-inner="19.4" radius-outer="19.62" rotation="-90 0 0" color="#3a6ea5" position="0 0.02 0"></a-ring>';
    html += '<a-ring radius-inner="9.8" radius-outer="9.95" rotation="-90 0 0" color="#2a3a63" position="0 0.02 0"></a-ring>';

    /* Anneau de résonance : 16 images des archives en panorama intérieur */
    for (var p = 0; p < 16; p++) {
      var pa = p * (360 / 16) * Math.PI / 180;
      var px = 29 * Math.cos(pa), pz = -29 * Math.sin(pa);
      html += '<a-plane src="assets/img/' + L.IMAGES[p] + '" width="10.5" height="6.6" position="' + px.toFixed(1) + ' 3.6 ' + pz.toFixed(1) + '" look-at="0 3.6 0" material="side: double; opacity: 0.92"></a-plane>';
    }

    /* Panneaux d'images répartis dans tout l'espace : les 32 autres
       images flottent à des rayons et des hauteurs variés, en lente
       pulsation verticale. */
    for (var q = 16; q < L.IMAGES.length; q++) {
      var qa = (q * 137.5) % 360 * Math.PI / 180;
      var qr = 6.5 + ((q * 29) % 17);
      var qx = qr * Math.cos(qa), qz = -qr * Math.sin(qa);
      var qy = 1.7 + (q % 5) * 0.85;
      var haut = 1.9 + (q % 3) * 0.5;
      html += '<a-plane src="assets/img/' + L.IMAGES[q] + '" width="' + (haut * 1.35).toFixed(2) + '" height="' + haut.toFixed(2) + '"' +
        ' position="' + qx.toFixed(1) + ' ' + qy.toFixed(2) + ' ' + qz.toFixed(1) + '" look-at="0 ' + qy.toFixed(2) + ' 0" material="side: double; opacity: 0.95"' +
        ' animation="property: position; dir: alternate; dur: ' + (5200 + (q % 6) * 700) + '; loop: true; easing: easeInOutSine; to: ' +
        qx.toFixed(1) + ' ' + (qy + 0.45).toFixed(2) + ' ' + qz.toFixed(1) + '"></a-plane>';
    }

    /* Hub central : socle de l'entité */
    html += '<a-cylinder radius="2.2" height="0.35" position="0 0.17 0" color="#1d2547"></a-cylinder>';
    html += '<a-entity id="avatar3d" position="0 1.9 0"></a-entity>';
    html += '<a-text value="UNIVERS SYNTROPIE" align="center" color="#cfe3f5" width="14" position="0 5.6 0" look-at="[camera]"></a-text>';

    /* Les écritures circulantes : chaque fragment dérive autour du
       centre sur sa propre orbite (entité parente en rotation lente,
       sens et durée propres), lisible en s'approchant. */
    L.ECRITURES.forEach(function (e) {
      var duree = Math.round(360 / Math.abs(e.vitesse) * 1000);
      var arrivee = e.vitesse >= 0 ? e.angle + 360 : e.angle - 360;
      html += '<a-entity rotation="0 ' + e.angle + ' 0" animation="property: rotation; from: 0 ' + e.angle + ' 0; to: 0 ' + arrivee + ' 0; dur: ' + duree + '; loop: true; easing: linear">';
      html += '<a-entity position="' + e.rayon + ' ' + e.hauteur + ' 0" rotation="0 -90 0">';
      html += '<a-plane width="6.4" height="2.5" color="#101736" material="opacity: 0.66; transparent: true; side: double"></a-plane>';
      html += '<a-text value="' + echap(e.titre.toUpperCase()) + '" align="center" color="#f0d48a" width="6" position="0 0.72 0.02"></a-text>';
      html += '<a-text value="' + echap(e.texte) + '" align="center" color="#e8eef7" width="5.6" position="0 -0.28 0.02"></a-text>';
      html += '<a-sphere radius="0.09" position="0 -1.05 0" color="#7fb2d9" material="emissive: #7fb2d9; emissiveIntensity: 0.9"></a-sphere>';
      html += '</a-entity></a-entity>';
    });

    /* Joueur */
    html += '<a-entity id="rig" position="0 0 11"><a-camera wasd-controls="acceleration: 22" look-controls="pointerLockEnabled: false"><a-cursor color="#cfe3f5"></a-cursor></a-camera></a-entity>';
    html += "</a-scene>";
    conteneur.innerHTML = html;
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
      " · niveau d'articulation : <strong>" + niv + "</strong> (" + etat.ecrituresRencontrees.length + "/" + total + " écritures rencontrées)";
    document.getElementById("barre-niveau").style.width = (etat.ecrituresRencontrees.length / total * 100) + "%";
    var liste = document.getElementById("liste-ecritures");
    liste.innerHTML = L.ECRITURES.map(function (e) {
      var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
      return '<li class="' + (fait ? "fait" : "") + '"><span>' + (fait ? "✓" : "○") + " " + e.titre + '</span>' +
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
    /* se placer à 3,4 unités de l'écriture, côté centre */
    var d = Math.hypot(pos.x, pos.z) || 1;
    var rx = pos.x - (pos.x / d) * 3.4, rz = pos.z - (pos.z / d) * 3.4;
    rig.setAttribute("position", rx.toFixed(1) + " 0 " + rz.toFixed(1));
  }

  function ouvrirEcriture(e) {
    etat.ecritureProche = e.id;
    var p = document.getElementById("panneau-ecriture");
    var fait = etat.ecrituresRencontrees.indexOf(e.id) !== -1;
    p.innerHTML = "<h3>" + e.titre + "</h3><p>" + e.texte + "</p>" +
      "<p class='source'>Source : " + e.source + "</p>" +
      (fait ? "<p class='validee'>Écriture rencontrée — elle résonne dans ton parcours.</p>"
            : "<p>Cette écriture circule dans l'espace ; ta proximité la fait entrer dans ton journal.</p>") +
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
    if (proche && dMin < 3.4) {
      if (etat.ecrituresRencontrees.indexOf(proche.id) === -1) {
        L.rencontrerEcriture(etat, proche.id);
        sauver(); majHud();
      }
      if (etat.ecritureProche !== proche.id) ouvrirEcriture(proche);
    } else if (etat.ecritureProche && dMin >= 4.2) {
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
