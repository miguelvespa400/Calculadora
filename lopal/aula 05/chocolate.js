let chocolate = Number(prompt("Quantos chocolates você pegou?"))
const preço= 5
let valor = chocolate* preço;

if(chocolate <= 10){
    let desconto = valor * 0.9
    alert("o valor final da sua compra: R$" + desconto)
}
else{
    let desconto2 = valor * 0.8
    alert("O valor final da sua compra: R$" + desconto2)
}