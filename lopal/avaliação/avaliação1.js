alert(
    "admim\n" +
    "gestor\n" +
    "master\n"
)
let usuario = prompt("Digite seu usuário");
let senha = Number(prompt("Digite sua senha"));
if(usuario === "gestor" || "master" && senha === "4567"){
    alert("Acesso total")
}else if(usuario === "admim" && senha === "1234"){
    alert("Acesso permitido")
} else if(usuario === "admim" && senha != "1234"){
    alert("Senha incorreta")
}else{
    alert("usuário invalido")
};
