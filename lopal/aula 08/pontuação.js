let pontos = Number(prompt("Qual sua pontuação obtida"));

if(pontos <= 100){
    alert("Jogador Iniciante")
} else if(pontos <= 500){
    alert("Jogador Intermediário")
} else if(pontos <=1000){
    alert("Jogador Avançado")
}else{
    alert("Jogador Mestre")
}