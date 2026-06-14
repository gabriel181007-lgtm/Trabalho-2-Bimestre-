let inputLadoX = document.querySelector("#inputLadoX");
let inputLadoY = document.querySelector("#inputLadoY");
let inputLadoZ = document.querySelector("#inputLadoZ");
let btVerificar = document.querySelector("#btVerificar");
let h3Resultado = document.querySelector("#h3Resultado");
let imgTriangulos = document.querySelector("#imgTriangulos");

function verificacao() {

    let ladoX = Number(inputLadoX.value);
    let ladoY = Number(inputLadoY.value);
    let ladoZ = Number(inputLadoZ.value);

    // Verifica se os lados formam um triângulo
    if (
        ladoX < ladoY + ladoZ &&
        ladoY < ladoX + ladoZ &&
        ladoZ < ladoX + ladoY
    ) {

        // Equilátero
        if (ladoX === ladoY && ladoY === ladoZ) {
            h3Resultado.textContent = "Triângulo Equilátero";
            h3Resultado.className = "triangulo";
            imgTriangulos.src = "Imagens/equilatero.webp";
        }

        // Isósceles
        else if (
            ladoX === ladoY ||
            ladoX === ladoZ ||
            ladoY === ladoZ
        ) {
            h3Resultado.textContent = "Triângulo Isósceles";
            h3Resultado.className = "triangulo";
            imgTriangulos.src = "Imagens/isosceles.webp";
        }

        // Escaleno
        else {
            h3Resultado.textContent = "Triângulo Escaleno";
            h3Resultado.className = "triangulo";
            imgTriangulos.src = "Imagens/escaleno.webp";
        }

    }
 
    // Não é um triângulo
    else {
        h3Resultado.textContent = "NÃO É UM TRIÂNGULO!";
        h3Resultado.className = "naoTriangulo";
        imgTriangulos.src = "Imagens/nao.jfif";
    }
}

btVerificar.onclick = function () {
    verificacao();
};