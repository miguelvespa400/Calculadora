let numero = parseInt(prompt("Digite um número par"));

while(numero % 2 !== 0){
   numero = parseInt(prompt("O número verdadeiro não é par. Digite um número par"));
};

alert("Você digitou um número par");