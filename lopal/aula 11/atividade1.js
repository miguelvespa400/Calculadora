let notafinal = Number(prompt("Digite a nota final"));



function verificarAprovacao(a){
    if(notafinal >= 7){
        alert("Aprovado");
    } else if(notafinal >= 5){
        alert("Recuperação")
    }else{
        alert("Reprovado")
    }
}
 verificarAprovacao(notafinal);