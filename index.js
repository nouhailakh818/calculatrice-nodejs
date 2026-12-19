// Fonction d'addition
function addition(a, b) {
    return a + b;
}

// Fonction de soustraction
function soustraction(a, b) {
    return a - b;
}

// Fonction de multiplication
function multiplication(a, b) {
    return a * b;
}

// Fonction de division
function division(a, b) {
    if (b === 0) {
        throw new Error("Division par zéro impossible");
    }
    return a / b;
}

// Exportation des fonctions
module.exports = {
    addition,
    soustraction,
    multiplication,
    division
};
// Test de l'automatisation CI/CD avec GitHub Webhook