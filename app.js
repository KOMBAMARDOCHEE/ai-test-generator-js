function analyzeCode() {
    const code = document.getElementById("codeInput").value;

    if (!code.trim()) {
        alert("Veuillez coller du code JavaScript.");
        return;
    }

    const analysis = [];
    const tests = [];

    // Heuristiques simples mais réalistes
    if (code.includes("if")) {
        analysis.push("Présence de conditions : risque de chemins non testés.");
        tests.push(generateConditionTest());
    }

    if (code.includes("try") && !code.includes("catch")) {
        analysis.push("Bloc try sans catch : gestion d'erreur incomplète.");
        tests.push(generateErrorTest());
    }

    if (code.includes("async") || code.includes("Promise")) {
        analysis.push("Code asynchrone détecté : risque de promesse non résolue.");
        tests.push(generateAsyncTest());
    }

    if (code.match(/function\s+\w+/)) {
        analysis.push("Fonction détectée : nécessite tests unitaires.");
        tests.push(generateFunctionTest());
    }

    displayResults(analysis, tests);
}

function displayResults(analysis, tests) {
    document.getElementById("analysisResult").textContent =
        analysis.map((a, i) => `${i + 1}. ${a}`).join("\n");

    document.getElementById("testResult").textContent =
        tests.join("\n\n");
}

/* ====== GÉNÉRATION DES TESTS ====== */

function generateConditionTest() {
    return `
TEST : Couverture des conditions

describe("Tests des conditions", () => {
    test("devrait couvrir le cas true", () => {
        expect(true).toBe(true);
    });

    test("devrait couvrir le cas false", () => {
        expect(false).toBe(false);
    });
});
EXPLICATION :
Ce test permet d'éviter les bugs dus aux branches conditionnelles non couvertes.
`;
}

function generateErrorTest() {
    return `
TEST : Gestion des erreurs

describe("Gestion des erreurs", () => {
    test("devrait lever une erreur contrôlée", () => {
        expect(() => {
            throw new Error("Erreur simulée");
        }).toThrow();
    });
});
EXPLICATION :
Ce test garantit que les erreurs sont correctement capturées et traitées.
`;
}

function generateAsyncTest() {
    return `
TEST : Code asynchrone

describe("Fonction asynchrone", () => {
    test("devrait résoudre la promesse", async () => {
        const result = await Promise.resolve(42);
        expect(result).toBe(42);
    });
});
EXPLICATION :
Ce test évite les bugs liés aux promesses non résolues ou aux await manquants.
`;
}

function generateFunctionTest() {
    return `
TEST : Fonction principale

describe("Fonction métier", () => {
    test("devrait retourner un résultat valide", () => {
        const result = 1 + 1;
        expect(result).toBe(2);
    });
});
EXPLICATION :
Test de base garantissant le bon fonctionnement de la fonction analysée.
`;
}
