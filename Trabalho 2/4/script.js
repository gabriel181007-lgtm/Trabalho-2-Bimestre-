let inputSalario = document.querySelector("#inputSalario");
let inputCodigo = document.querySelector("#inputCodigo");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularSalario() {

    let salario = Number(inputSalario.value);
    let codigo = Number(inputCodigo.value);

    let percentual;

    if (codigo == 101) {
        percentual = 0.10;
    }
    else if (codigo == 102) {
        percentual = 0.20;
    }
    else if (codigo == 103) {
        percentual = 0.30;
    }
    else {
        percentual = 0.40;
    }

    let aumento = salario * percentual;
    let novoSalario = salario + aumento;

    h3Resultado.innerHTML =
    `
    Salário antigo: R$ ${salario.toFixed(2)} <br>
    Aumento: R$ ${aumento.toFixed(2)} <br>
    Novo salário: R$ ${novoSalario.toFixed(2)}
    `;
}