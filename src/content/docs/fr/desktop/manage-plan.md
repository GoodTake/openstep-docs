---
title: Modifier ou annuler votre formule
description: Passez à une formule supérieure maintenant, passez à une formule inférieure ou arrêtez à la fin du mois, changez de carte ou gardez assez de SSU pour le mois suivant, et voyez ce que deviennent vos fichiers.
sidebar:
  order: 6
---

Tout cela se fait sur la [page Billing](https://builder.openstep.academy/plan). Dans OpenStep Studio, ouvrez le menu du compte et choisissez **Billing**. Les règles exactes concernant l'argent sont dans [Remboursements et annulation](/fr/legal/refunds/).

| Vous voulez | Quand cela prend effet | Ce que vous payez |
| --- | --- | --- |
| Passer à une formule supérieure | Maintenant | La différence pour les jours restants de ce mois |
| Passer à une formule inférieure | À la fin du mois que vous avez payé | Rien maintenant, puis le prix inférieur |
| Annuler | À la fin du mois que vous avez payé | Rien de plus |

Ici, « mois » désigne votre propre mois. Il commence le jour de votre premier paiement.

## Passer à une formule supérieure

1. À côté de la formule que vous voulez, cliquez sur **Upgrade**.
2. Vérifiez ce que vous payez aujourd'hui et ce que vous payez ensuite chaque mois.
3. Cliquez sur **Pay**. Vous payez comme pour votre formule actuelle : par carte, ou avec le SSU que vous avez acheté.

La nouvelle formule commence tout de suite, et le SSU supplémentaire pour les jours restants est ajouté à votre **Plan SSU**. Utilisez-le avant la fin du mois que vous avez payé. Votre date de paiement ne change pas.

Si vous payez par carte et que le paiement n'aboutit pas, vous gardez la formule que vous avez. Vous pouvez encore payer pendant 23 heures : cliquez sur **Finish payment** (terminer le paiement) sur la page Billing.

Si vous payez avec le SSU que vous avez acheté et qu'il ne suffit pas, le bouton affiche **Top up** au lieu de **Pay**. Rechargez, cliquez sur **Back to Billing**, puis sur **Pay**. D'ici là, vous gardez la formule que vous avez.

Votre ordinateur cloud redémarre une fois, ce qui arrête les tâches en cours. S'il doit passer sur une machine plus grande, vous vous connectez de nouveau à Claude Code, Codex et Antigravity. Vos fichiers restent.

## Passer à une formule inférieure

1. À côté de la formule que vous voulez, cliquez sur **Change**.
2. Lisez la date à laquelle elle commence, et confirmez avec **Change to** suivi du nom de la formule.

Vous gardez votre formule jusqu'à ce jour. Ensuite, votre ordinateur cloud redémarre une fois avec moins de puissance, ce qui arrête les tâches en cours. Vos fichiers restent. Pour revenir sur ce changement avant ce jour, cliquez sur **Keep** suivi du nom de votre formule.

## Annuler

1. En bas de la page Billing, cliquez sur **Cancel plan**.
2. Lisez le dernier jour de votre formule, et cliquez de nouveau sur **Cancel plan**.

Votre ordinateur cloud fonctionne jusqu'à ce jour. Les jours restants ne sont pas remboursés. Ce qui reste de votre **Plan SSU** expire aussi ce jour-là, et le SSU que vous avez acheté reste. Si vous changez d'avis avant cette date, cliquez sur **Keep** suivi du nom de votre formule.

Supprimer l'app ou vous déconnecter n'annule pas votre formule.

## Vos deux soldes

La page Billing affiche combien de SSU vous pouvez utiliser et d'où il vient. Deux des lignes comptent pour votre formule :

- **Plan SSU** : ce qui reste du SSU fourni avec votre formule, et le jour où il expire. Vous pouvez l'utiliser pour l'IA et tout ce que vous payez à l'usage. Il ne peut pas payer une formule. Il est dépensé en premier.
- **SSU you bought** : ce qui reste du SSU que vous avez acheté. Il peut payer une formule, et il paie l'usage quand votre **Plan SSU** et vos cadeaux sont épuisés. Il n'expire pas. Le SSU que vous avez transféré depuis votre wallet ou reçu avec un code de cours compte aussi ici.

Ce qui reste de votre **Plan SSU** expire à la fin du mois que vous avez payé : quand la formule se renouvelle, quand vous annulez et quand le mois suivant n'est pas payé. Il n'est pas reporté au mois suivant.

## Si vous payez par carte

Votre carte est débitée le jour indiqué à côté de **Next payment** (prochain paiement), chaque mois jusqu'à ce que vous annuliez. Pour changer de carte ou voir vos factures, cliquez sur **Card and invoices**. La page qui s'ouvre est celle de Stripe, qui traite les paiements.

Si un paiement échoue, la page Billing affiche **Payment failed, we keep trying for two weeks** (paiement échoué, nous réessayons pendant deux semaines), et Stripe vous envoie un e-mail. Votre ordinateur cloud continue de fonctionner pendant ces nouvelles tentatives. Ce qui restait de votre **Plan SSU** du mois précédent expire quand même.

- Cliquez sur **Change card** (changer de carte). La nouvelle carte est débitée immédiatement.
- Le SSU du mois est ajouté quand le mois est payé. Votre date de paiement ne change pas.
- Vous ne pouvez pas changer de formule tant que le mois n'est pas payé.
- Si vous annulez maintenant, votre formule prend fin immédiatement et le paiement qui a échoué n'est plus débité.

Si aucun paiement n'aboutit dans ces deux semaines, votre formule prend fin.

## Si vous payez avec le SSU que vous avez acheté

Le prix du mois suivant est prélevé automatiquement sur le SSU que vous avez acheté, le jour indiqué à côté de **Next payment** (prochain paiement). **Plan SSU** ne peut pas le payer. Quand votre **Plan SSU** est épuisé, l'IA et tout ce que vous payez à l'usage sont aussi prélevés sur le SSU que vous avez acheté. OpenStep n'envoie pas de rappel : consultez donc la page Billing quelques jours avant. S'il vous en manque encore, un bouton **Top up** y indique combien.

Si le SSU que vous avez acheté ne couvre pas le prix ce jour-là, rien n'est prélevé pour la formule. Ce qui restait de votre **Plan SSU** expire quand même. La page Billing affiche **Overdue** (en retard) et le jour où votre ordinateur cloud s'arrête si vous ne rechargez pas. Vous avez deux semaines.

- Cliquez sur **Top up** et achetez le SSU qui manque. Dès que le SSU que vous avez acheté couvre le mois, il est payé automatiquement, en général en moins d'une minute.
- Le SSU du mois est ajouté quand le mois est payé. Votre date de paiement ne change pas.
- Vous ne pouvez pas changer de formule tant que le mois n'est pas payé.
- Si vous annulez maintenant, votre formule prend fin immédiatement et plus rien n'est prélevé sur votre solde.

Si le SSU que vous avez acheté ne couvre pas le mois dans ces deux semaines, votre formule prend fin.

## Changer de mode de paiement

Vous ne pouvez pas passer de la carte au SSU, ou l'inverse, en cours de formule. Annulez la formule et, quand elle a pris fin, achetez-en de nouveau une avec l'autre mode. Vos fichiers sont conservés pendant au moins 30 jours, mais pas votre place. Si la machine où se trouvent vos fichiers est alors pleine, la formule affiche **Sold out** (épuisée) et vous ne pouvez pas l'acheter tant qu'il n'y a pas de place.

## Ce que deviennent vos fichiers

Quand une formule prend fin, votre ordinateur cloud ferme et vous ne pouvez plus l'ouvrir. Vos fichiers sont conservés pendant au moins 30 jours. Choisissez de nouveau une formule et vous continuez avec les mêmes fichiers. Si la machine où se trouvent vos fichiers est alors pleine, la formule affiche **Sold out** (épuisée) et vous ne pouvez pas l'acheter tant qu'il n'y a pas de place.

Copiez tout ce dont vous avez besoin avant le dernier jour, par exemple en poussant votre code vers GitHub. Après 30 jours, ne comptez pas sur la présence de ces fichiers.

## Voir ce que vous avez payé

Si vous payez par carte, vos factures sont sous **Card and invoices** (carte et factures) sur la page Billing.

**Activity**, sur la même page, liste les mouvements de votre solde de SSU. **In & out** (entrées et sorties) affiche le SSU fourni avec votre formule sous le nom **Plan SSU**. **Spending** (dépenses) affiche ce qui en restait à la fin d'un mois payé sous le nom **Plan SSU ended**, et chaque paiement d'une formule avec votre SSU sous le nom **Monthly plan**.

Pour ajouter du SSU, cliquez sur **Buy SSU** sur la page Billing.

Suite : [Questions fréquentes](/fr/desktop/questions/).
