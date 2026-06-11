const display = document.getElementById("display");

function add(valor) {
    const operadores = ['+', '-', '*', '/'];
    const ultimo = display.value.slice(-1);


    
    if (display.value === "" && operadores.includes(valor)) {
        return;
    }

    
    if (operadores.includes(valor) && operadores.includes(ultimo)) {
        display.value = display.value.slice(0, -1) + valor;
        return;
    }


    if (valor === '.') {
        const partes = display.value.split(/[+\-*/]/);
        const ultimoNumero = partes[partes.length - 1];

        if (ultimoNumero.includes('.')) {
            return;
        }
    }

    display.value += valor;
}

function limpar() {
    display.value = "";
}

function apagar() {
    display.value = display.value.slice(0, -1);
}

function calcular() {
    try {
        if (display.value === "") return;

        const ultimo = display.value.slice(-1);

        if (['+', '-', '*', '/'].includes(ultimo)) {
            return;
        }

        let expressao = display.value;

        let numeros = expressao.split(/[+\-*/]/).map(Number);
        let operadores = expressao.match(/[+\-*/]/g) || [];


        for (let i = 0; i < operadores.length; i++) {

            if (operadores[i] === '*' || operadores[i] === '/') {

                let resultado;

                if (operadores[i] === '*') {

                    resultado = numeros[i] * numeros[i + 1];

                } else {

                    if (numeros[i + 1] === 0) {
                        display.value = "Erro";
                        return;
                    }

                    resultado = numeros[i] / numeros[i + 1];
                }

                numeros.splice(i, 2, resultado);
                operadores.splice(i, 1);

                i--;
            }
        }

        let resultadoFinal = numeros[0];

        for (let i = 0; i < operadores.length; i++) {

            if (operadores[i] === '+') {
                resultadoFinal += numeros[i + 1];
            } else {
                resultadoFinal -= numeros[i + 1];
            }
        }

        display.value = Number(resultadoFinal.toFixed(10));

    } catch {
        display.value = "Erro";
    }
}

// Teclado
document.addEventListener("keydown", function (e) {

    if ("0123456789+-*/.".includes(e.key)) {
        add(e.key);
    }

    else if (e.key === "Backspace") {
        apagar();
    }

    else if (e.key === "Enter") {
        calcular();
    }

    else if (e.key === "Escape") {
        limpar();
    }
});