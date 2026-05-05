/**
 * Gestion d'une liste de livres (tableau dans une classe).
 */
class GestionLivres {
    constructor() {
        /** @type {string[]} */
        this.livres = [];
    }

    /**
     * Initialise la liste de livres vide.
     * @returns {void}
     */
    initialiser() {
        this.livres = [];
    }

    /**
     * Récupère la liste des livres.
     * @returns {string[]}
     */
    getLivres() {
        return this.livres;
    }

    /**
     * Affiche la liste des livres sur la console et la retourne.
     * @returns {string[]}
     */
    afficherLivres() {
        console.log(this.livres);
        return this.livres;
    }

    /**
     * Ajoute un livre à la liste.
     * @param {string} livre - Titre du livre.
     * @returns {void}
     */
    ajouterLivre(livre) {
        this.livres.push(livre);
    }

    /**
     * Réinitialise la liste des livres.
     * @returns {void}
     */
    resetLivres() {
        this.livres = [];
    }
}

const instance = new GestionLivres();

/**
 * Ajoute un livre à la liste partagée.
 * @param {string} livre - Titre du livre.
 * @returns {void}
 */
function ajouterLivre(livre) {
    instance.ajouterLivre(livre);
}

/**
 * Retourne la liste des livres.
 * @returns {string[]}
 */
function getLivres() {
    return instance.getLivres();
}

/**
 * Vide la liste des livres.
 * @returns {void}
 */
function resetLivres() {
    instance.resetLivres();
}

module.exports = {
    GestionLivres,
    ajouterLivre,
    getLivres,
    resetLivres,
};
