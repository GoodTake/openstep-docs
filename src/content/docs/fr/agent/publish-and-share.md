---
title: Publier et partager
description: "Publiez votre agent pour obtenir un lien en ligne, choisissez qui peut l'ouvrir, et démarrez une nouvelle session quand vous voulez repartir de zéro."
sidebar:
  order: 6
---

Publier met toutes les Apps de votre agent en ligne ensemble, à une adresse que vous pouvez envoyer à d'autres personnes. Seul le propriétaire d'un agent peut le publier.

## Publier depuis Desktop

1. En haut à droite de Desktop, cliquez sur **Publier**.
2. Lisez la question, et cliquez de nouveau sur **Publier**.

![La question dans Desktop avant la publication, avec le bouton Publish.](/images/desktop/website-publish.webp)

Le bouton affiche **Publication…**, puis **Publié**. Cela a pris entre deux et quatre minutes dans nos essais. Si un problème apparaît, l'IA du navigateur le corrige, aux frais de votre solde de SSU. Pour voir l'adresse, placez le pointeur sur **Publié**.

Après une modification ultérieure, le bouton affiche de nouveau **Publier**. Les visiteurs ne voient rien du changement avant que vous cliquiez dessus.

## Publier depuis le navigateur

1. Cliquez sur **Publish** dans l'en-tête. Le bouton s'illumine quand la construction est terminée. S'il est grisé, survolez le bouton pour voir pourquoi, par exemple « Publishing opens once the build stops. » parce que l'agent est encore en construction.
2. Lisez la boîte de dialogue. Elle s'appelle **Publish your agent** et dit « Every app of this agent goes live together. » Sous **What happens next**, elle montre **Check** › **Build** › **Go live**, et « You can keep working while it runs. » En dessous, « Publish 1 app · Data and learner progress stay as they are. » liste chaque App avec son état, qui est **Not live yet** la première fois. Au-dessus des boutons, **Show the review** déplie la revue finale de la construction.

   ![La boîte de dialogue Publish your agent pour Three Day Strength : What happens next avec Check, Build et Go live, la ligne Three Day Strength marquée Not live yet, Show the review, et les boutons Cancel et Publish.](/images/agent/publish-and-share-1.webp)

3. Cliquez sur **Publish**. La boîte de dialogue se ferme et une carte apparaît en bas à droite avec **Publishing…** et trois étapes : **Check your agent**, **Build and test every app** et **Switch every app live together**. Le bouton **Publish** de l'en-tête est grisé pendant l'exécution. Vous pouvez continuer dans le chat. La publication de cette App a pris environ une minute et demie.
4. Quand la carte devient **Your agent is live**, elle montre le nom de chaque App et son adresse, avec un bouton pour l'ouvrir et un bouton pour copier son lien. L'adresse ressemble à `https://app-….openstep.academy`.

## Partager le lien

Envoyez l'adresse de la carte à toute personne que vous voulez voir essayer l'app. Vous la retrouvez dans la Console, sous **Deployments**. Elle montre **Live since** avec la date et l'heure, avec **Unpublish** à côté, puis l'adresse en ligne de chaque App et **Copy invitation**, qui copie un court message d'invitation avec l'adresse de chaque App (plus le lien d'inscription quand **Access** est sur **Private**), à coller. Sous **Versions**, la version en ligne est marquée **Live**.

![Console, Deployments, après Publish : Live since 16 Oct 2026, 8:13 pm avec Unpublish, l'adresse en ligne de Three Day Strength, Copy invitation, et Versions avec la version en ligne marquée Live.](/images/agent/publish-and-share-2.webp)

Toute personne qui ouvre le lien voit l'App. Pour garder des enregistrements d'entraînements, de poids et de mensurations, chaque visiteur se connecte avec son propre wallet, et lui seul voit ses propres enregistrements.

## Choisir qui peut l'ouvrir

Ouvrez **Console**, puis **People**. **Access** est sous **Collaborators**. Seul le propriétaire peut le changer. Les changements s'appliquent aussitôt et ne touchent jamais aux données.

- **Anyone with the link** laisse toute personne ayant l'adresse ouvrir l'app. C'est celui qui est sélectionné pour **Health & fitness**.
- **Private** ne laisse l'ouvrir qu'à vous, aux collaborateurs de l'agent et aux personnes qui ont rejoint avec le lien d'inscription, une fois connectés. Les domaines personnalisés ne sont pas servis dans ce mode. Quand il est choisi, **Copy invitation** inclut aussi le lien d'inscription que les apprenants utilisent en premier.

![Console, People : la carte Collaborators avec Manage collaborators, et Access avec Anyone with the link sélectionné et Private en dessous.](/images/agent/publish-and-share-3.webp)

## Publier des changements plus tard

Quand vous modifiez l'app et publiez de nouveau, la boîte de dialogue s'appelle **Publish your changes**. Sous **Deployments**, chaque App indique ce qui a changé : **No changes**, **Code changed** ou **Live values changed**. Publier conserve vos données et la progression des apprenants, et ne démarre jamais de nouvelle session. Si une mise à jour devait supprimer des données, par exemple une table ou un champ que la nouvelle version n'a plus, la boîte de dialogue Publish dit « This version may remove data from … » avant que vous cliquiez sur **Publish**, et les données supprimées ainsi ne peuvent pas être récupérées. Pour revenir à une version antérieure, mettre l'app hors ligne ou la remettre en ligne, voir [Mettre en ligne](/fr/build/go-live/). Pour ajouter votre propre adresse, voir [Domaines](/fr/build/domains/).

## Démarrer une nouvelle session

**Reset production data** est une page blanche, par exemple pour un nouveau groupe de personnes. Seul le propriétaire peut le faire. Ouvrez **Console**, puis **Deployments**, et cliquez sur **Reset production data**. La boîte de dialogue demande « Reset production data? » et explique qu'elle efface les données de chaque App et la progression de chaque apprenant. Les membres, les rôles et les noms restent. Cliquez sur **Clear and start again** pour continuer, ou sur **Cancel**.

Publier ne fait jamais cela. Si le bouton est grisé, la page dit « There is no production data to reset yet. » Si l'agent est encore en construction, arrêtez la construction ou attendez qu'elle se termine d'abord.

## À savoir

- Faire tourner une app en ligne est facturé sur votre solde de SSU, comme la construction. Chaque débit apparaît sous **Activity** sur la [page Billing](/fr/account/balance/).
- Les autres personnes ne peuvent modifier l'agent que si vous les ajoutez. Voir [Travailler à plusieurs](/fr/agent/work-with-others/).

Suite : [Travailler à plusieurs](/fr/agent/work-with-others/).
