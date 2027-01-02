---
title: Utiliser les fichiers, les logiciels et la puissance de votre ordinateur
description: Ce que l'IA peut faire avec votre ordinateur, une phrase à essayer pour chaque cas, et comment rendre une animation 3D avec votre propre Blender.
sidebar:
  label: Utiliser votre ordinateur
  order: 5
---

L'IA travaille sur son propre ordinateur, l'ordinateur cloud de votre formule. Elle va sur votre ordinateur quand elle a besoin de vos fichiers, d'une page web ou de la puissance de votre ordinateur.

## Quand l'IA vous demande

La première fois que l'IA a besoin de quelque chose sur votre ordinateur, une carte bleue apparaît au-dessus de la zone de message. Elle peut demander à naviguer sur le web, à lire vos dossiers **Documents**, **Bureau** et **Téléchargements**, ou à lancer un logiciel. Sous une demande de lancement, vous voyez le nom du logiciel.

![Une carte bleue au-dessus de la zone de message demande si l'IA peut lire les fichiers des dossiers Documents, Desktop et Downloads, avec trois boutons.](/images/desktop/ask-folders.webp)

| Bouton | Ce qu'il fait |
| --- | --- |
| **Toujours autoriser** | L'IA peut le faire à partir de maintenant. |
| **Autoriser dans ce fil** | L'IA peut le faire dans cette conversation jusqu'à ce que vous quittiez l'app. |
| **Refuser** | L'IA ne peut pas le faire. Si vous changez d'avis, écrivez dans la même conversation qu'elle peut le faire, et elle vous redemande. Les autres conversations redemandent au bout d'une heure, ou après que vous avez rouvert l'app. |

Si c'est une autre conversation qui demande, son nom figure au-dessus de la question. macOS peut aussi demander si OpenStep Desktop peut utiliser un dossier. Cliquez sur **Autoriser**.

Pour annuler un **Refuser**, ou pour changer toute autre réponse :

1. Cliquez sur la roue dentée en bas à gauche pour ouvrir **Paramètres**.
2. Ouvrez **Ce Mac · Avancé**.
3. Activez ou désactivez l'interrupteur : **Navigateur**, **Dossiers** ou **Lancer des programmes**.
4. Si l'IA s'était arrêtée, envoyez-lui cette phrase.

```text
Je l'ai activé, continuez.
```

![Settings, This Mac · Advanced, avec un interrupteur pour Browser, Folders et Run programs.](/images/desktop/this-mac-settings.webp)

## Essayez

Envoyez chaque phrase telle qu'elle est écrite.

### Ouvrir une app ou une page web

```text
Ouvrez YouTube dans Safari.
```

```text
Ouvrez la Calculette.
```

**Vous verrez :** Safari ou la Calculette s'ouvre sur votre ordinateur. L'IA ne demande rien avant. Dans cette version, elle ne peut pas cliquer à l'intérieur de vos apps.

### Voir vos fichiers

```text
Qu'y a-t-il sur mon Bureau ?
```

Cliquez sur **Toujours autoriser** quand la carte porte sur vos dossiers.

**Vous verrez :** la liste de ce qui se trouve sur le bureau de votre ordinateur.

### Modifier un tableur et le remettre en place

1. Créez un projet, comme dans le [Démarrage rapide](/fr/desktop/start/#5-créer-un-projet).
2. Copiez un fichier Excel dans le dossier du projet. Vous le trouvez dans **Documents**, puis **OpenStep**.
3. Dans ce projet, envoyez cette phrase.

```text
Ajoutez une colonne avec le total.
```

**Vous verrez :** quand vous ouvrez le fichier sur votre ordinateur, il a la nouvelle colonne et garde sa présentation.

Pour retrouver l'ancien fichier, envoyez cette phrase.

```text
Remettez ce fichier comme il était avant.
```

**Vous verrez :** le fichier est comme avant.

### Poser une question sur une vidéo du web

Collez l'adresse d'une vidéo YouTube dans la zone de message. Ajoutez cette phrase et envoyez les deux. La vidéo doit avoir des sous-titres.

```text
De quoi parle cette vidéo ? Ouvrez-la et lisez les sous-titres avant de répondre.
```

Si une carte porte sur le web, cliquez sur **Toujours autoriser**.

**Vous verrez :** les points principaux de la vidéo.

Si un site web vous demande de vous connecter, un bouton **Se connecter** apparaît dans la conversation. Cliquez dessus et connectez-vous vous-même dans la page à côté de la conversation. L'IA ne saisit aucun mot de passe.

## Faire le rendu avec vos propres logiciels

L'IA peut lancer des logiciels que vous avez installés, comme Blender. Ils tournent sur votre ordinateur, et utilisent donc sa puce graphique et sa mémoire.

1. Installez le logiciel et ouvrez-le une fois. Sur un Mac, il doit être dans **Applications**.
2. Demandez-le par son nom dans un [projet](/fr/desktop/start/#5-créer-un-projet), et non dans un Agent : « Utilisez Blender sur mon Mac ».
3. La carte demande **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec le nom du logiciel en dessous. Cliquez sur **Toujours autoriser**.

![Une ligne au-dessus de la zone de message affiche Blender, le temps d'exécution et un bouton Stop.](/images/desktop/blender-working.webp)

**Vous verrez :** au-dessus de la zone de message, une ligne avec le nom du logiciel, le temps et **Arrêter**. Gardez votre ordinateur réveillé, et ne quittez pas OpenStep Desktop pendant ce temps.

Pour l'essayer du début à la fin, voir [Créer une animation 3D](/fr/examples/3d-animation/).

## Ce que deviennent vos fichiers

Le dossier d'un projet est sur votre ordinateur, dans **Documents**, puis **OpenStep**.

| Ce qui se passe | Ce que vous obtenez |
| --- | --- |
| Vous et l'IA modifiez un même fichier au même moment | Votre fichier garde son nom. Le fichier de l'IA est à côté, avec la date dans son nom. |
| L'IA supprime un fichier d'un projet | Le fichier va dans la corbeille de votre ordinateur. |
| L'IA remplace un fichier d'un projet | L'ancienne version est conservée 30 jours. Demandez à l'IA de remettre le fichier. |
| Un fichier dépasse 200 MB | Il reste uniquement sur votre ordinateur. Les logiciels de votre ordinateur l'utilisent sur place. |
| Le projet a un dépôt Git | Vos commits et ceux de l'IA sont les mêmes sur votre ordinateur et sur votre ordinateur cloud. |
| Le fichier est en dehors d'un projet | L'IA le lit et ne le modifie jamais. Elle enregistre sa propre version dans le projet. Dans les tableaux, les numéros de mobile et d'identité de Chine continentale et les numéros de carte bancaire parviennent à l'IA sous forme de codes. Les autres, comme un numéro de téléphone de Hong Kong, lui parviennent tels quels. |

Un projet avec des milliers de fichiers prend quelques minutes la première fois. Après votre dernière modification, attendez quelques secondes avant de quitter l'app.

Si votre Mac garde **Documents** dans iCloud, faites un Contrôle-clic sur le dossier **OpenStep** dans **Documents** et choisissez [Conserver le téléchargement](https://support.apple.com/fr-fr/guide/mac-help/mchl1a02d711/mac). Vos fichiers restent alors sur votre Mac.

## Pendant que votre ordinateur est en veille ou éteint

Ceci continue :

- Le travail de l'IA sur son ordinateur cloud.
- La version web, dans n'importe quel navigateur.

Ceci attend que votre ordinateur soit réveillé :

- La lecture de vos fichiers.
- La consultation de pages web sur votre ordinateur.
- L'ouverture d'apps et de navigateurs.
- L'exécution de vos logiciels. Un logiciel en cours d'exécution se met en pause.

Mettre votre ordinateur en veille n'est pas la même chose que quitter l'app. Si vous la quittez, un logiciel en cours d'exécution sur votre ordinateur s'arrête.

Suite : [Ajouter des outils](/fr/desktop/add-tools/).
