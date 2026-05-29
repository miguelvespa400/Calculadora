function calcularJuros() {
    let capital = parseFloat(document.getElementById('capital').value);
    let taxa = parseFloat(document.getElementById('taxaJuros').value);
    let meses = parseInt(document.getElementById('meses').value);
    let tipo = document.getElementById('tipoJuros').value;
    
    if (!capital || !taxa || !meses) {
        document.getElementById('resultado').innerHTML = 'Preencha todos os campos!';
        return;
    }
    
    let montante;
    
    if (tipo === 'simples') {
        let juros = capital * (taxa / 100) * meses;
        montante = capital + juros;
    } else {
        montante = capital * Math.pow(1 + (taxa / 100), meses);
    }
    
    document.getElementById('resultado').innerHTML = 'Total: R$ ' + montante.toFixed(2);
}

function limparCampos() {
    document.getElementById('capital').value = '';
    document.getElementById('taxaJuros').value = '';
    document.getElementById('meses').value = '';
    document.getElementById('tipoJuros').value = 'simples';
    document.getElementById('resultado').innerHTML = 'Resultado';
}