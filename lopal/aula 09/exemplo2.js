alert(
    "informe o dia da semana\n" +
    "Domingo\n" +
    "Segunda\n" +
    "Terça\n"
);

let opcao = prompt("Digite o número da opção: ");

switch(opcao.toLowerCase()){
    case "domingo":
        alert("Você escolheu Domingo");
        break;

        case "segunda":
            alert("Você escolheu Segunda")
            break;

            case "terça":
                alert("Você escolheu Terça-feira");
                break;
                default:
                    alert("Opção inválida");
};