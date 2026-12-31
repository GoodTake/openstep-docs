---
title: Questions fréquentes
description: Fermer votre ordinateur portable, où se trouvent les fichiers, utiliser Desktop sans formule payante, et que faire s'il ne se connecte pas.
sidebar:
  order: 7
---

**Une tâche s'arrête-t-elle quand je ferme mon ordinateur portable ?**  
Non. Elle s'exécute sur votre ordinateur cloud, pas sur votre Mac. Rouvrez Desktop pour voir où elle en est.

**Où sont mes fichiers ?**  
Sur votre ordinateur cloud, dans votre dossier personnel, `/home/user`. Ils ne sont pas sur votre Mac. Pour importer du code que vous avez déjà, clonez-le depuis GitHub ou un autre hébergeur Git dans le terminal. Pour le récupérer, poussez-le de nouveau vers l'hébergeur.

**Puis-je installer d'autres programmes ?**  
Oui, depuis le terminal. Installez-les dans votre dossier personnel quand c'est possible. Quand OpenStep met à jour votre ordinateur cloud, votre dossier personnel reste, et ce qui a été installé en dehors peut être supprimé.

**Quand mon ordinateur cloud redémarre-t-il ?**  
Quand vous changez de formule, et parfois quand OpenStep le met à jour ou le répare. Un redémarrage arrête les tâches en cours. Vos fichiers restent.

**Dois-je garder ma propre copie de mon travail ?**  
Oui. Poussez souvent votre code vers un hébergeur Git. Les sauvegardes d'OpenStep servent à réparer une machine en panne. Vous ne pouvez pas les ouvrir vous-même.

**Puis-je utiliser Desktop sans formule payante ?**  
Non. Desktop a besoin d'un ordinateur cloud, et seules les formules payantes en comprennent un. Sans formule, vous pouvez utiliser tout ce qu'offre [OpenStep Studio](/fr/start/what-is/) et payer à l'usage. Les formules sont dans [Qu'est-ce qu'OpenStep Desktop](/fr/desktop/what-is/#quelles-formules-lincluent).

**Comment payer une formule ?**  
Par carte ou avec le SSU que vous avez acheté, chaque mois jusqu'à ce que vous annuliez. Au moment de l'achat, la page indique laquelle des deux façons vous pouvez utiliser. Voir [Choisir une formule et se connecter](/fr/desktop/connect/#choisir-une-formule).

**Puis-je l'utiliser sur deux Mac ?**  
Oui. Connectez-vous au même compte sur les deux. Ils ouvrent le même ordinateur cloud, avec les mêmes fichiers et les mêmes conversations.

**Existe-t-il une version pour Windows ?**  
Pas pour l'instant. Voir [Installer OpenStep Desktop](/fr/desktop/install/).

**Ai-je besoin d'un compte Claude, ChatGPT ou Google ?**  
Oui, pour l'instant : Desktop fonctionne avec Claude Code, Codex, Antigravity ou Grok Build et votre propre compte. [Les modèles d'OpenStep](/fr/desktop/openstep-models/), qui ne demandent aucun autre compte, ne sont pas encore ouverts.

**OpenStep peut-il voir mes informations de connexion Claude, ChatGPT ou Google ?**  
OpenStep ne se connecte jamais à votre place et ne lit pas ces informations de connexion. Voir [Utiliser vos propres outils IA](/fr/desktop/own-tools/#ce-quopenstep-fait-et-ne-fait-pas).

**Pourquoi mon message n'a-t-il pas été envoyé ?**  
Avant qu'un message quitte le chat, OpenStep compare son texte aux règles d'utilisation, et l'arrête s'il les enfreint clairement. OpenStep ne conserve pas le texte. Ce que vous tapez dans le terminal n'est pas vérifié. Les règles sont dans les [Conditions d'utilisation](/fr/legal/terms/#ce-que-vous-navez-pas-le-droit-de-faire), et ce que deviennent vos données est expliqué dans la [Politique de confidentialité](/fr/legal/privacy/).

**Desktop indique qu'il ne peut pas joindre mon espace de travail.**  
Vérifiez votre connexion Internet et cliquez sur **Try again**. Si cela ne suffit pas, quittez Desktop et rouvrez-le : il recherche alors où se trouve votre ordinateur cloud. S'il est en marche, la [page Billing](https://builder.openstep.academy/plan) affiche **Running** à côté de son titre.

**Qui fait OpenStep Desktop ?**  
OpenStep. C'est une version non officielle fondée sur le code source de T3 Code. Elle n'est ni affiliée à T3 Tools Inc. ni approuvée par cette société.
