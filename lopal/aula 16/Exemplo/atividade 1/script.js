let combustivel;

do{
    combustivel = Number(prompt("Digite a quantidade de combustivel"));
    if(combustivel < 100){
    let falta = 100 - combustivel;
    alert("Está faltando " + falta + " litros para decolar");
    }else{
         alert("Pronto pra decolar")
    }
}while(combustivel <= 100);
   

