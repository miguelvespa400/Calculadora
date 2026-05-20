let numero = Number(prompt("Digite o preço do primeiro produto"));
let numero2 = Number(prompt("Digite o preço do segundo produto"));
let operacao = prompt("Qual operação você deseja operar");

switch(operacao){
    case "+":
        let soma = (numero + numero2);
        alert("O valor é: R$" + soma)
    break;
    case "-":
        let subtracao = (numero - numero2);
        alert("O valor é: R$" + subtracao);
        break;
        case "*":
            let multi = (numero * numero2);
            alert("O valor é: R$" + multi);
            break;
            case "/":
                
                alert("o valor é: R$" + divi);
                if(numero2 == 0){
                       alert("operação invalida!");
                }
                else{
                    let divi = (numero / numero2);
                    alert("O resultado é: R$" + divi)
                };
                 
}; 