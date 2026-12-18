let vetor = [];

let campoItem = document.getElementById("campoItem");
let mensagem = document.getElementById("mensagem");
let corpoTabela = document.getElementById("corpoTabela");

function adicionarItem() {
    let item = campoItem.value;

    if (item.trim() === "") {
        mensagem.textContent = "Nome inválido para ser adicionado como item.";
        return;
    }

    vetor.push(item.trim());
    campoItem.value = "";
    mensagem.textContent = "Item adicionado!";
    lerVetor();
}

function lerVetor() {
    corpoTabela.innerHTML = "";

    for (let i = 0; i < vetor.length; i++) {
        let linha = corpoTabela.insertRow();
        linha.insertCell().textContent = i + 1;
        linha.insertCell().textContent = vetor[i];

        let botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.onclick = function() {
            atualizarVetor(i);
        };

        let botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        botaoRemover.onclick = function() {
            deletarItemVetor(i);
        };

        linha.insertCell().append(botaoEditar, botaoRemover);
    }
}

function atualizarVetor(posicao) {
    let novoItem = prompt("Digite o novo nome do item:", vetor[posicao]);

    if (novoItem === null) {
        return;
    }

    if (novoItem.trim() === "") {
        mensagem.textContent = "Nome inválido!";
        return;
    }

    vetor[posicao] = novoItem.trim();
    mensagem.textContent = "Item atualizado!";
    lerVetor();
}

function deletarItemVetor(posicao) {
    if (vetor.length === 0) {
        mensagem.textContent = "O vetor está vazio, não há itens cadastrados.";
        return;
    }

    vetor.splice(posicao, 1);
    mensagem.textContent = "Item removido com sucesso!";
    lerVetor();
}

document.getElementById("formItem").onsubmit = function(event) {
    event.preventDefault();
    adicionarItem();
};

document.getElementById("botaoPrimeiro").onclick = function() {
    deletarItemVetor(0);
};

document.getElementById("botaoUltimo").onclick = function() {
    deletarItemVetor(vetor.length - 1);
};
