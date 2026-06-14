let inputAno = document.querySelector("#inputAno");
let inputValor = document.querySelector("#inputValor");
let btCalcular = document.querySelector("#btCalcular");
let resultado = document.querySelector("#resultado");



function calcular() {

    let ano = Number(inputAno.value);
    let valor = Number(inputValor.value);

    let imposto;

    if (ano < 1990) {
        imposto = valor * 0.01;
    } else {
        imposto = valor * 0.015;
    }

    resultado.textContent =
        "Imposto a pagar: R$ " + imposto.toFixed(2);
}

btCalcular.onclick = calcular;