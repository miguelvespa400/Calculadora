let altura = Number(prompt("Digite sua altura:"));
let peso = Number(prompt("Digite seu peso"))

import { calcularIMC } from "./imc.js";

let resultado = calcularIMC(peso, altura)
alert("Seu IMC é: " + resultado)