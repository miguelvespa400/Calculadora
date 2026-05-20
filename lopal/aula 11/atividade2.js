let nota1 = Number(prompt("Digite a primeira nota"));
let nota2 = Number(prompt("Digite a segunda nota"));


function calcularMedia(a,b){
    return (a + b)/2;
}

let media = calcularMedia(nota1 , nota2);

function verificarAprovacao(a){
    if(media >= 7){
        alert("Aprovado");
    } else if(media >= 5 && media <= 6.9){
        alert("Recuperação")
    }else{
        alert("Reprovado")
    }
}
 verificarAprovacao(media);