let carne = Number(prompt("Quantidade de Kg de carne"));
let carvao = Number(prompt("Quantidade de Carvão"));

const valor_carne = 45;
const valor_carvao = 15;
let precocarne = carne * valor_carne
let precocarvao = carvao * valor_carvao
let resultado = precocarne + precocarvao

if(resultado > 400 && carvao > 4){
    let desconto = resultado * 0.9
    alert("Você ganhou um ascendedor em gel o valor final da compra é: R$" + desconto)
}else if(resultado > 200 && carvao > 2){
    let desconto = resultado * 0.9
    alert("O valor final da compra é: R$" + desconto)
}else if(resultado > 150 && carne > 3){
    let desconto = resultado * 0.95
    alert("O valor final da compra é: R$" + desconto)
}else{
    alert("O valor final da compra é: R$" + resultado)
}
