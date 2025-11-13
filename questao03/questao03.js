function cadastrarUsuario() {
    const nome = document.getElementById('nome').value;
    const dataNascimento = document.getElementById('dataNasc').value;
    const rua = document.getElementById('rua').value;
    const numero = document.getElementById('numero').value;
    const cidade = document.getElementById('cidade').value;
    const uf = document.getElementById('uf').value;

    const resultadoElement = document.getElementById('resultado');

    const [ano, mes, dia] = dataNascimento.split('-');
    const dataFormatada = `${dia}/${mes}/${ano}`;

    const fraseResultado = `${nome} nasceu no dia ${dataFormatada} e mora na rua ${rua}, número ${numero}, na cidade ${cidade} do estado ${uf}.`;

    resultadoElement.textContent = fraseResultado;
    resultadoElement.style.color = 'green';
    resultadoElement.style.fontSize = '24px';
}