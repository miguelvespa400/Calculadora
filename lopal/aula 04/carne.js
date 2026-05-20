let peso = Number(prompt("Digite o peso"));
let saco = Number(prompt("quatidade saco"));
const carne = 45;
const carvao = 15;
let valorCarne = peso * carne;
let valorCarvao = saco * carvao;
let valorFinal = valorCarne + valorCarvao;
alert ("o valor final da compra é:  R$" + valorFinal);
