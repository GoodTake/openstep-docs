---
title: Créer un site web
description: Créez un site web dans Desktop, mettez-y les prix de votre propre tableur et publiez-le à une adresse que d'autres personnes peuvent ouvrir.
sidebar:
  order: 2
---

À la fin, vous avez un site web à une adresse que d'autres personnes peuvent ouvrir, avec les prix d'un tableur de votre ordinateur. Vous faites tout dans Desktop.

![Un site d'une page publié pour un atelier de menuiserie, avec sa liste de prix.](/images/desktop/website-result.webp)

Les images viennent d'un exemple en anglais ; ce que vous créez est dans la langue dans laquelle vous parlez à l'IA.

## Ce qu'il vous faut

- OpenStep Desktop, installé et connecté, avec un outil IA connecté. Voir le [Démarrage rapide](/fr/desktop/start/).
- Un tableur avec des noms et des prix sur le bureau de votre ordinateur, nommé `Tarifs.xlsx`. Numbers sur un Mac peut en créer un : choisissez **Fichier**, **Exporter vers**, **Excel**.

## 1. Dire ce que vous voulez

1. Dans Desktop, cliquez sur **＋** à côté de **Mes agents**.
2. Saisissez `website` dans **Rechercher un produit**, puis cliquez sur **Site web ou application**.
3. Saisissez la phrase ci-dessous dans la zone de message. Mettez votre propre boutique à la place de L'Atelier de Ken.
4. Cliquez sur **Créer**.

```text
Un site d'une page pour un petit atelier de menuiserie appelé L'Atelier de Ken : une courte présentation, une liste de prix avec trois tables et deux chaises, et les horaires d'ouverture. Chaleureux et simple. Utilisez pour l'instant des prix et des horaires d'exemple. Je les changerai plus tard, ne me les demandez donc pas.
```

Gardez les deux dernières phrases. Sans elles, l'IA continue à vous demander des prix. Pour rédiger votre propre demande, voir [Décrire ce que vous voulez](/fr/build/describe/).

![Un nouvel Agent dans Desktop : Website or app est choisi, la demande est dans la zone de message, et le bouton Create est à côté.](/images/desktop/website-create.webp)

**Vous verrez :** au bout d'environ une demi-minute, votre IA se met au travail. Le site a son propre nom sous **Mes agents**.

Si l'IA crée des images pour votre site, elles sont payées sur votre solde de SSU. Lors de notre essai, elle en a créé deux, à 1.00 SSU chacune. Pour ne pas en avoir, ajoutez « Ne créez pas d'images » à la phrase.

## 2. Le regarder

Cliquez sur **Voir le résultat** en haut à droite.

![Le site à côté de sa conversation, tel que See result le montre.](/images/desktop/website-see-result.webp)

**Vous verrez :** votre site avec des prix d'exemple, à côté de la conversation. Gardez cette page ouverte : elle montre chaque changement que vous demandez dans Desktop.

## 3. Mettre vos propres prix

Envoyez ceci dans la conversation de l'Agent.

```text
Mettez les prix du fichier « Tarifs.xlsx » qui est sur mon Bureau dans la liste des prix du site. Utilisez les noms et les prix exactement comme ils sont dans le fichier, et supprimez toute mention indiquant que ce sont des exemples. Ne changez rien d'autre, et ne lancez pas de build : je regarde l'aperçu moi-même.
```

La phrase se termine par **ne lancez pas de build** pour une raison. Sans ces mots, l'IA peut d'abord tester tout le site, et une petite modification prend alors beaucoup plus de temps.

L'IA demande **Autoriser l’IA à lire les fichiers de ces dossiers ?** Les dossiers sont **Documents**, **Bureau** et **Téléchargements**. Cliquez sur **Toujours autoriser**. Si votre ordinateur demande aussi, cliquez sur **Autoriser**.

![Une carte bleue au-dessus de la zone de message demande si l'IA peut lire les fichiers des dossiers Documents, Desktop et Downloads.](/images/desktop/ask-folders.webp)

![L'Agent dans Desktop avec le message sur les prix et la réponse de l'IA.](/images/desktop/website-prices.webp)

**Vous verrez :** l'IA indique que les prix sont en place. Les visiteurs ne peuvent pas les voir tant que vous n'avez pas publié.

## 4. Ajouter votre vidéo

Passez cette étape si vous n'avez pas de vidéo. La phrase utilise un fichier nommé `final.mp4` du projet `my-video`. Écrivez à leur place les noms de votre fichier et de votre projet.

```text
Mettez la vidéo final.mp4 sur le site, sous la présentation. Elle est sur mon Mac dans Documents, OpenStep, my-video. Si elle dépasse 25 MB, utilisez une copie plus petite. Elle ne démarre que quand un visiteur clique dessus. Ne changez rien d'autre, et ne lancez pas de build : je regarde l'aperçu moi-même.
```

Un fichier du site peut faire 25 MB au maximum. Dans nos essais, une vidéo en dessous de cette taille a pris moins d'une minute. Une vidéo qu'il a fallu d'abord réduire a pris environ 4 minutes.

**Vous verrez :** l'IA indique que la vidéo est sur le site.

## 5. Le publier

1. Regardez encore une fois les prix avec **Voir le résultat**.
2. Cliquez sur **Publier** en haut à droite, et lisez la question.
3. Cliquez sur **Publier**.

![La question avant la publication, avec le bouton Publish.](/images/desktop/website-publish.webp)

Le bouton affiche **Publication…** pendant quatre minutes au maximum. Si un problème apparaît, l'IA du web le corrige, aux frais de votre solde de SSU. Lors de l’un de nos essais, cela a coûté 1.20 SSU.

![L'adresse du site sous le bouton Published.](/images/desktop/website-address.webp)

**Vous verrez :** le bouton affiche **Publié**. Placez le pointeur dessus ou cliquez dessus, et l'adresse de votre site apparaît, du type `https://app-….openstep.academy`. Envoyez-la à qui vous voulez.

Vous pouvez aussi utiliser votre propre adresse. Voir [Domaines](/fr/build/domains/). Pour savoir qui peut ouvrir votre site, voir [Publier et partager](/fr/agent/publish-and-share/).

## 6. Le modifier plus tard

Dites ce que vous voulez dans la même conversation, regardez avec **Voir le résultat**, et cliquez de nouveau sur **Publier**. Pour de nouveaux prix, enregistrez-les dans `Tarifs.xlsx` et envoyez de nouveau la phrase de l'étape 3. Pour revenir à une version plus ancienne ou mettre le site hors ligne, voir [Mettre en ligne](/fr/build/go-live/#revenir-à-une-version-antérieure).

## Si quelque chose ne va pas

| Ce que vous voyez | Que faire |
| --- | --- |
| L'IA vous demande des prix | Dites qu'elle utilise des exemples pour l'instant, et gardez les deux dernières phrases de l'étape 1. |
| Une modification prend très longtemps | Attendez. Terminez votre prochain message par « ne lancez pas de build : je regarde l'aperçu moi-même ». |
| Votre Agent n'est pas sous **Mes agents** | Attendez quelques minutes. |
| **Cette modification n’a pas été prise en compte**, avec « A file is too large, or its name is too long. » | Un fichier du site peut faire 25 MB au maximum. Cliquez sur **Laisser l’IA corriger**. L'IA réduit le fichier. |
| **Publier** est grisé | Attendez que l'IA ait terminé. |
| La publication rencontre un problème | Attendez. L'IA du web le corrige, au tarif du web. Ce qu'elle a fait s'affiche dans Desktop, marqué **Sur le Web**. |
| Vous cherchez l'adresse | Placez le pointeur sur **Publié** en haut à droite. |

Plus d'exemples : [Exemples](/fr/examples/overview/).
