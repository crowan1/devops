# Workshop Node / Jest / CI
- Le but de ce workshop va être de retravailler :
    - Node
    - Les tests unitaires avec Jest
    - La CI avec Github Action

## Partie github
- Créer un nouveau repo github
- Avec le gitignore de Node
- Cloner le repo en local dans un dossier vide

## Partie code 
- Développer une liste de livre (tableau de livre dans une classe)
- Ajouter les méthodes pour :
    - Initialiser la liste de livre vide
    - Récupérer et afficher la liste des livres
    - Ajouter un livre
    - Reset les livres

## Partie tests unitaires
- Installez Jest avec npm install jest --save-dev
- Ajoutez le script "jest" dans votre package.json
- Créer un nouveau dossier __tests__ dans votre projet (à la racine)
- Ajoutez y un fichier livre.spec.js
- Faites les imports des trois fonctions ajouterLivre, getLivres, resetLivres
- Ajoutez un describe
- Ajoutez un beforeEach qui resetLivres
- Réalisez 4 tests unitaires pour :
    - "ajoute un livre à la liste"
    - "retourne une liste vide par défaut"