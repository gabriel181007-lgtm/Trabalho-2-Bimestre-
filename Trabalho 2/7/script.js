let inputPreco = document.querySelector("#inputPreco");
let inputCodigo = document.querySelector("#inputCodigo");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularPagamento() {

    let preco = Number(inputPreco.value);
    let codigo = Number(inputCodigo.value);

    let valorFinal;
    let condicao;

    if (codigo == 1) {
        valorFinal = preco * 0.90;
        condicao = "À vista em dinheiro ou cheque (10% de desconto)";
    }
    else if (codigo == 2) {
        valorFinal = preco * 0.85;
        condicao = "À vista no cartão (15% de desconto)";
    }
    else if (codigo == 3) {
        valorFinal = preco;
        condicao = "Em duas vezes sem juros";
    }
    else if (codigo == 4) {
        valorFinal = preco * 1.10;
        condicao = "Em duas vezes com 10% de juros";
    }
    else {
        h3Resultado.textContent = "Código inválido!";
        return;
    }

    h3Resultado.innerHTML = `
        Preço original: R$ ${preco.toFixed(2)} <br>
        Condição: ${condicao} <br>
        Valor final: R$ ${valorFinal.toFixed(2)}
    `;
}