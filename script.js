const display = document.getElementById("display");

function add(valor){

    const operadores = ['+', '-', '*', '/'];
    const ultimo = display.value.slice(-1);

    //Comando para evitar que o primeiro caractere seja um operador
    if(display.value === "" && operadores.includes(valor)){
        return;
    }

    //Comando para evitar operadores infinitos
    if(operadores.includes(valor) && operadores.includes(ultimo)){
        return;
    }

    //Comando para evitar ponto repetido no mesmo número
    if(valor === '.'){
        const partes = display.value.split(/[+\-*/]/);
        const ultimoNumero = partes[partes.length - 1];

        if(ultimoNumero.includes('.')){
            return;
        }
    }

    display.value += valor;
}

function limpar(){
    display.value = "";
}

function calcular(){
    try{

        const ultimo = display.value.slice(-1);

        // Não calcula se terminar com operador
        if(['+','-','*','/'].includes(ultimo)){
            return;
        }

        display.value = eval(display.value);

    }catch{
        display.value = "Erro";
    }
}

// Teclado
document.addEventListener("keydown", function(e){

    if("0123456789+-*/.".includes(e.key)){
        add(e.key);
    }

    else if(e.key === "Backspace"){
        display.value = display.value.slice(0, -1);
    }

    else if(e.key === "Enter"){
        calcular();
    }

    else if(e.key === "Escape"){
        limpar();
    }
});