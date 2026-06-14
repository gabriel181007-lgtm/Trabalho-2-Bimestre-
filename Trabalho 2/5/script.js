let inputSaldo = document.querySelector("#inputSaldo");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularCredito() {

    let saldo = Number(inputSaldo.value);

    let percentual = 0;

    if (saldo >= 0 && saldo <= 200) {
        percentual = 0;
    }
    else if (saldo <= 400) {
        percentual = 0.20;
    }
    else if (saldo <= 600) {
        percentual = 0.30;
    }
    else {
        percentual = 0.40;
    }

    let credito = saldo * percentual;

    h3Resultado.innerHTML =
    `
    Saldo Médio: R$ ${saldo.toFixed(2)} <br>
    Crédito: R$ ${credito.toFixed(2)}
    `;
}