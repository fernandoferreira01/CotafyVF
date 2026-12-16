
function formatarBRL(numero) {
    return parseFloat(numero).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

async function consultarHistorico() {

    let moeda = document.getElementById("moedaHistorico").value;
    let resultado = document.getElementById("resultadoHistorico");

    resultado.innerHTML = "Consultando histórico";

    try {

        const resposta = await fetch(`https://economia.awesomeapi.com.br/json/daily/${moeda}-BRL/15`);
        const dados = await resposta.json();

        if (!resposta.ok || dados.length == 0) {
            resultado.innerHTML = "Nenhuma cotação encontrada.";
            return;
        }

        resultado.innerHTML = `
    <table class="table table-striped table-hover text-center">
      <thead>
        <tr>
        <th>Data</th>
        <th>Compra</th>
        <th>Venda</th>
        </tr>
      </thead>

        <tbody id="tabelaHistorico"></tbody>
        </table>
        `;

        let tabela = document.getElementById("tabelaHistorico");
        dados.forEach(function(item) {

            let data;
        if (item.create_date) {
            data = item.create_date.split(" ")[0];
            } else {
            let dataTimestamp = new Date(item.timestamp * 1000);
            data = dataTimestamp.toLocaleDateString("pt-BR");
        }

        if (item.create_date) {let partes = data.split("-");
        data = partes[2] + "/" + partes[1] + "/" + partes[0];
            }
            tabela.innerHTML += `
        <tr>
          <td>${data}</td>
          <td>${formatarBRL(item.bid)}</td>
          <td>${formatarBRL(item.ask)}</td>
        </tr>`;

     });
    } catch (erro) {

        console.log("Erro encontrado:", erro);
    resultado.innerHTML = `<p class="text-danger text-center">Erro ao consultar o histórico.</p>`;

    }
}

window.addEventListener("DOMContentLoaded", function() {

    let botao = document.getElementById("btnHistorico");
    if (botao) {
    botao.addEventListener("click", function() {
    consultarHistorico();
    });
    }

});
