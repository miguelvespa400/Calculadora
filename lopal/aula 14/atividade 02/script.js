import { temperatura } from "./temperatura.js";

let temp = Number(prompt("Digite a temperatudo em C°: "));

let resultado = temperatura(temp)
alert("A temperatura em Fahrenheit é: "+ resultado)