---
title: Créer une animation 3D
description: Laissez l'IA utiliser Blender sur votre propre ordinateur pour créer et rendre une courte animation 3D.
sidebar:
  order: 4
---

À la fin, vous avez un film de 4 secondes d'un tabouret en bois qui fait un tour sur lui-même. L'IA le construit dans Blender sur votre ordinateur, pour pouvoir utiliser la puce graphique de celui-ci.

![L'image 3D terminée d'un tabouret en bois sur un fond uni et chaud.](/images/desktop/blender-stool.webp)

## Ce qu'il vous faut

- OpenStep Desktop, installé et connecté, avec un outil IA connecté. Voir le [Démarrage rapide](/fr/desktop/start/).
- Blender, qui est gratuit. L'étape 1 montre où le trouver.

## 1. Installer Blender

Blender est gratuit. Téléchargez-le sur [blender.org](https://www.blender.org/download/).

Sur un Mac, choisissez **macOS Apple Silicon**. Ouvrez le fichier, faites glisser **Blender** sur **Applications**, et ouvrez-le une fois. L'IA ne peut pas utiliser une app qui n'est pas dans **Applications**.

## 2. Ouvrir un projet

Ouvrez un projet, ou [créez-en un](/fr/desktop/start/#5-créer-un-projet). Utilisez un projet, et non un Agent, pour faire un rendu sur votre ordinateur.

## 3. Envoyer la phrase

```text
Utilisez Blender sur mon Mac, avec son moteur de rendu rapide Eevee. Créez une animation 3D d'un tabouret en bois qui fait un tour sur lui-même, d'une durée de 4 secondes, en 1920 par 1080, sur un fond uni et chaud. Rendez d'abord une image et vérifiez-la. Ensuite, rendez toute l'animation, enregistrez-la dans ce projet sous le nom stool.mp4, et ouvrez-la pour moi.
```

Gardez les mots `moteur de rendu rapide Eevee`. Sans eux, l'IA a choisi Cycles, le moteur de rendu lent de Blender : au bout de 16 minutes, les mêmes 4 secondes n'étaient toujours pas terminées.

## 4. Autoriser Blender

La carte demande **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec **Blender** en dessous. Cliquez sur **Toujours autoriser**.

## 5. Attendre pendant que Blender travaille

Blender travaille sur votre ordinateur sans ouvrir sa fenêtre. L'IA rend d'abord une image, la regarde et corrige elle-même la caméra. Puis elle rend l'animation. Le tout a pris environ 5 minutes sur notre ordinateur.

Gardez votre ordinateur réveillé, et ne quittez pas OpenStep Desktop. Pour arrêter Blender, cliquez sur **Arrêter**. Il s'arrête aussitôt.

![Une ligne au-dessus de la zone de message affiche Blender, le temps d'exécution et un bouton Stop.](/images/desktop/blender-working.webp)

**Vous verrez :** au-dessus de la zone de message, une ligne avec **Blender**, le temps et **Arrêter**. La barre latérale affiche **En cours**, et un point vert est à côté de **Ce Mac**.

## 6. Regarder le résultat

**Vous verrez :** votre tabouret, qui fait un tour. Le film est **stool.mp4** dans le dossier de votre projet.

Pour créer autre chose, changez ce que la phrase décrit : un autre objet, une autre durée ou un autre fond.

Plus d'exemples : [Exemples](/fr/examples/overview/).
