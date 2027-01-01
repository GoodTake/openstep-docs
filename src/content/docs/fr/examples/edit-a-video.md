---
title: Monter une vidéo
description: Transformez un enregistrement où vous parlez en une courte vidéo verticale avec des sous-titres et un titre animé, en disant à l'IA ce que vous voulez.
sidebar:
  order: 3
---

Vous vous filmez en train de parler. À la fin, vous avez une courte vidéo verticale avec des sous-titres et un titre animé au début. Vous dites à l'IA ce que vous voulez, et elle fait le montage.

![Trois moments d'une vidéo verticale terminée, côte à côte, avec le titre animé et les sous-titres.](/images/desktop/video-result.webp)

Les images viennent d'un exemple en anglais ; ce que vous créez est dans la langue dans laquelle vous parlez à l'IA.

## Ce qu'il vous faut

- OpenStep Desktop, installé et connecté, avec un outil IA connecté. Voir le [Démarrage rapide](/fr/desktop/start/). Nous avons essayé ces étapes avec Codex.
- Un enregistrement d'une personne qui parle, tel que votre téléphone ou votre ordinateur l'enregistre (.mov ou .mp4), de moins de 200 MB. Les pauses, les « euh » et une phrase redite ne posent pas de problème. L'IA les enlève.

## 1. Installer les deux outils vidéo

Vous ne le faites qu'une fois. [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) coupe, enlève les pauses et ajoute les sous-titres. [HyperFrames](https://github.com/heygen-com/hyperframes) crée les titres et les animations. Les deux sont gratuits et faits par d'autres.

Copiez tout ce message dans la zone de message d'OpenStep Desktop et envoyez-le. Vous n'avez pas besoin de comprendre les commandes : l'IA les exécute. « Votre propre shell » désigne la ligne de commande de l'ordinateur de l'IA.

```text
Préparez-vous à monter des vidéos. Dans votre propre shell, pas sur mon Mac, exécutez ces trois commandes l'une après l'autre, et dites-moi quand c'est fait :
npx -y ffmpeg-skill@5.10.0 setup
npx -y ffmpeg-skill@5.10.0 setup speech
env -u HYPERFRAMES_SKIP_SKILLS npx -y hyperframes@0.10.85 skills update
```

Cela a pris environ une minute lors de notre essai.

![Le message d'installation dans OpenStep Desktop et la réponse de l'IA en dessous.](/images/desktop/video-install.webp)

**Vous verrez :** l'IA indique que les trois commandes sont terminées.

## 2. Créer un projet et y mettre votre enregistrement

1. Cliquez sur **＋** à côté de **Projets**.
2. Choisissez **Partir de zéro**.
3. Sous **Nom du projet**, saisissez `my-video`. Vous pouvez utiliser votre propre nom.
4. Cliquez sur **Créer**.
5. Sur votre ordinateur, ouvrez votre dossier **Documents**, puis **OpenStep**, puis **my-video**.
6. Faites glisser votre enregistrement dans ce dossier.
7. Renommez l'enregistrement `talk.mov`, pour que les phrases ci-dessous fonctionnent telles quelles. S'il se termine par .mp4, appelez-le `talk.mp4`, et écrivez aussi `talk.mp4` dans les phrases. Sur un Mac, cliquez une fois sur l'enregistrement et appuyez sur ⌘I pour voir l'extension et changer le nom.

**Vous verrez :** **Que devons-nous construire dans my-video ?** dans OpenStep Desktop, et `talk.mov` dans le dossier.

## 3. Le couper

Dites-vous des noms ou des mots spéciaux, ou parlez-vous une autre langue que l'anglais ? Alors [écrivez d'abord un script](#écrire-un-script).

Envoyez ceci dans la nouvelle conversation de votre projet, sous **Que devons-nous construire dans my-video ?** Remplacez `30 secondes` par la durée maximale de votre vidéo.

```text
Utilisez « make short » de ffmpeg-skill, dans votre propre shell. Transformez talk.mov en une vidéo verticale de 30 secondes au maximum. Enlevez les pauses, les « euh » et la phrase que j'ai mal dite. Ajoutez de grands sous-titres dans lesquels chaque mot devient jaune au moment où il est prononcé. Gardez une trace du découpage, pour qu'on puisse le modifier plus tard. Enregistrez la vidéo dans ce projet sous le nom short.mp4, puis ouvrez-la pour moi.
```

Un enregistrement d'une minute a pris 5 à 8 minutes. Vous pouvez fermer votre ordinateur pendant que l'IA travaille.

![La phrase qui demande le découpage, et la réponse de l'IA avec short.mp4.](/images/desktop/video-cut.webp)

**Vous verrez :** `short.mp4` s'ouvre dans le lecteur vidéo de votre ordinateur. Chaque mot des sous-titres devient jaune au moment où vous le dites. Dans notre essai, un enregistrement de 58 secondes est devenu une vidéo de 24 secondes.

Si une carte avec **Question** apparaît au-dessus de la zone de message, l'IA veut d'abord savoir quelque chose. Cliquez sur une réponse, ou saisissez la vôtre et cliquez sur **Envoyer**.

## 4. Dire ce qu'il faut changer

Regardez la vidéo. Puis dites à l'IA ce qu'il faut changer, dans la même conversation. Cette phrase change des mots dans les sous-titres. Mettez vos propres mots à la place de `quarante ans` et de `40 ans`.

```text
Dans les sous-titres, écrivez « quarante ans » au lieu de « 40 ans ». Laissez tout le reste tel quel, et ouvrez de nouveau la vidéo.
```

Une modification peut prendre plusieurs minutes.

**Vous verrez :** la vidéo s'ouvre de nouveau avec votre changement.

## 5. Ajouter un titre animé

Envoyez ceci dans la même conversation. Remplacez ces parties par les vôtres :

- `3 secondes` est la durée du titre.
- `Trois choses sur une bonne table` est le grand texte.
- `L'Atelier de Ken` est le petit texte, par exemple votre nom.
- `Couleurs chaudes du bois` est le style.

```text
Utilisez HyperFrames, dans votre propre shell, pour créer un titre animé au début de short.mp4, d'une durée de 3 secondes et de la même taille. Grand texte : Trois choses sur une bonne table. Petit texte en dessous : L'Atelier de Ken. Couleurs chaudes du bois. Placez-le devant la vidéo, enregistrez le résultat sous le nom final.mp4, et ouvrez-le pour moi.
```

Cela a pris environ 8 minutes, pendant que deux autres conversations travaillaient aussi. L'IA montre des images du titre dans la conversation pendant qu'elle travaille. Vous pouvez fermer votre ordinateur pendant ce temps.

![Trois moments du titre animé : une table se dessine, puis le grand et le petit texte apparaissent.](/images/desktop/video-title.webp)

**Vous verrez :** `final.mp4` s'ouvre. Le titre vient d'abord, puis vous commencez à parler. Dans notre essai, le titre durait 3 secondes, en bois foncé, avec une table qui se dessinait en lignes dorées. Il n'a pas de son.

## 6. Retrouver votre vidéo

Ouvrez votre dossier **Documents**, puis **OpenStep**, puis **my-video**.

| Dans le dossier | Ce que c'est |
| --- | --- |
| `final.mp4` | Votre vidéo terminée, avec le titre |
| `short.mp4` | La vidéo sans le titre |
| `talk.mov` | Votre enregistrement |
| `short.record.json` | Ce qui a été coupé. L'IA s'en sert quand vous demandez un changement |
| Un dossier pour le titre | Les fichiers du titre animé. Son nom est choisi par l'IA |

**Vous verrez :** `final.mp4`, prête à être publiée.

## Écrire un script

Les sous-titres viennent de ce que l'IA entend. Elle peut se tromper sur un nom ou un mot spécial, et dans certaines langues sur bien plus : en chinois, nous avons vu des mots erronés dans la plupart des phrases. Un script rend les sous-titres justes.

1. Ouvrez un éditeur de texte et créez un nouveau document. Sur un Mac, utilisez TextEdit et choisissez **Format**, puis **Convertir au format Texte**.
2. Saisissez ce que vous dites dans l'enregistrement, une phrase par ligne.
3. Enregistrez-le sous le nom `script.txt` dans le dossier **my-video**.
4. Ajoutez ceci à la fin de la phrase de l'étape 3, et envoyez-la. Si vous avez déjà coupé la vidéo, envoyez de nouveau toute la phrase.

```text
Le script est dans script.txt. Faites suivre le script aux sous-titres.
```

L'IA vous dit aussi ce que vous avez dit qui n'est pas dans le script, pour que vous puissiez le faire couper.

## Si quelque chose ne va pas

| Ce que vous voyez | Que faire |
| --- | --- |
| **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec `npx` en dessous | Cliquez sur **Refuser**. Envoyez de nouveau la phrase, et vérifiez qu'elle dit `dans votre propre shell`. **Refuser** désactive aussi des logiciels comme Blender : réactivez-les dans **Paramètres**, **Ce Mac · Avancé**, **Lancer des programmes**. |
| Votre ordinateur demande si OpenStep Desktop peut utiliser vos dossiers | Cliquez sur **Autoriser**. |
| Votre enregistrement fait 200 MB ou plus | Utilisez un fichier plus petit. Un fichier plus gros reste uniquement sur votre ordinateur. |
| Les sous-titres contiennent des mots erronés | [Écrivez un script](#écrire-un-script). |
| Une modification prend longtemps | Attendez. Agrandir les sous-titres a pris environ 7 minutes dans notre essai. |
| L'IA est lente pendant que d'autres conversations travaillent | Attendez. Plusieurs conversations peuvent travailler en même temps, et chacune devient plus lente. |
| Vous vous êtes connecté à un autre outil IA après l'étape 1 | Envoyez de nouveau le message de l'étape 1, puis démarrez une [nouvelle conversation](/fr/desktop/start/#démarrer-une-autre-conversation). |

Plus d'exemples : [Exemples](/fr/examples/overview/).
