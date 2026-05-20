function mostrarMensagem(){
    alert("Bem vindo a Dev Tecnologia!")
}
mostrarMensagem();

function saudacao(nome){
    alert("Óla, " + nome)
}
let nome = prompt("Informe o seu nome: ");
saudacao(nome)

function soma(a,b){
    return a + b;
}
let resultado = soma (10,5);
alert("Resultado: "  + resultado);

let multiplicar = function(a,b){
    return a * b
}

alert(multiplicar(25 , 12));