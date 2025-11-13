function validarFormulario() {
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const mensagemElement = document.getElementById('mensagem');

    if (nome === '' || cpf === '') {
        mensagemElement.innerText = 'Os campos Nome e CPF são obrigatórios.';
        mensagemElement.style.color = 'red';
        return; 
    }

    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
    if (!cpfRegex.test(cpf)) {
        mensagemElement.innerText = 'CPF inválido! Use o formato 000.000.000-00.';
        mensagemElement.style.color = 'red';
        return; 
    }

    mensagemElement.innerText = 'Cadastro validado com sucesso!';
    mensagemElement.style.color = 'green';
}