async function loadData() {
    const RESPONSE = await fetch("https://api.tvmaze.com/shows");
    return await RESPONSE.json();
}
async function iniciar() {
    const dados = await loadData();
    let body = document.querySelector("body");

    body.innerHTML = `
    <h1>NETFLIX</h1>
    <input type="text" id="busca" placeholder="Pesquisar...">
    <div id="lista"></div>
    `;

    function mostrar(series) {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    series.forEach(serie => {
    lista.innerHTML += `
    <hr>
    <img src="${serie.image.medium}">
    <ul>
    <li>Nome: ${serie.name}</li>
    <li>Lançamento: ${serie.premiered}</li>
    <li>Gêneros: ${serie.genres}</li>
    </ul>
    ${serie.summary}
    `;
        });
    }
    mostrar(dados.slice(0, 10));
    document.getElementById("busca").oninput = function() {
    let texto = this.value.toLowerCase();
    let resultado = dados.filter(s => s.name.toLowerCase().includes(texto));
    mostrar(resultado);
    };
}

iniciar();
