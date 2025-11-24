//Calculo de multa

let pesoPeixe = prompt("Qual a quantidade de pesca de hoje em kg?: ");
estabelecidoPeixe = 50;
multaExcesso = 4.00;
let pesoExcedente = 0;
let totalAPagar = 0;

if(pesoPeixe > estabelecidoPeixe){
     pesoExcedente = pesoPeixe - estabelecidoPeixe  ;
     totalAPagar = pesoExcedente * multaExcesso;
     alert("O excesso de peixes: " + pesoExcedente + ". E o valor da Multa a pagar: R$  " + totalAPagar) 
} else {
    alert("Não há excesso excente. ")
}