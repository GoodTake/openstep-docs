---
title: Utiliser vos propres outils IA
description: Connectez-vous vous-même à Codex, Claude Code, Antigravity ou Grok Build, avec votre propre compte, dans OpenStep Desktop.
sidebar:
  order: 4
---

Codex, Claude Code, Antigravity et Grok Build sont déjà installés pour vous. Vous vous connectez vous-même à chacun d'eux, avec votre propre compte. Vous le faites une fois par outil.

La première fois que vous ouvrez OpenStep Desktop, il vous demande quel compte vous avez : ChatGPT, Claude, Google ou Grok. Choisissez-en un, et l'outil s'ouvre à côté des étapes. Un seul suffit pour commencer.

Pour passer cette étape, cliquez sur **Plus tard**. Pour y revenir, ouvrez les paramètres, puis **Compte**, et cherchez **Comptes IA**.

## Codex

1. À côté de **ChatGPT**, cliquez sur **Ouvrir Codex**.
2. Appuyez sur Entrée jusqu'à voir un lien.
3. Cliquez sur le lien et connectez-vous dans votre navigateur.
4. Retournez dans OpenStep Desktop. Votre espace de travail s'ouvre tout seul, avec Codex sélectionné.

![OpenStep Desktop avec les trois étapes à gauche et, à droite, Codex qui demande comment se connecter.](/images/desktop/own-tools-1.webp)

Si vous êtes connecté mais que la page ne s'ouvre pas dans votre navigateur, cliquez sur **Connecté, mais la page ne s’ouvre pas ?**. Copiez l'adresse complète de cette page, qui commence par `localhost` ou `127.0.0.1`, collez-la à cet endroit et cliquez sur **Envoyer**.

Voir [le guide de connexion d'OpenAI](https://learn.chatgpt.com/docs/auth).

## Claude Code

1. À côté de **Claude**, cliquez sur **Ouvrir Claude Code**.
2. Appuyez sur Entrée jusqu'à voir un lien.
3. Cliquez sur le lien et connectez-vous dans votre navigateur.
4. Si la page web vous donne un code, copiez-le et collez-le dans Claude Code.
5. Votre espace de travail s'ouvre tout seul, avec Claude Code sélectionné.

Voir [le guide de connexion d'Anthropic](https://code.claude.com/docs/en/authentication).

## Antigravity

1. À côté de **Google**, cliquez sur **Ouvrir Antigravity**.
2. Appuyez sur Entrée jusqu'à voir un lien.
3. Cliquez sur le lien et connectez-vous dans votre navigateur.
4. Si la page web vous donne un code, copiez-le et collez-le dans Antigravity.
5. Votre espace de travail s'ouvre tout seul, avec Antigravity sélectionné.

Voir [le guide de connexion de Google](https://antigravity.google/docs/install).

## Grok Build

1. À côté de **Grok**, cliquez sur **Ouvrir Grok Build**.
2. Si vous avez un compte Grok, appuyez sur la flèche vers le bas pour choisir **Sign in with Grok**.
3. Appuyez sur Entrée jusqu'à voir un lien.
4. Cliquez sur le lien et connectez-vous dans votre navigateur. Cette connexion passe par Cursor : certaines pages peuvent donc afficher Cursor.
5. Retournez dans OpenStep Desktop. Votre espace de travail s'ouvre tout seul, avec Grok Build sélectionné.

Voir [le guide de Grok Build par xAI](https://docs.grok.com/build/overview).

## Changer d'outil

1. Cliquez sur le nom du modèle en bas de la zone de message.
2. Choisissez un outil à gauche, puis un modèle. Chaque outil indique si vous êtes connecté.
3. Si l'outil affiche **Non connecté**, cliquez sur le bouton qui l'ouvre, par exemple **Ouvrir Claude Code**, et connectez-vous comme ci-dessus. Vous revenez à votre espace de travail avec cet outil sélectionné.

## Ce qu'OpenStep fait et ne fait pas

- OpenStep installe les quatre outils tels que leurs fournisseurs les publient, et les ouvre quand vous cliquez.
- OpenStep ne se connecte pas à votre place et ne vous demande jamais votre mot de passe pour ces outils.
- OpenStep ne lit pas et ne copie pas les fichiers où les outils conservent vos informations de connexion. Ses sauvegardes ne contiennent pas ces fichiers. Une adresse que vous collez pour terminer la connexion à Codex est envoyée à Codex seulement, et n'est pas conservée.
- Avant qu'un message que vous tapez dans le chat soit transmis à un outil, OpenStep compare son texte aux [règles d'utilisation](/fr/legal/terms/#ce-que-vous-navez-pas-le-droit-de-faire) et ne le conserve pas. Ce que vous tapez dans le terminal n'est pas vérifié.
- Vous payez au fournisseur votre utilisation de son outil. Elle n'utilise pas votre SSU.
- Les conditions du fournisseur s'appliquent à votre compte, et c'est à vous de les respecter.

## À savoir

- Vous devrez peut-être vous connecter de nouveau si OpenStep vous déplace vers une autre machine, par exemple après le passage à une formule supérieure. Vos fichiers vous suivent.
- Si l'écran d'un outil est différent de ces étapes, suivez l'outil. Son fournisseur peut le modifier à tout moment.
- Si une nouvelle conversation affiche **Plus qu’une étape**, aucun outil n'est encore prêt. Cliquez sur **Continuer la configuration** pour vous connecter à l'un d'eux.

Suite : [Payer à l'usage avec les modèles d'OpenStep](/fr/desktop/openstep-models/).
