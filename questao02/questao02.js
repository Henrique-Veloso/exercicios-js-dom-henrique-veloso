function mudarForma() {
    const forma = document.getElementById("forma");
    const botao = document.getElementById("btn-forma");

    if (forma.style.borderRadius !== "50%") {
        forma.style.borderRadius = "50%";
        botao.innerText = "Mudar forma";
    } else {
        forma.style.borderRadius = "0%";
        botao.innerText = "Retornar forma original";
    }
}

document.getElementById("btn-forma").addEventListener("click", mudarForma);