const {
    ajouterLivre,
    getLivres,
    resetLivres,
} = require('../livre');

describe('Gestion des livres', () => {
    beforeEach(() => {
        resetLivres();
    });

    it('retourne une liste vide par défaut', () => {
        expect(getLivres()).toEqual([]);
    });

    it('ajoute un livre à la liste', () => {
        ajouterLivre('Le Petit Prince');

        expect(getLivres()).toEqual(['Le Petit Prince']);
    });

    it('resetLivres vide la liste après des ajouts', () => {
        ajouterLivre('A');
        ajouterLivre('B');
        resetLivres();

        expect(getLivres()).toEqual([]);
    });

    it('retourne plusieurs livres dans l’ordre d’ajout', () => {
        ajouterLivre('Livre 1');
        ajouterLivre('Livre 2');

        expect(getLivres()).toEqual(['Livre 1', 'Livre 2']);
    });
});
