const express = require('express');

const app = express();
const port = 3000;

// Importation des fonctions de la calculatrice
const calculatrice = require('./index');

// Autoriser la réception des données JSON
app.use(express.static('public'));

// Route d'addition
app.get('/addition/:a/:b', (req, res) => {
    const resultat = calculatrice.addition(
        Number(req.params.a),
        Number(req.params.b)
    );
    res.json({ resultat });
});

// Route de soustraction
app.get('/soustraction/:a/:b', (req, res) => {
    const resultat = calculatrice.soustraction(
        Number(req.params.a),
        Number(req.params.b)
    );
    res.json({ resultat });
});

// Route de multiplication
app.get('/multiplication/:a/:b', (req, res) => {
    const resultat = calculatrice.multiplication(
        Number(req.params.a),
        Number(req.params.b)
    );
    res.json({ resultat });
});

// Route de division
app.get('/division/:a/:b', (req, res) => {
    try {
        const resultat = calculatrice.division(
            Number(req.params.a),
            Number(req.params.b)
        );
        res.json({ resultat });
    } catch (error) {
        res.status(400).json({ erreur: error.message });
    }
});

// Démarrage du serveur
app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});