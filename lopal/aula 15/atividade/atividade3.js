let senha = Number(prompt("Digite sua senha"));
let confirmacao = Number(prompt("Confirme sua senha"))

while(confirmacao !== senha){
    confirmacao = Number(prompt("Sua senha não está correta"));
}
alert(senha)