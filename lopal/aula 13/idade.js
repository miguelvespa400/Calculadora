function exibirMensagem(){
    let idade = Number (document.getElementById("idade").value)
    let nome = document.getElementById("nome").value
    if(idade >= 18){
        resultado.innerText = " Olá, Você é Maior de idade "+ nome
    }else{
        resultado.innerText = " Olá, Você é Menor de idade "+ nome
    }
}