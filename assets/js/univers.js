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
   garder le premier affichage léger.

   Dynamiques de vie (vague 2) : dérive lente des anneaux et des
   groupes de séries, balancement des panneaux libres, respiration
   du labyrinthe à phases décalées, champ de particules réactif à
   la proximité, sillage lumineux de l'entité, halo de résonance
   aux rencontres et fondus d'entrée. Chaque dynamique se règle
   et se désactive dans DYNAMIQUE (donnees.js). */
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
  var DYN = L.DYNAMIQUE || {};

  function balancement(rotationY) {
    if (!DYN.balancementPanneaux) return "";
    var amp = DYN.amplitudeBalancementDeg || 1.2;
    return ' animation__bal="property: rotation; dir: alternate; dur: ' + (DYN.dureeBalancement || 7000) +
      '; loop: true; easing: easeInOutSine; from: 0 ' + rotationY + " " + (-amp) + '; to: 0 ' + rotationY + " " + amp + '"';
  }

  function panneauImage(p, vibrant) {
    var h = 2.1 * p.echelle, w = h * 1.35;
    var anim = "";
    if (vibrant) {
      /* Respiration du labyrinthe : pulsation d'échelle et de
         lumière, phase propre à chaque panneau (délai décalé). */
      if (DYN.respirationLabyrinthe) {
        var delai = Math.round((p.phase || 0) * 2600);
        anim = ' animation="property: scale; dir: alternate; dur: 2600; delay: ' + delai + '; loop: true; easing: easeInOutSine; to: 1.03 1.03 1.03"' +
          ' animation__lum="property: material.opacity; dir: alternate; dur: 2600; delay: ' + delai + '; loop: true; easing: easeInOutSine; to: 0.82"';
      }
    } else {
      anim = ' animation="property: position; dir: alternate; dur: ' + (5600 + (p.x * 7 % 5) * 600) + '; loop: true; easing: easeInOutSine; to: ' +
        p.x + " " + (p.y + 0.35).toFixed(2) + " " + p.z + '"' + balancement(p.rotationY);
    }
    return '<a-plane src="assets/img/' + p.fichier + '" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '"' +
      ' position="' + p.x + " " + p.y + " " + p.z + '" rotation="0 ' + p.rotationY + ' 0"' +
      ' material="side: double; opacity: 0.95"' + anim + "></a-plane>";
  }

  /* Panneau d'une série composée : coordonnées locales du groupe,
     la dérive du groupe entier porte le mouvement d'ensemble. */
  function panneauSerie(p) {
    var h = 2.1 * p.echelle, w = h * 1.35;
    return '<a-plane src="assets/img/' + p.fichier + '" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '"' +
      ' position="' + p.lx + " " + p.y + " " + p.lz + '" rotation="0 ' + p.rotationYLocale + ' 0"' +
      ' material="side: double; opacity: 0.95"' + balancement(p.rotationYLocale) + "></a-plane>";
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

    /* Séparabilités : anneaux au sol, arcs de cloisons basses, seuils.
       Les anneaux et les arcs dérivent très lentement autour du
       centre, en sens alternés, quand la dérive est active. */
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

    /* Hub central : socle de l'entité */
    html += '<a-cylinder radius="2.2" height="0.35" position="0 0.17 0" color="#1d2547"></a-cylinder>';
    html += '<a-entity id="avatar3d" position="0 1.9 0"></a-entity>';
    html += '<a-text value="UNIVERS SYNTROPIE" align="center" color="#cfe3f5" width="16" position="0 6.2 0" look-at="[camera]"></a-text>';

    /* Champ de particules en suspension (rempli après chargement) */
    html += '<a-entity id="champ-particules"></a-entity>';

    /* Les séries composées vivent en groupes : chaque groupe porte
       son centre et dérive lentement autour du cœur de l'espace,
       en sens alterné d'une série à l'autre. La légende discrète
       de la série voyage avec son groupe. */
    L.SERIES.forEach(function (s, si) {
      var panneaux = PLACEMENTS.filter(function (p) { return p.groupe === s.id; });
      if (!panneaux.length) return;
      var g0 = panneaux[0];
      var animG = "";
      if (DYN.deriveSeries) {
        var sens = si % 2 === 0 ? 1 : -1;
        animG = ' animation="property: rotation; from: 0 ' + g0.rotationGroupe + ' 0; to: 0 ' +
          (g0.rotationGroupe + sens * 360) + ' 0; dur: ' + (DYN.dureeDeriveSeries || 900000) + '; loop: true; easing: linear"';
      }
      html += '<a-entity position="' + g0.gx + " 0 " + g0.gz + '" rotation="0 ' + g0.rotationGroupe + ' 0"' + animG + ">";
      panneaux.forEach(function (p) { html += panneauSerie(p); });
      html += '<a-text value="' + echap(s.theme) + '" align="center" color="#8fa8c8" width="7" position="' +
        g0.lx + " 0.55 " + g0.lz + '" rotation="0 ' + g0.rotationYLocale + ' 0"></a-text>';
      html += "</a-entity>";
    });

    /* Première couche : anneau et images libres */
    html += '<a-entity id="couche-images"></a-entity>';
    /* Seconde couche (chargement progressif) : le labyrinthe vibrant */
    html += '<a-entity id="couche-labyrinthe"></a-entity>';

    /* Les écritures : les poésies circulent dans tout l'espace, en
       pulsation douce — la résonance vibratile. */
    L.ECRITURES.forEach(function (e) {
      var duree = Math.round(360 / Math.abs(e.vitesse) * 1000);
      var arrivee = e.vitesse >= 0 ? e.angle + 360 : e.angle - 360;
      html += '<a-entity id="ecr-' + e.id + '" rotation="0 ' + e.angle + ' 0" animation="property: rotation; from: 0 ' + e.angle + ' 0; to: 0 ' + arrivee + ' 0; dur: ' + duree + '; loop: true; easing: linear">';
      html += '<a-entity id="ecr-corps-' + e.id + '" position="' + e.rayon + ' ' + e.hauteur + ' 0" rotation="0 -90 0">';
      html += '<a-plane width="7.2" height="2.9" color="#101736" material="opacity: 0.62; transparent: true; side: double"' +
        ' animation="property: scale; dir: alternate; dur: 2600; delay: ' + Math.round(e.phase * 2600) + '; loop: true; easing: easeInOutSine; to: 1.04 1.04 1.04"></a-plane>';
      html += '<a-text value="' + echap(e.texte) + '" align="center" color="#e8eef7" width="6.4" position="0 0.18 0.02"></a-text>';
      html += '<a-text value="' + echap("— " + e.poeme) + '" align="center" color="#f0d48a" width="5.4" position="0 -1.12 0.02"></a-text>';
      html += '<a-sphere id="ecr-point-' + e.id + '" radius="0.09" position="0 -1.32 0" color="#7fb2d9" material="emissive: #7fb2d9; emissiveIntensity: 0.9"' +
        ' animation="property: scale; dir: alternate; dur: 1300; delay: ' + Math.round(e.phase * 1300) + '; loop: true; easing: easeInOutSine; to: 1.5 1.5 1.5"></a-sphere>';
      html += '</a-entity></a-entity>';
    });

    /* Joueur */
    html += '<a-entity id="rig" position="0 0 13"><a-camera wasd-controls="acceleration: 30" look-controls="pointerLockEnabled: false"><a-cursor color="#cfe3f5"></a-cursor></a-camera></a-entity>';
    html += "</a-scene>";
    conteneur.innerHTML = html;

    /* Couche 1 : anneau et images libres (les séries vivent dans
       leurs groupes, construits avec la scène) */
    var couche = document.getElementById("couche-images");
    couche.innerHTML = PLACEMENTS.filter(function (p) { return p.role !== "labyrinthe" && p.role !== "serie"; })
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

  /* ---------- Champ de particules : la vie en suspension ---------- */
  var particulesActives = null;
  function construireParticules() {
    if (!DYN.particules || typeof THREE === "undefined") return;
    var zone = document.getElementById("champ-particules");
    if (!zone || particulesActives) return;
    var pts = L.positionsParticules(DYN.nombreParticules || 900, 58);
    var geo = new THREE.BufferGeometry();
    var arr = new Float32Array(pts.length * 3);
    pts.forEach(function (p, i) { arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z; });
    geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    var mat = new THREE.PointsMaterial({
      color: 0x9fc6e8, size: 0.22, transparent: true, opacity: 0.4,
      sizeAttenuation: true, depthWrite: false
    });
    var nuage = new THREE.Points(geo, mat);
    zone.setObject3D("nuage", nuage);
    particulesActives = { objet: nuage, mat: mat };
  }

  function animerParticules() {
    if (!particulesActives) return;
    var rig = document.getElementById("rig");
    if (!rig) return;
    var pos = rig.getAttribute("position");
    var d = Math.hypot(pos.x, pos.z);
    var f = L.facteurProximite(d, DYN.rayonReactionParticules || 26);
    particulesActives.mat.opacity = 0.3 + 0.5 * f;
    particulesActives.mat.size = 0.17 + 0.24 * f;
    particulesActives.objet.rotation.y += 0.0009;
    particulesActives.objet.position.y = Math.sin(temps() * 0.11) * 0.35;
  }

  /* ---------- Sillage lumineux de l'entité ---------- */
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

  /* ---------- Résonance des rencontres ----------
     À la rencontre d'une poésie : un halo bref entoure le fragment,
     et son point lumineux garde durablement la couleur verte des
     rencontres, marque douce du parcours dans l'espace. */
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

  function appliquerMarquesDurables() {
    etat.ecrituresRencontrees.forEach(peindrePointRencontre);
  }

  /* ---------- Fondus ---------- */
  function masquerEcran(el) {
    if (!el) return;
    if (DYN.fondus) {
      el.classList.add("sortie");
      setTimeout(function () { el.classList.add("cache"); el.classList.remove("sortie"); }, DYN.dureeFondu || 700);
    } else {
      el.classList.add("cache");
    }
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
        marquerRencontre(proche);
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
    masquerEcran(document.getElementById("ecran-porte"));
    masquerEcran(document.getElementById("ecran-avatar"));
    document.getElementById("barre-haut").classList.remove("cache");
    majHud();
  }

  document.addEventListener("DOMContentLoaded", function () {
    construireScene();
    rendreAvatar();
    chargerPack();
    setInterval(surveillerProximite, 450);

    /* Fondu d'ouverture : le voile se lève doucement sur l'espace */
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

    /* Marques durables des rencontres passées, puis vie de l'espace */
    setTimeout(appliquerMarquesDurables, 400);
    var sceneEl = document.querySelector("a-scene");
    if (sceneEl) {
      if (sceneEl.hasLoaded) construireParticules();
      else sceneEl.addEventListener("loaded", construireParticules);
    }
    setTimeout(construireParticules, 2500);
    setInterval(animerParticules, 60);
    setInterval(deposerSillage, DYN.intervalleSillage || 140);

    var porte = document.getElementById("ecran-porte");
    if (etat.entite) {
      document.getElementById("btn-entrer").classList.remove("cache");
      document.getElementById("txt-porte-etat").textContent = "Ton entité " + etat.entite.nom + " t'attend dans l'univers.";
    }
    document.getElementById("btn-entrer").addEventListener("click", entrer);
    document.getElementById("btn-creer").addEventListener("click", function () {
      masquerEcran(porte);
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

