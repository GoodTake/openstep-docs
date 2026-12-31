---
title: Obtenir du SSU
description: Achetez du SSU par carte ou en USDC, transférez du SSU depuis votre wallet ou renvoyez-le, ou utilisez un code de cours.
sidebar:
  order: 4
---

Le SSU est le solde qu'OpenStep débite pour la construction, pour les fonctions de plateforme que vos apps utilisent et pour l'exécution d'une app en ligne. Il y a trois façons d'en obtenir : l'acheter, transférer le SSU que votre wallet détient déjà, ou utiliser un code de cours.

## Acheter du SSU

1. Sur la [page Billing](https://builder.openstep.academy/plan), cliquez sur **Buy SSU**. Le bouton **+ Top up** sur **Home** ouvre la même page.
2. Sous **To** (destination), choisissez où va le SSU :
   - **OpenStep balance** (votre solde OpenStep) paie la construction, vos apps et une formule. C'est le bon choix dans la plupart des cas.
   - **A wallet** envoie le SSU vers un wallet sur Base, par exemple pour payer dans une app de cours.
3. Saisissez un montant sous **Amount**, ou cliquez sur **100**, **500**, **1,000** ou **5,000**. Vous pouvez acheter de 100 à 10 000 SSU à la fois. 100 SSU valent 1 $ US.
4. Sous **Pay with** (payer avec), choisissez **Stripe** pour payer par carte. Si le SSU va vers un wallet, vous pouvez aussi choisir **USDC**.
5. Vérifiez **You pay** (vous payez) et **You get** (vous recevez), puis cliquez sur le bouton qui porte le montant, par exemple **Pay 10.00 USD**.
   - Par carte, la page de Stripe s'ouvre. Payez, et vous revenez sur la page Buy SSU, qui vous dit quand le SSU est arrivé. Si vous revenez sans payer, rien n'est débité.
   - En USDC, votre wallet vous demande d'approuver le montant exact, puis de confirmer l'achat.

Si vous étiez venu acheter du SSU pour une formule, cliquez sur **Back to Billing** en haut de la page une fois le SSU arrivé. Pour revenir à tout moment, cliquez sur **← Billing** en haut à gauche.

## Transférer du SSU depuis votre wallet

Si votre wallet détient déjà du SSU, vous pouvez le transférer vers votre solde OpenStep :

1. Sur la page Buy SSU, gardez **OpenStep balance** sous **To**. Sous **Pay with**, choisissez **Wallet SSU**. La quantité que détient votre wallet s'affiche.
2. Saisissez un montant, ou cliquez sur **Max**.
3. Cliquez sur **Top up** et approuvez le transfert dans votre wallet.

Cela fonctionne avec le wallet que vous utilisez pour vous connecter. S'il est sur un autre réseau, cliquez d'abord sur **Switch to Base**.

Si vous avez déjà envoyé le SSU vous-même, ouvrez le menu **⋯** à côté de **Top up SSU** et choisissez **Already sent SSU?**. Collez le hash de la transaction et cliquez sur **Check transfer**.

## Renvoyer du SSU vers votre wallet

Vous pouvez renvoyer vers le wallet de votre compte le SSU que vous avez acheté et pas encore dépensé. Le SSU fourni avec une formule ou reçu en cadeau ne peut pas être envoyé vers un wallet.

1. Sur la page Buy SSU, ouvrez **Details** à côté de vos soldes et cliquez sur **Send back to wallet**.
2. Saisissez un montant, ou cliquez sur **Max**. La page indique combien vous pouvez envoyer.
3. Cliquez sur le bouton qui porte le montant. Cela déplace du SSU, pas de l'argent.

## Utiliser un code de cours

Si un cours vous a remis un code, l'utiliser vous inscrit au cours et vous donne le SSU qui accompagne votre place. Choisissez **+ Redeem a code** dans le menu du compte, ou **Have a course code? Redeem it →** sur la page de connexion. Voir [Utiliser un code](/fr/account/redeem/).

## À savoir

- Acheter en USDC demande des USDC dans votre wallet sur Base et un peu d'ETH sur Base pour le gas.
- Vous saisissez votre carte sur la page de Stripe, pas sur OpenStep. OpenStep ne reçoit jamais votre numéro de carte complet.
- Pour envoyer du SSU vers un wallet, vous n'avez pas besoin d'être connecté. Ouvrez la [page Buy SSU](https://builder.openstep.academy/credits) et saisissez l'adresse. Le SSU envoyé vers un wallet ne peut pas être récupéré : vérifiez l'adresse.
- Pendant qu'une construction ou un appel d'app s'exécute, une partie de votre SSU est mise de côté. Chaque débit apparaît sous **Activity** sur la [page Billing](/fr/account/balance/).
- Le SSU que vous achetez n'expire pas. Une formule mensuelle fournit aussi du SSU chaque mois, mais ce qui en reste expire à la fin du mois que vous avez payé. Voir [Qu'est-ce que le SSU](/fr/account/what-is-ssu/).

Suite : [Créer votre premier agent](/fr/start/create-agent/).
