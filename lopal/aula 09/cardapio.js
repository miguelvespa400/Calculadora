alert(
    "Bem Vindo ao Restaurante Delícias do Sabor\n" +
    "Cardápio:\n" +
    "1 - Filé Mignon - R$35:00\n" + 
    "2 - Risoto de Camarão - R$45,00\n" +
    "3 - Frango a Parmegiana - R$30,00\n" +
    "4 - Salada Caesar - R$20,00\n"
);
let pedido = Number(prompt("Digite o número do prato desejado"));
switch(pedido){
    case 1:
        alert("Você escolheu Filé Mignon. Valor: R$35,00");
        break;
    case 2:
        alert("Você escolheu Risoto de Camarão. Valor: R$45,00");
        break;
    case 3:
        alert("Você escolheu Frango a Parmegiana. Valor: R$30,00");
        break;
    case 4:
        alert("Você escolheu Salada Ceasar");
        break;
    default:
        alert("Escolha algum prato do Cardápio");                
};