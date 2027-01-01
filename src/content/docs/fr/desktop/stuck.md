---
title: Si vous êtes bloqué
description: Trouvez les mots affichés à l'écran et voyez quoi faire, pour l'achat, la connexion, les fichiers, les sites web et les outils.
sidebar:
  order: 7
---

Cherchez dans cette page les mots affichés à l'écran, puis faites ce qui figure à côté.

## Acheter et se connecter

| Ce que vous voyez | Que faire |
| --- | --- |
| **Top up** là où vous attendiez **Pay** | Cliquez sur **Top up**, achetez du SSU, cliquez sur **Back to Billing**, puis sur **Pay**. |
| **Sold out** | Cette formule n'est pas en vente en ce moment. Rien ne vous est facturé. |
| **Waiting for a machine, opens by itself** | Attendez. Votre ordinateur cloud s'ouvre dès qu'il y a de la place. |
| **We are looking at it by hand** | Pour poser une question à ce sujet, cliquez sur **Contact us** à côté. |
| **Payment failed, we keep trying for two weeks** | Cliquez sur **Change card**. Voir [Si vous payez par carte](/fr/account/manage-plan/#si-vous-payez-par-carte). |
| **Overdue** | Cliquez sur **Top up** et achetez le SSU manquant. Voir [Si vous payez avec le SSU que vous avez acheté](/fr/account/manage-plan/#si-vous-payez-avec-le-ssu-que-vous-avez-acheté). |
| **Choisir un forfait** dans l'app après que vous avez payé | Attendez que la page Billing affiche **Running**. Puis cliquez sur **Vérifier à nouveau**. |
| **Impossible de joindre OpenStep** | Vérifiez votre connexion Internet et cliquez sur **Réessayer**. Si cela ne suffit pas, quittez l'app et rouvrez-la. Si votre ordinateur cloud est en marche, la [page Billing](https://builder.openstep.academy/plan) affiche **Running** à côté de son titre. |
| macOS indique qu'il ne peut pas vérifier l'app, ou qu'elle est endommagée | Supprimez le fichier et téléchargez-le de nouveau. |
| macOS demande si vous voulez ouvrir l'app | Cliquez sur **Ouvrir**. |

## Se connecter, à OpenStep et à votre IA

| Ce que vous voyez | Que faire |
| --- | --- |
| Le navigateur ne s'ouvre pas quand vous vous connectez | Cliquez sur **Rouvrir la page**, ou sur **Copier le lien** et ouvrez le lien dans votre navigateur. |
| **Requesting device** n'est pas votre ordinateur | Fermez la page sans approuver. |
| **Connexion…** | Attendez quelques secondes. |
| **Plus qu’une étape** | Cliquez sur **Continuer la configuration** et connectez-vous à votre IA. |
| **Non connecté** à côté de votre IA dans le menu des modèles | Cliquez sur le bouton qui l'ouvre, et [connectez-vous](/fr/desktop/start/#4-se-connecter-à-votre-ia). |
| La page web vous donne un code | Copiez-le et collez-le dans l'outil IA de l'app. |
| Vous vous êtes connecté à Codex, mais la page web ne s'ouvre pas | Cliquez sur **Connecté, mais la page ne s’ouvre pas ?**. Copiez l'adresse complète de cette page, collez-la à cet endroit et cliquez sur **Envoyer**. |
| Un bouton **Se connecter** dans la conversation, pour un site web | Cliquez dessus et connectez-vous vous-même. L'IA ne saisit aucun mot de passe. |

## L'IA demande, ou dit qu'une chose est désactivée

| Ce que vous voyez | Que faire |
| --- | --- |
| **Autoriser l’IA à naviguer sur le web avec ce Mac ?** | Cliquez sur **Toujours autoriser**. Avec **localhost** en dessous, l'IA veut regarder sa propre page. |
| **Autoriser l’IA à lire les fichiers de ces dossiers ?** | Cliquez sur **Toujours autoriser** pour la laisser lire **Documents**, **Bureau** et **Téléchargements**. **Autoriser dans ce fil** dure jusqu'à ce que vous quittiez l'app. |
| **Autoriser l’IA à lancer des programmes sur ce Mac ?** avec le nom de votre logiciel, comme **Blender** | Cliquez sur **Toujours autoriser**. |
| La même question avec `npx` en dessous, pendant que vous installez un plugin | Cliquez sur **Refuser**. Envoyez de nouveau votre message avec `dans votre propre shell` dedans. Puis réactivez le lancement de logiciels comme ci-dessous. |
| Une carte avec **Question** | L'IA veut d'abord savoir quelque chose. Cliquez sur une réponse, ou saisissez la vôtre et cliquez sur **Envoyer**. |
| Le nom d'une autre conversation au-dessus de la question | C'est cette conversation qui demande. |
| macOS demande si OpenStep Desktop peut utiliser un dossier | Cliquez sur **Autoriser**. |
| L'IA dit que le lancement de logiciels est désactivé | Vous avez cliqué sur **Refuser** auparavant. Réactivez comme ci-dessous. |

Après un **Refuser**, écrivez dans la même conversation que l'IA peut le faire, et elle vous redemande. Les autres conversations redemandent au bout d'une heure, ou après que vous avez rouvert l'app. Pour réactiver vous-même :

1. Cliquez sur la roue dentée en bas à gauche pour ouvrir **Paramètres**.
2. Ouvrez **Ce Mac · Avancé**.
3. Activez **Lancer des programmes**. Pour le web ou vos dossiers, activez **Navigateur** ou **Dossiers**.
4. Envoyez cette phrase à l'IA.

```text
Je l'ai activé, continuez.
```

## Fichiers

| Ce que vous voyez | Que faire |
| --- | --- |
| Vous ne trouvez pas les fichiers de votre projet | Ouvrez votre dossier **Documents**, puis **OpenStep**, puis le dossier au nom de votre projet. |
| Deux fichiers, et l'un a une date dans son nom | Vous et l'IA avez modifié le fichier au même moment. Celui avec la date est celui de l'IA. |
| Un fichier a disparu après que l'IA l'a supprimé | Regardez dans la corbeille de votre ordinateur. |
| L'IA a remplacé un fichier et vous voulez l'ancien | Envoyez `Remettez ce fichier comme il était avant.` Les anciennes versions sont conservées 30 jours. |
| Votre fichier en dehors d'un projet n'a pas changé | L'IA le lit seulement. Cherchez la version de l'IA dans le projet. |
| Des codes à la place de numéros de téléphone, d'identité ou de carte | Dans les fichiers en dehors d'un projet, les numéros de mobile et d'identité de Chine continentale et les numéros de carte bancaire parviennent à l'IA sous forme de codes. |
| Un fichier de plus de 200 MB | Il reste uniquement sur votre ordinateur. Les logiciels de votre ordinateur l'utilisent sur place. |
| **Ce dossier est trop gros, prenez-en un plus petit** | Utilisez un dossier avec moins de fichiers. |
| Vous ne pouvez pas joindre une vidéo dans la version web | Mettez-la dans le dossier d'un projet, dans Desktop. |

## Sites web et Agents

| Ce que vous voyez | Que faire |
| --- | --- |
| L'IA a créé un site en ligne, et non une page sur votre ordinateur | Envoyez la [phrase du démarrage rapide](/fr/desktop/start/#6-envoyer-votre-premier-message), et gardez « Ne le publiez nulle part. » |
| Une adresse qui commence par `http://localhost` | Les autres personnes ne peuvent pas l'ouvrir. [Publiez un Agent](/fr/agent/publish-and-share/#publier-depuis-desktop). |
| Votre nouvel Agent n'est pas sous **Mes agents** | Attendez quelques minutes. |
| **Ouverture…** à côté de votre Agent | Attendez. La [première fois](/fr/desktop/agents/#passer-du-navigateur-à-desktop) prend jusqu'à une minute. |
| Vous voulez un nouvel Agent | Cliquez sur **＋** à côté de **Mes agents**. Voir [Créer votre premier agent](/fr/start/create-agent/#dans-desktop). |
| **Only you can provide this** | Donnez ce que l'Agent demande, ou cliquez sur **Plus tard**. [Utilisez des valeurs d'exemple](/fr/examples/website/#1-dire-ce-que-vous-voulez) pour commencer. |
| La modification d'un site prend très longtemps | Terminez votre message par [**ne lancez pas de build**](/fr/examples/website/#3-mettre-vos-propres-prix). |
| L'Agent n'utilise pas le film que vous avez créé | [Dites-lui dans quel dossier de projet](/fr/examples/website/#4-ajouter-votre-vidéo) se trouve le film. |
| **Cette modification n’a pas été prise en compte**, avec « A file is too large, or its name is too long. » | Cliquez sur **Laisser l’IA corriger**. Un fichier d'un site web peut faire [25 MB au maximum](/fr/examples/website/#4-ajouter-votre-vidéo). |
| **Publier** est grisé | Attendez que l'IA [ait terminé](/fr/agent/publish-and-share/#publier-depuis-desktop). |
| La publication rencontre un problème | Attendez. L'IA du web le [corrige](/fr/agent/publish-and-share/#publier-depuis-desktop), au tarif du web. |
| Vous cherchez l'adresse de votre site | Placez le pointeur sur **Publié** en haut à droite. Voir [Publier depuis Desktop](/fr/agent/publish-and-share/#publier-depuis-desktop). |
| Les visiteurs ne voient pas votre changement | [Cliquez de nouveau sur **Publier**](/fr/agent/publish-and-share/#publier-depuis-desktop). |

## Outils

| Ce que vous voyez | Que faire |
| --- | --- |
| Un bouton **Se connecter** grisé, avec **La passerelle MCP est désactivée, vous ne pouvez donc pas vous connecter ici.** | N'utilisez pas ce bouton. Dans **Paramètres**, puis **Outils**, cliquez sur **Se connecter** sous **Requiert votre attention**. |
| Un point orange sur la roue dentée, ou **Connexion requise pour Codex** | Ouvrez **Paramètres**, puis **Outils**, et cliquez sur **Se connecter**. |
| La page ne se charge pas après que vous avez approuvé un outil | Copiez son adresse complète. Collez-la sous **Adresse de la page ouverte par votre navigateur**, et cliquez sur **Terminer la connexion**. |
| L'IA n'utilise pas un serveur que vous avez ajouté | Démarrez une nouvelle conversation. |
| Vos plugins manquent après que vous vous êtes connecté à un autre outil IA | Installez-les de nouveau, puis démarrez une nouvelle conversation. |
| Un serveur nommé **this-mac** que vous n'avez pas ajouté | Laissez-le. Il relie l'IA à votre ordinateur. |
| Un outil de votre ordinateur n'est pas accepté | Son adresse doit commencer par `http://localhost` ou `http://127.0.0.1`. |

Pour ajouter ou retirer un outil, voir [Ajouter des outils](/fr/desktop/add-tools/).

## Questions que l'on nous pose

**Le travail s'arrête-t-il quand mon ordinateur se met en veille ?**  
Le travail de l'IA continue. Ce qui a besoin de votre ordinateur attend qu'il soit réveillé : vos fichiers, les pages web, les apps et les logiciels. Quitter l'app arrête un logiciel en cours d'exécution sur votre ordinateur.

**Pourquoi l'IA est-elle lente ?**  
Plusieurs conversations peuvent travailler en même temps, et chacune devient plus lente. Attendez que l'une ait terminé.

**Où sont mes fichiers ?**  
Le dossier d'un projet est sur votre ordinateur, dans **Documents**, puis **OpenStep**. Le dossier propre à un Agent n'est pas sur votre ordinateur.

**Ai-je besoin d'un compte Claude ou ChatGPT ?**  
Pour Desktop, oui : un seul compte d'IA suffit. Un compte Google ou Grok convient aussi. La version web utilise l'IA d'OpenStep, payée avec votre solde de SSU.

**Puis-je utiliser Desktop sans formule payante ?**  
Non. Desktop a besoin d'un ordinateur cloud, et seules les formules payantes en comprennent un. Sans formule, vous pouvez tout faire dans le navigateur et payer à l'usage. Voir [Ce que comprend chaque formule](/fr/start/what-is/#ce-que-comprend-chaque-formule).

**Comment payer une formule ?**  
Par carte, chaque mois jusqu'à ce que vous annuliez, ou avec le SSU que vous avez acheté. Au moment de l'achat, la page indique laquelle des deux façons vous pouvez utiliser. Voir [Choisir une formule](/fr/desktop/connect/#choisir-une-formule).

**Puis-je installer d'autres logiciels, et quand mon ordinateur cloud redémarre-t-il ?**  
Voir [Votre ordinateur cloud](/fr/desktop/cloud-computer/).

**Puis-je l'utiliser sur deux ordinateurs ?**  
Oui. Connectez-vous au même compte sur les deux. Ils ouvrent le même ordinateur cloud, avec les mêmes conversations. Utilisez un seul ordinateur à la fois.

**Existe-t-il une version pour Windows ?**  
Pas pour l'instant. Voir [Installer OpenStep Desktop](/fr/desktop/install/) pour les ordinateurs sur lesquels il fonctionne.

**OpenStep peut-il voir mes informations de connexion à l'IA ?**  
OpenStep ne se connecte jamais à votre place. Il ne lit pas et ne copie pas les fichiers où les outils IA conservent vos informations de connexion, et ses sauvegardes ne les contiennent pas.

**Dois-je garder une sauvegarde ?**  
Oui, gardez votre propre copie des travaux importants. Les sauvegardes d'OpenStep servent à réparer une machine en panne. Vous ne pouvez pas les ouvrir vous-même.

**Pourquoi mon message n'a-t-il pas été envoyé ?**  
Avant qu'un message quitte le chat, OpenStep compare son texte aux règles d'utilisation, et l'arrête s'il les enfreint clairement. OpenStep ne conserve pas le texte. Ce que vous tapez dans le terminal n'est pas vérifié. Les règles sont dans les [Conditions d'utilisation](/fr/legal/terms/#ce-que-vous-navez-pas-le-droit-de-faire), et ce que deviennent vos données est expliqué dans la [Politique de confidentialité](/fr/legal/privacy/).

**Qui fait OpenStep Desktop ?**  
OpenStep. C'est une version non officielle fondée sur le code source de T3 Code. Elle n'est ni affiliée à T3 Tools Inc. ni approuvée par cette société.

## Demander de l'aide

Ouvrez [OpenStep Studio](https://builder.openstep.academy) dans votre navigateur et cliquez sur **Feedback** en bas à droite de la page. Dites ce que vous vouliez faire et quels mots vous avez vus à l'écran.
