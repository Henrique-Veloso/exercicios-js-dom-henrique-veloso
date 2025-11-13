function inserirTitulo() {
    const titulo = document.getElementById("titulo");
    const inputTitulo = document.getElementById("txt-titulo");
    
    titulo.innerText = inputTitulo.value;
    titulo.style.color = "blue";
}

const botaoAtualizar = document.getElementById("btn-atualizar");
botaoAtualizar.addEventListener("click", inserirTitulo);
