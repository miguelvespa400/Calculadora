alert(
    "Informe a cor\n" +
    "Vermelho\n" +
    "Amarelo\n" +
    "Verde\n"
);
let cor = prompt("Digite a cor escolhida");

switch(cor.toLowerCase()){
    case "vermelho":
        alert("Pare!");
        break;
    case "amarelo":
         alert("Atenção!");
        break;
    case "verde":
            alert("Siga!");
            break;
    default:
         alert("Selecione uma cor");
}