const {
    addition,
    soustraction,
    multiplication,
    division
} = require('../index');

describe('Tests de la calculatrice', () => {

    test('Addition : 5 + 3 = 8', () => {
        expect(addition(5, 3)).toBe(8);
    });

    test('Soustraction : 5 - 3 = 2', () => {
        expect(soustraction(5, 3)).toBe(2);
    });

    test('Multiplication : 5 * 3 = 15', () => {
        expect(multiplication(5, 3)).toBe(15);
    });

    test('Division : 6 / 3 = 2', () => {
        expect(division(6, 3)).toBe(2);
    });

    test('Division par zéro : une erreur doit être déclenchée', () => {
        expect(() => division(5, 0)).toThrow('Division par zéro impossible');
    });

});