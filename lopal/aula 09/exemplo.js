alert(
    "informe o dia da semana\n" +
    "1 - Domingo\n" +
    "2 - Segunda\n" +
    "3 - Terça-feira\n"
);

let opcao = Number(prompt("Digite o número da opção: "));

switch(opcao){
    case 1:
        alert("Você escolheu Domingo");
        break;

        case 2:
            alert("Você escolheu Segunda")
            break;

            case 3:
                alert("Você escolheu Terça-feira");
                break;
                default:
                    alert("Opção inválida");
};