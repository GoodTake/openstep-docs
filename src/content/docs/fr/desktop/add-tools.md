---
title: "Ajouter des outils : plugins, serveurs MCP et logiciels"
description: Ajoutez à OpenStep Desktop un plugin, un serveur MCP sur le web, un logiciel de votre ordinateur ou un outil d'une de vos apps, et voyez-le fonctionner.
sidebar:
  label: Ajouter des outils
  order: 6
---

Un outil donne à l'IA une chose de plus qu'elle peut faire, par exemple travailler avec un nouveau type de fichier ou utiliser un autre service. L'IA que vous utilisez fait déjà beaucoup sans cela : ajoutez donc un outil quand vous en avez besoin.

## Choisir quoi ajouter

MCP est une façon pour une IA d'utiliser un autre service ou une autre app.

| Ce que vous voulez ajouter | Comment | Fonctionne pendant que votre ordinateur est en veille |
| --- | --- | --- |
| [Un plugin](#plugins), qui apprend à l'IA à faire un travail | Envoyer un message dans une conversation | Oui |
| [Un serveur MCP sur le web](#serveurs-mcp-sur-le-web), comme Notion | **Paramètres**, puis **Outils** | Oui |
| [Un logiciel sur votre ordinateur](#logiciels-sur-votre-ordinateur), comme Blender | L'installer comme n'importe quelle app | Non |
| [Un outil d'une app de votre ordinateur](#outils-des-apps-de-votre-ordinateur), comme Figma | **Paramètres**, puis **Ce Mac · Avancé** | Non |

## Plugins

Un plugin est aussi appelé skill. Vous l'ajoutez en demandant à l'IA de l'installer, dans la conversation. L'auteur du plugin donne la commande. Placez cette phrase devant.

```text
Dans votre propre shell, pas sur mon Mac, exécutez cette commande et dites-moi quand c'est fait :
```

Gardez les mots **dans votre propre shell, pas sur mon Mac**. Ils disent à l'IA d'installer le plugin sur son ordinateur cloud, là où elle travaille. Sans eux, l'IA peut essayer d'exécuter la commande sur votre ordinateur.

Quand l'IA dit que c'est fait, démarrez une [nouvelle conversation](/fr/desktop/start/#démarrer-une-autre-conversation). Pour utiliser un plugin, nommez-le dans votre message. [Monter une vidéo](/fr/examples/edit-a-video/#1-installer-les-deux-outils-vidéo) montre tout cela avec deux plugins réels.

Tapez `$` dans la zone de message pour voir la liste de vos plugins.

**Vous verrez :** votre plugin dans la liste, et l'IA l'utilise quand vous le nommez.

## Serveurs MCP sur le web

Un serveur nommé **this-mac** est là dès le départ. Il relie l'IA à votre ordinateur. Laissez-le.

### Sans connexion à un compte

Cet exemple ajoute les pages d'aide de Microsoft.

1. Cliquez sur la roue dentée en bas à gauche pour ouvrir **Paramètres**.
2. Ouvrez **Outils**.
3. Sous **Serveurs MCP**, cliquez sur **Ajouter un serveur**.
4. Sous **Nom**, saisissez `microsoft-learn`.
5. Choisissez **URL**, et collez `https://learn.microsoft.com/api/mcp`.
6. Cliquez sur **Ajouter un serveur**. Le message **microsoft-learn ajouté** apparaît.
7. Démarrez une nouvelle conversation et envoyez cette phrase.

```text
Utilisez l'outil microsoft-learn. Comment figer la première ligne dans Excel sur un Mac ? Répondez en trois étapes courtes et donnez-moi l'adresse de la page.
```

**Vous verrez :** au bout d'environ 30 secondes, trois étapes et un lien vers l'assistance Microsoft. La conversation affiche **Intégration microsoft learn utilisée**.

### Avec une connexion à un compte

Cet exemple ajoute Notion. Nous l'avons essayé avec Codex.

1. Dans **Paramètres**, puis **Outils**, cliquez sur **Ajouter un serveur**.
2. Sous **Nom**, saisissez `notion`.
3. Choisissez **URL**, et collez `https://mcp.notion.com/mcp`.
4. Cliquez sur **Ajouter un serveur**. Le message **notion ajouté** apparaît.
5. Démarrez une nouvelle conversation et demandez quelque chose dans Notion, par exemple avec cette phrase. L'IA répond qu'elle ne peut pas encore accéder à Notion.

```text
Donnez la liste des trois dernières pages de mon Notion. Regardez seulement, ne changez rien.
```

6. Un point orange est maintenant sur la roue dentée. Ouvrez **Paramètres**, puis **Outils**.
7. Sous **Requiert votre attention**, trouvez **Connexion requise pour Codex** et cliquez sur **Se connecter** à cet endroit. Un bouton **Se connecter** grisé plus bas ne fait rien.
8. Dans la fenêtre **Se connecter à notion**, cliquez sur **Ouvrir la page de connexion**.

![La fenêtre Se connecter à notion, avec le bouton Open sign-in page et un champ pour l'adresse de la page ouverte par votre navigateur.](/images/desktop/mcp-sign-in.webp)

9. Approuvez dans votre navigateur.
10. Le navigateur ouvre ensuite une page qui peut ne pas se charger. Copiez l'adresse complète de cette page.
11. Collez-la sous **Adresse de la page ouverte par votre navigateur**.
12. Cliquez sur **Terminer la connexion**.
13. Démarrez une nouvelle conversation.

Pour retirer un serveur, cliquez sur la poubelle à côté de son nom, puis sur **Retirer**.

## Logiciels sur votre ordinateur

Installez le logiciel comme n'importe quelle app. Sur un Mac, il doit être dans votre dossier **Applications**. Quand l'IA en a besoin pour la première fois, elle demande **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec le nom du logiciel, et vous cliquez sur **Toujours autoriser**.

Pour l'essayer avec Blender, et pour changer votre réponse plus tard, voir [Utiliser votre ordinateur](/fr/desktop/your-computer/#faire-le-rendu-avec-vos-propres-logiciels).

## Outils des apps de votre ordinateur

Certaines apps ont leur propre outil pour une IA. Figma en fait partie. [La page d'aide de Figma](https://help.figma.com/hc/en-us/articles/39888612464151) indique qu'il vous faut un siège Dev ou Full sur une formule payante.

1. Dans l'app de bureau Figma, ouvrez un fichier Design.
2. Passez en **Dev Mode**.
3. Dans la section **MCP server** à droite, cliquez sur **Enable desktop MCP server**.
4. Dans OpenStep Desktop, ouvrez **Paramètres**, puis **Ce Mac · Avancé**.
5. Sous **Vos propres outils**, cliquez sur **Ajouter un outil**.
6. Sous **Nom**, saisissez `figma`.
7. Sous **Adresse ou commande**, collez `http://127.0.0.1:3845/mcp`.
8. Cliquez sur **Ajouter**.

L'adresse d'un outil commence par `http://localhost` ou `http://127.0.0.1`. L'outil est actif tout de suite, y compris dans la conversation où vous êtes. Pour l'utiliser, commencez votre message ainsi, puis dites ce que vous voulez.

```text
Utilisez mon outil figma sur mon Mac.
```

Chaque outil que vous ajoutez a un interrupteur dans **Paramètres** pour le désactiver, et un **×** pour le retirer.

## Si quelque chose ne va pas

| Ce que vous voyez | Que faire |
| --- | --- |
| **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec `npx` en dessous, pendant que vous installez un plugin | Cliquez sur **Refuser**, et envoyez de nouveau le message avec **dans votre propre shell, pas sur mon Mac**. **Refuser** désactive le lancement de logiciels sur votre ordinateur. Pour le réactiver, voyez la ligne suivante. |
| L'IA dit **Your Mac has "Running programs" turned off** | Ouvrez **Paramètres**, puis **Ce Mac · Avancé**, et activez **Lancer des programmes**. Puis dites à l'IA `Je l'ai activé, continuez.` |
| L'IA ne peut pas utiliser un logiciel de votre ordinateur | Sur un Mac, placez le logiciel dans votre dossier **Applications**. |
| **La passerelle MCP est désactivée, vous ne pouvez donc pas vous connecter ici.** et un bouton **Se connecter** grisé | Utilisez le bouton **Se connecter** sous **Requiert votre attention**. |
| Un plugin manque après que vous vous êtes connecté à un autre outil IA | Envoyez de nouveau le message d'installation, puis démarrez une nouvelle conversation. |

Suite : [Si vous êtes bloqué](/fr/desktop/stuck/).
