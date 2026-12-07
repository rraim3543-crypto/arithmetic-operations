function arithmeticOperations() {

    // Екі санды тексеру
    function checkNumbers(a, b) {
        if (a === null || b === null || a === undefined || b === undefined) {
            return "Error: мәндер бос болмауы керек!";
        }

        if (typeof a !== "number" || typeof b !== "number" ||
            !Number.isFinite(a) || !Number.isFinite(b)) {
            return "Error: тек сандар енгізілуі керек!";
        }

        if (a < 0 || b < 0) {
            return "Error: теріс сандар қабылданбайды!";
        }

        return null;
    }

    function add(a, b) {
        const error = checkNumbers(a, b);
        if (error) return { ok: false, error };

        return { ok: true, value: a + b };
    }

    function subtract(a, b) {
        const error = checkNumbers(a, b);
        if (error) return { ok: false, error };

        return { ok: true, value: a - b };
    }

    function multiply(a, b) {
        const error = checkNumbers(a, b);
        if (error) return { ok: false, error };

        return { ok: true, value: a * b };
    }

    function divide(a, b) {
        const error = checkNumbers(a, b);
        if (error) return { ok: false, error };

        if (b === 0) {
            return {
                ok: false,
                error: "Error: нөлге бөлуге болмайды!"
            };
        }

        return { ok: true, value: a / b };
    }

    return {
        add,
        subtract,
        multiply,
        divide
    };
}

module.exports = arithmeticOperations;


// Тексеру мысалдары
const calculator = arithmeticOperations();

console.log("Қосу:", calculator.add(20, 10));
console.log("Азайту:", calculator.subtract(20, 10));
console.log("Көбейту:", calculator.multiply(20, 10));
console.log("Бөлу:", calculator.divide(20, 10));
console.log("Қате тексеру:", calculator.divide(20, 0));
