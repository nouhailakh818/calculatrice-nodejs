let currentNumber = "0";
let previousNumber = null;
let operator = null;
let shouldReset = false;

// Afficher le nombre
function updateDisplay() {
    document.getElementById("result").textContent = currentNumber;
}

// Ajouter un chiffre
function appendNumber(number) {
    if (shouldReset) {
        currentNumber = "0";
        shouldReset = false;
    }

    if (number === "." && currentNumber.includes(".")) return;

    if (currentNumber === "0" && number !== ".") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }

    updateDisplay();
}

// Choisir une opération
function chooseOperator(selectedOperator) {
    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousNumber = parseFloat(currentNumber);
    operator = selectedOperator;
    shouldReset = true;

    document.getElementById("previous").textContent =
        previousNumber + " " + operator;
}

// Effectuer le calcul
function calculate() {
    if (operator === null || previousNumber === null) return;

    const secondNumber = parseFloat(currentNumber);
    let result;

    switch (operator) {
        case "+":
            result = previousNumber + secondNumber;
            break;

        case "-":
            result = previousNumber - secondNumber;
            break;

        case "*":
            result = previousNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentNumber = "Erreur : division par zéro";
                updateDisplay();
                operator = null;
                previousNumber = null;
                shouldReset = true;
                document.getElementById("previous").textContent = "";
                return;
            }
            result = previousNumber / secondNumber;
            break;
    }

    currentNumber = String(Number(result.toPrecision(12)));
    updateDisplay();

    document.getElementById("previous").textContent =
        previousNumber + " " + operator + " " + secondNumber + " =";

    operator = null;
    previousNumber = null;
    shouldReset = true;
}

// Effacer l'écran
function clearDisplay() {
    currentNumber = "0";
    previousNumber = null;
    operator = null;
    shouldReset = false;

    document.getElementById("previous").textContent = "";
    updateDisplay();
}

// Supprimer le dernier chiffre
function deleteNumber() {
    if (shouldReset || currentNumber.startsWith("Erreur")) {
        currentNumber = "0";
        shouldReset = false;
    } else {
        currentNumber = currentNumber.length > 1
            ? currentNumber.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

// Initialiser l'affichage
updateDisplay();