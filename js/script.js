
function formatarBRL(numero, maxCasas = 2) {
    return numero.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        minimumFractionDigits: 2,
        maximumFractionDigits: maxCasas
    });
}

function obterTaxaIOF(pagamento) {
    if (pagamento == "dinheiro") {
        return 0.011;
    } else {
        return 0.035;
    }
}

function mostrarResultados(cotacao, convertido, imposto, total) {
    document.getElementById("cotacao").innerHTML = "Cotação: " + formatarBRL(cotacao, 4);
    document.getElementById("valorConvertido").innerHTML = "Valor convertido: " + formatarBRL(convertido);
    document.getElementById("valorIOF").innerHTML = "IOF: " + formatarBRL(imposto);
    document.getElementById("valorTotal").innerHTML = "Total: " + formatarBRL(total);
    document.getElementById("resultado").classList.remove("d-none");
}

async function calcularValor() {
    document.getElementById("resultado").classList.add("d-none");

    let valorTexto = document.getElementById("moedaestrangeira").value.trim();
    valorTexto = valorTexto.replace(",", ".");
    let moeda = document.getElementById("moedaDestino").value;
    let pagamento = document.getElementById("formaPagamento").value;
    let valor = parseFloat(valorTexto);

    if (valorTexto == "" || moeda == "" || pagamento == "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    try {
        const resposta = await fetch(`https://economia.awesomeapi.com.br/json/last/${moeda}-BRL`);
        const dados = await resposta.json();
        let oi = dados[moeda + "BRL"];

        if (!oi || !oi.ask) {
            alert("Moeda não encontrada!");
            return;
        }

        let cotacao = parseFloat(oi.ask);
        let convertido = valor * cotacao;
        let taxa = obterTaxaIOF(pagamento);
        let imposto = convertido * taxa;
        let total = convertido + imposto;

        mostrarResultados(cotacao, convertido, imposto, total);

    } catch (erro) {
        alert("Não foi possível consultar a cotação. Tente novamente.");
    }
}

window.addEventListener("DOMContentLoaded", function () {
    let botao = document.getElementById("btncalcular");

    if (botao) {
        botao.addEventListener("click", function () {
            calcularValor();
        });
    }
});
