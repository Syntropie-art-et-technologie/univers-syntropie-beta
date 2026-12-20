/* Univers Syntropie — beta. Application navigateur.
   Scène A-Frame construite depuis la logique partagée (logique.js),
   état persisté en localStorage, dialogue adossé au pack de
   connaissances du concierge épistémique (data/connaissances.json). */
(function () {
  "use strict";
  var L = window.UniversLogique;
  var CLE = "univers-syntropie-beta-v1";
  var RAYON = 20;

  var etat = L.nouvelEtat();
  try {
    var lu = JSON.parse(localStorage.getItem(CLE) || "null");
    if (lu && lu.entite) etat = lu;
  } catch (e) { /* état neuf */ }

  function sauver() { localStorage.setItem(CLE, JSON.stringify(etat)); }

  function positionSalle(i) {
    var a = (90 + i * 72) * Math.PI / 180;
    return { x: RAYON * Math.cos(a), z: -RAYON * Math.sin(a), angle: 90 + i * 72 };
  }

  /* ---------- Construction de la scène ---------- */
  function construireScene() {
    var conteneur = document.getElementById("scene-conteneur");
    var html = "";
    html += '<a-scene fog="type: linear; color: #0b1026; near: 18; far: 70" background="color: #0b1026">';
    html += '<a-assets><img id="tex-sol" crossorigin="anonymous"></a-assets>';
    /* ciel : grand anneau d'images d'archives en panorama intérieur */
    html += '<a-sky color="#101736"></a-sky>';
    html += '<a-entity light="type: ambient; intensity: 0.75"></a-entity>';
    html += '<a-entity light="type: directional; intensity: 0.9" position="6 12 4"></a-entity>';
    html += '<a-circle radius="30" rotation="-90 0 0" color="#141a33" position="0 0 0"></a-circle>';
    html += '<a-ring radius-inner="19.4" radius-outer="19.7" rotation="-90 0 0" color="#3a6ea5" position="0 0.02 0"></a-ring>';

    /* Panorama des archives : 10 panneaux cylindriques autour de l'univers */
    for (var p = 0; p < 10; p++) {
      var pa = p * 36 * Math.PI / 180;
      var px = 28 * Math.cos(pa), pz = -28 * Math.sin(pa);
      var img = p % 2 === 0 ? "salle-res-" + String(p / 2 + 1).padStart(2, "0") + ".jpg"
                           : "salle-exp-" + String((p - 1) / 2 + 1).padStart(2, "0") + ".jpg";
      html += '<a-plane src="assets/img/' + img + '" width="10" height="6.4" position="' + px.toFixed(1) + ' 3.4 ' + pz.toFixed(1) + '" look-at="0 3.4 0" material="side: double; opacity: 0.92"></a-plane>';
    }

    /* Hub central : socle de l'entité */
    html += '<a-cylinder radius="2.2" height="0.35" position="0 0.17 0" color="#1d2547"></a-cylinder>';
    html += '<a-entity id="avatar3d" position="0 1.9 0"></a-entity>';
    html += '<a-text value="UNIVERS SYNTROPIE" align="center" color="#cfe3f5" width="14" position="0 5.4 0" look-at="[camera]"></a-text>';

    /* Les cinq salles */
    L.SALLES.forEach(function (s, i) {
      var pos = positionSalle(i);
      var rotY = -pos.angle + 180;
      html += '<a-entity position="' + pos.x.toFixed(1) + ' 0 ' + pos.z.toFixed(1) + '" rotation="0 ' + rotY + ' 0">';
      html += '<a-plane width="13" height="11" rotation="-90 0 0" position="0 0.03 0" color="#1a213f"></a-plane>';
      html += '<a-box width="13" height="0.25" depth="0.4" position="0 3.4 -5.4" color="' + s.couleur + '"></a-box>';
      s.images.forEach(function (im, j) {
        var x = -4.8 + j * 3.2;
        html += '<a-plane src="assets/img/' + im + '" width="2.9" height="2.2" position="' + x.toFixed(1) + ' 1.7 -5.15" material="side: double"></a-plane>';
      });
      html += '<a-box width="0.35" height="3.2" depth="10.5" position="-6.4 1.6 0" color="#232c52"></a-box>';
      html += '<a-box width="0.35" height="3.2" depth="10.5" position="6.4 1.6 0" color="#232c52"></a-box>';
      html += '<a-text value="' + s.nom.toUpperCase() + '" align="center" color="#ffffff" width="11" position="0 3.05 -5.1"></a-text>';
      html += '<a-sphere id="balise-' + s.id + '" radius="0.32" position="0 2.6 2.5" color="' + s.couleur + '" material="emissive: ' + s.couleur + '; emissiveIntensity: 0.7" animation="property: position; dir: alternate; dur: 1800; loop: true; to: 0 3.0 2.5"></a-sphere>';
      html += '</a-entity>';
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
    var niv = L.niveauPour(etat.sallesValidees.length);
    hud.innerHTML = "<strong>" + etat.entite.nom + "</strong> · entité " + etat.entite.element +
      " · niveau d'articulation : <strong>" + niv + "</strong> (" + etat.sallesValidees.length + "/5 salles)";
    document.getElementById("barre-niveau").style.width = (etat.sallesValidees.length / 5 * 100) + "%";
    var liste = document.getElementById("liste-quetes");
    liste.innerHTML = L.SALLES.map(function (s) {
      var fait = etat.sallesValidees.indexOf(s.id) !== -1;
      return '<li class="' + (fait ? "fait" : "") + '"><span>' + (fait ? "✓" : "○") + " " + s.nom + " — " + s.axe + '</span>' +
        '<button data-teleport="' + s.id + '">Se rendre</button></li>';
    }).join("");
    liste.querySelectorAll("[data-teleport]").forEach(function (b) {
      b.addEventListener("click", function () { teleport(b.getAttribute("data-teleport")); });
    });
  }

  function teleport(salleId) {
    var i = L.SALLES.findIndex(function (s) { return s.id === salleId; });
    var pos = positionSalle(i);
    var rig = document.getElementById("rig");
    rig.setAttribute("position", (pos.x * 0.72).toFixed(1) + " 0 " + (pos.z * 0.72).toFixed(1));
  }

  function ouvrirSalle(salle) {
    etat.salleCourante = salle.id;
    var p = document.getElementById("panneau-salle");
    var fait = etat.sallesValidees.indexOf(salle.id) !== -1;
    p.innerHTML = "<h3>" + salle.nom + " — " + salle.axe + "</h3><p>" + salle.texte + "</p>" +
      "<p class='quete'><strong>Quête :</strong> " + salle.quete + "</p>" +
      (fait ? "<p class='validee'>Quête validée — cette salle résonne dans ton parcours.</p>"
            : '<button id="btn-valider">Valider la quête</button>') +
      '<button id="btn-fermer-salle" class="secondaire">Fermer</button>';
    p.classList.remove("cache");
    var bv = document.getElementById("btn-valider");
    if (bv) bv.addEventListener("click", function () {
      var niv = L.validerQuete(etat, salle.id);
      sauver(); majHud(); ouvrirSalle(salle);
      var balise = document.getElementById("balise-" + salle.id);
      if (balise) balise.setAttribute("color", "#e8e4d8");
    });
    document.getElementById("btn-fermer-salle").addEventListener("click", function () { p.classList.add("cache"); });
  }

  function surveillerProximite() {
    var rig = document.getElementById("rig");
    if (!rig) return;
    var pos = rig.getAttribute("position");
    L.SALLES.forEach(function (s, i) {
      var c = positionSalle(i);
      var d = Math.hypot(pos.x - c.x, pos.z - c.z);
      if (d < 7 && etat.salleCourante !== s.id) ouvrirSalle(s);
      if (d >= 8 && etat.salleCourante === s.id) {
        etat.salleCourante = null;
        document.getElementById("panneau-salle").classList.add("cache");
      }
    });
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
    document.getElementById("btn-quetes").addEventListener("click", function () {
      document.getElementById("panneau-quetes").classList.toggle("cache");
    });
    document.getElementById("btn-dialogue").addEventListener("click", function () {
      document.getElementById("panneau-dialogue").classList.toggle("cache");
    });
    document.getElementById("btn-question").addEventListener("click", poserQuestion);
    document.getElementById("champ-question").addEventListener("keydown", function (e) { if (e.key === "Enter") poserQuestion(); });
  });
})();
