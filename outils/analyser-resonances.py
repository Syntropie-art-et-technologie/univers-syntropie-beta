#!/usr/bin/env python3
"""Généalogie des parois — extraction depuis les dessins Résonances.

Mesure, pour chacun des 20 dessins de la série Résonances présents
dans le corpus de l'univers (assets/img/img-001.jpg … img-020.jpg) :

- densité d'encre : fraction de pixels sombres (seuil = milieu entre
  le minimum et la moyenne de l'image en niveaux de gris) ;
- orientation dominante des lignes : tenseur de structure sur les
  gradients (Sobel approché par np.gradient) ; l'orientation de la
  ligne = orientation du gradient + 90°, ramenée à [0, 180) ;
- cohérence : force de l'orientation dominante, 0 (isotrope) à 1 ;
- intervalle : longueur moyenne des plages blanches entre traits,
  le long des lignes de balayage horizontales (en pixels, image
  réduite à 350 px de large) ;
- traversées : nombre moyen de traits coupés par cinq lignes de
  balayage horizontales (20 %, 35 %, 50 %, 65 %, 80 % de la hauteur).

Sortie : genealogie-resonances.json (à côté de ce script).
Ces mesures alimentent PAROIS_GENEALOGIE dans logique.js ; la paroi
n° i du labyrinthe hérite du dessin (i mod 20).
"""
import json
import os

import numpy as np
from PIL import Image

ICI = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ICI, "..", "assets", "img")
LARGEUR = 350


def mesurer(chemin):
    im = Image.open(chemin).convert("L")
    ratio = LARGEUR / im.width
    im = im.resize((LARGEUR, max(1, int(im.height * ratio))))
    a = np.asarray(im, dtype=np.float64) / 255.0
    seuil = (a.min() + a.mean()) / 2.0
    encre = a < seuil
    densite = float(encre.mean())

    gy, gx = np.gradient(a)
    jxx = float((gx * gx).sum())
    jyy = float((gy * gy).sum())
    jxy = float((gx * gy).sum())
    theta_grad = 0.5 * np.degrees(np.arctan2(2 * jxy, jxx - jyy))
    orientation = (theta_grad + 90.0) % 180.0
    coherence = float(np.hypot(jxx - jyy, 2 * jxy) / (jxx + jyy)) if (jxx + jyy) > 0 else 0.0

    intervalles, traversees = [], []
    h = encre.shape[0]
    for frac in (0.2, 0.35, 0.5, 0.65, 0.8):
        ligne = encre[int(frac * (h - 1))]
        runs, courant, blanc = 0, False, 0
        for px in ligne:
            if px:
                if not courant:
                    runs += 1
                    courant = True
                if blanc > 0:
                    intervalles.append(blanc)
                blanc = 0
            else:
                courant = False
                blanc += 1
        traversees.append(runs)
    return {
        "densite": round(densite, 3),
        "orientation": round(float(orientation), 1),
        "coherence": round(coherence, 3),
        "intervalle": round(float(np.mean(intervalles)) if intervalles else 0.0, 1),
        "traversees": round(float(np.mean(traversees)), 1),
    }


def main():
    sortie = []
    for i in range(1, 21):
        nom = f"img-{i:03d}.jpg"
        m = mesurer(os.path.join(IMG, nom))
        m = {"fichier": nom, **m}
        sortie.append(m)
        print(nom, m)
    dest = os.path.join(ICI, "genealogie-resonances.json")
    with open(dest, "w", encoding="utf-8") as f:
        json.dump(sortie, f, ensure_ascii=False, indent=1)
    print("écrit :", dest)


if __name__ == "__main__":
    main()
