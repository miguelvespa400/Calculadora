let sabor;

do{
    sabor = prompt("Digite o sabor desejado\n"+
        "- Cola\n" +
        "-Laranja\n" +
        "Uva\n"
    )
    if( sabor !== "Cola" &&
         sabor !== "Laranja" &&
         sabor !== "Uva"){
      alert("Sabor invalido")}  
         
  
        
}while(sabor !== "cola" &&
         sabor !== "Laranja" &&
         sabor !== "Uva")

         alert("Otima escolha, aguarde para receber o seu refri")
         