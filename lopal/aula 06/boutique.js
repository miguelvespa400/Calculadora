let valor = Number(prompt("Digite o valor da compra"));
let vip = Number(prompt("Digite 1 se for vip e 2 se não for"));

if(vip == 1){
    let desconto_vip = valor * 0.9;
    alert("O valor final da compra é: " + desconto_vip);
} else if (vip == 2){
    let desconto = valor * 0.95;
    alert("o valor final da sua compra é: " + desconto)
}