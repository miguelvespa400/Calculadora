let idade = Number(prompt("Digite sua idade"));
let carteira = (prompt("você possui carteira de motorista?"));

if(idade >=18 && carteira == "sim"){
    alert("Liberado para dirigir")
}else{
    alert("Você não pode dirigir")
}