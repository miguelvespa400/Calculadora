let numero = Number(prompt("Digite um número, digite 0 quando quiser parar"));
let maior = 0;

while(numero !== 0){
    if(numero > maior){
        maior = numero
    }
    numero = Number(prompt("Digite um número"))
}
alert("O maior número é: " + numero)