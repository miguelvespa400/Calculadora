let idade = Number(prompt("Digite a sua idade: "));

if(idade <=12){
    alert("Não pode participar")
} else if( idade <=15){
    alert("Participação apenas com responsável")
} else if(idade <=17){
    alert("Participação permitida")
} else{
    alert("Acesso Livre")
}