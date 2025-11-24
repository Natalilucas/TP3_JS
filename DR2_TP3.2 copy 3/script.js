//Encontrando o maior número:

let maior = 0;
let menor = 0;
let num1 = parseInt(prompt("Digite o número 1: "));
let num2 = parseInt(prompt("Digite o número 2: "));
let num3 = parseInt(prompt("Digite o número 3: "));

maior = num1;
menor = num1;
if (num2 > maior) {
    maior = num2;
} else if (num3 > maior) {
    maior = num3;
} else if(num2 < menor){
    menor = num2;
} 
//completar

alert("maior " + maior + " e menor: " + menor);