let inputPeso = document.querySelector("#inputPeso");
let inputAltura = document.querySelector("#inputAltura");
let h3Resultado = document.querySelector("#h3Resultado");


function resultadoiMC() {
    let peso = Number(inputPeso.value);
    let altura = Number(inputAltura.value);

    let imc = peso / (altura * altura);


    let classificacao;

    if (imc < 18.5) {
       h3Resultado.textContent ="Abaixo do peso"
    }

    else if (imc < 25) {
       classificacao = "Peso ideal!"
    }

    else if (imc < 30) {
        classificao = "Sobrepeso"
    }

    else if (imc < 35){
        classificao = "Obesidade grau 1"
    }

    else if (imc< 40){
        classificao = "Obesidade grau 2"
    }

    else {
        classificacao = "Obesidade grau 3"
    }
    h3Resultado.textContent=
       `IMC: ${imc.toFixed(2)} - ${classificacao}`;
}

calcular.onclick = function () {
    resultadoiMC();
}