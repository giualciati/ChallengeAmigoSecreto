let lista = [];

function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Adicione um nome!");
        return;
    }

    
    lista.push(nome);

    atualizarLista();

    input.value = "";
    input.focus();
}

function atualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    lista.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}


function sortearAmigo() {
    if (lista.length === 0) {
        alert("Adicione um nome!");
        return;
    }

    const indice = Math.floor(Math.random() * lista.length);
    const sorteado = lista[indice];
    const ulResultado = document.getElementById("resultado");
    ulResultado.innerHTML = `<li> O seu amigo sorteado é: <strong>${sorteado}</strong></li>`;
}

document.getElementById("amigo").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); 
        adicionarAmigo();
    }
});