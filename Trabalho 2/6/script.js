let inputCodigo = document.querySelector("#inputCodigo");
let inputQuantidade = document.querySelector("#inputQuantidade");
let h3Resultado = document.querySelector("#h3Resultado");

function calcularPedido(){

    let codigo = Number(inputCodigo.value);
    let quantidade = Number(inputQuantidade.value);

    let produto;
    let preco;

    if(codigo == 100){
        produto = "Cachorro Quente";
        preco = 11;
    }
    else if(codigo == 101){
        produto = "Bauru";
        preco = 8.50;
    }
    else if(codigo == 102){
        produto = "Misto Quente";
        preco = 8;
    }
    else if(codigo == 103){
        produto = "Hambúrguer";
        preco = 9;
    }
    else if(codigo == 104){
        produto = "Cheeseburger";
        preco = 10;
    }
    else if(codigo == 105){
        produto = "Refrigerante";
        preco = 4.50;
    }
    else{
        h3Resultado.textContent = "Código inválido!";
        return;
    }

    let total = preco * quantidade;

    h3Resultado.innerHTML =
    `
    Produto: ${produto} <br>
    Quantidade: ${quantidade} <br>
    Total a pagar: R$ ${total.toFixed(2)}
    `;
}