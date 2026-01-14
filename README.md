# AI Intelligent Test Generator

##  Description

AI Intelligent Test Generator est une démonstration web d’un 
moteur intelligent d’automatisation des tests logiciels pour le langage JavaScript.  
Cette version simplifiée et autonome fonctionne entièrement dans 
le navigateur, sans serveur ni installation de Node.js.  

Le moteur permet de :

- analyser du code JavaScript collé dans la page,
- détecter des zones à risque (conditions, code asynchrone, erreurs),
- générer des tests unitaires pédagogiques,
- fournir des explications claires pour chaque test.

Cette version sert de prototype éducatif ou démonstratif, avant d’être évoluée 
vers une architecture complète Node.js avec Jest ou intégration LLM.



##  Objectifs du projet

- Fournir un outil interactif pour l’analyse intelligente de code JavaScript
- Générer automatiquement des tests unitaires simples
- Expliquer pédagogiquement les bugs potentiels
- Servir de base pour un projet académique ou portfolio



##  Fonctionnalités principales

- Analyse du code JavaScript directement dans le navigateur
- Détection de patterns à risque :
  - Conditions multiples non couvertes
  - Code asynchrone (async / Promise)
  - Gestion d’erreurs incomplète
- Attribution d’une criticité simple
- Génération automatique de tests unitaires avec explications
- Interface web simple et intuitive
- Aucun prérequis externe



##  Structure du projet


ai-test-generator-web/

index.html # Interface utilisateur
style.css # Mise en forme
app.js # Logique d'analyse et génération des tests





## Démonstration dans le navigateur

### Étapes pour utiliser la démo

1. Ouvrir le dossier du projet dans Brackets ou un éditeur similaire
2. Ouvrir le fichier `index.html`
3. Lancer Live Preview
4. Coller du code JavaScript dans la zone prévue
5. Cliquer sur Analyser le code
6. Les résultats apparaissent immédiatement :
   - Analyse des zones à risque
   - Tests unitaires générés
   - Explications associées



##  Installation

Aucune installation nécessaire : il suffit d’ouvrir index.html
dans un navigateur moderne (Chrome, Firefox, Edge).

Pour un usage avancé ou une évolution vers Node.js / Jest :

1. Installer Node.js et npm
2. Ajouter Jest ou un autre framework de test
3. Intégrer le code existant dans un projet modulable



##  Exemple de sortie

Pour un code contenant des conditions et du async :



1. Présence de conditions : risque de chemins non testés.

2. Code asynchrone détecté : risque de promesse non résolue.

TEST : Couverture des conditions

EXPLICATION : Ce test permet d'éviter les bugs dus aux branches 
conditionnelles non couvertes.

TEST : Code asynchrone
...
EXPLICATION : Ce test évite les bugs liés aux promesses 
non résolues ou aux await manquants.




##  Cas d’usage

- Démonstration académique ou portfolio
- Initiation à l’automatisation de tests
- Préparation d’un projet Node.js complet
- Prototype pédagogique pour Master ou Doctorat



##  Roadmap

- Version Node.js + Jest
- Analyse basée sur AST (Babel / Esprima)
- Génération de tests avancés (cas limites, erreurs, sécurité)
- Intégration avec CI/CD
- Extension pour VS Code ou plugin IDE



##  Contribution

Les contributions sont les bienvenues :

1. Fork du projet
2. Création d’une branche feature
3. Commit clair et documenté
4. Pull Request argumentée



##  Licence

Ce projet est sous licence MIT : libre d’utilisation, modification et distribution.



##  Auteur

Conçu dans une optique ingénierie logicielle avancée et pédagogique, pour 
démonstration, apprentissage et évolutions futures vers des projets industriels.



AI Intelligent Test Generator — Automatiser la qualité logicielle par l’intelligence.
