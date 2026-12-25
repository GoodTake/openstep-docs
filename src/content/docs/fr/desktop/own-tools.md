---
title: Utiliser vos propres outils IA
description: Connectez-vous vous-même à Claude Code, Codex ou Antigravity, dans le terminal de votre ordinateur cloud.
sidebar:
  order: 4
---

Claude Code, Codex et Antigravity sont déjà installés sur votre ordinateur cloud. Vous vous connectez vous-même à chacun d'eux, avec votre propre compte, dans le terminal d'OpenStep Desktop. Vous le faites une fois par outil.

## Codex

1. Ouvrez une conversation et cliquez sur **Toggle terminal drawer** en haut à droite. Un terminal s'ouvre en bas.
2. Tapez `codex` et appuyez sur Entrée.
3. Choisissez **Sign in with Device Code** (connexion avec un code d'appareil). L'autre choix, **Sign in with ChatGPT**, doit joindre un navigateur sur le même ordinateur, et votre navigateur est sur votre Mac.
4. Ouvrez dans votre navigateur le lien affiché, connectez-vous et saisissez le code.
5. Retournez au chat et choisissez un modèle Codex en bas de la zone de chat.

![Le terminal en bas d'OpenStep Desktop, où Codex demande comment vous voulez vous connecter.](/images/desktop/own-tools-1.webp)

ChatGPT peut vous demander d'activer d'abord la connexion par code d'appareil dans ses réglages de sécurité. Voir [le guide de connexion d'OpenAI](https://learn.chatgpt.com/docs/auth).

## Claude Code

1. Cliquez sur **Run in terminal** en haut à droite d'une conversation, puis sur **Run Claude Code in terminal**.
2. Choisissez un style de texte, puis suivez les étapes de connexion.
3. Copiez le lien de connexion affiché, ou appuyez sur `c` pour le copier, et ouvrez-le dans votre navigateur.
4. Si le navigateur affiche un code, copiez-le et collez-le dans le terminal.
5. Restez dans le terminal, ou cliquez sur **Back to chat** et choisissez un modèle Claude en bas de la zone de chat.

Voir [le guide de connexion d'Anthropic](https://code.claude.com/docs/en/authentication).

## Antigravity

Antigravity fonctionne uniquement dans le terminal, pas dans le chat.

1. Cliquez sur **Run in terminal** en haut à droite d'une conversation, puis sur **Run Antigravity in terminal**.
2. Choisissez comment vous connecter et ouvrez dans votre navigateur le lien affiché.
3. Copiez le code depuis le navigateur et collez-le dans le terminal.

Voir [le guide de connexion de Google](https://antigravity.google/docs/install).

## Ce qu'OpenStep fait et ne fait pas

- OpenStep installe les trois outils tels que leurs fournisseurs les publient, et les ouvre quand vous cliquez.
- OpenStep ne se connecte pas à votre place et ne vous demande jamais votre mot de passe pour ces outils.
- OpenStep ne lit pas et ne copie pas les fichiers où les outils conservent vos informations de connexion. Les sauvegardes de votre ordinateur cloud ne contiennent pas ces fichiers.
- Avant qu'un message que vous tapez dans le chat soit transmis à un outil, OpenStep compare son texte aux [règles d'utilisation](/fr/legal/terms/#ce-que-vous-navez-pas-le-droit-de-faire) et ne le conserve pas. Ce que vous tapez dans le terminal n'est pas vérifié.
- Vous payez au fournisseur votre utilisation de son outil. Elle n'utilise pas votre SSU.
- Les conditions du fournisseur s'appliquent à votre compte, et c'est à vous de les respecter.

## À savoir

- Vous devrez peut-être vous connecter de nouveau si votre ordinateur cloud change de machine, par exemple après le passage à une formule supérieure. Vos fichiers le suivent.
- Si l'écran d'un outil est différent de ces étapes, suivez l'outil. Son fournisseur peut le modifier à tout moment.
- Si le chat affiche **Enable a provider in Settings to send a message** (activez un fournisseur dans Settings pour envoyer un message), aucun outil n'est encore prêt. Connectez-vous d'abord à l'un d'eux, ou cliquez sur **Open provider settings** pour voir leur état.

Suite : [Payer à l'usage avec les modèles d'OpenStep](/fr/desktop/openstep-models/).
