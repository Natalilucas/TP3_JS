//Grupo - Calculo IMC

let altura = parseFloat(prompt("Qual a altura? "));

let peso = prompt("Qual o peso? ");

const calculoImc = peso / (altura * altura);

const imc = calculoImc.toFixed(2);

if (imc < 18.5) {
    alert("Seu imc é " + imc + ". Abaixo do peso normal");
} else if (imc >= 18.5 && imc < 24.9) {
    alert("Seu imc é " + imc + ". Peso normal");
} else if (imc > 25.0 && imc < 29.9) {
    alert("Seu imc é " + imc + ". Excesso de peso");
} else if (imc > 30.0 && imc < 34.9) {
    alert("Seu imc é " + imc + ". Obesidade classe I");
} else if (imc > 35.0 && imc < 39.9) {
    alert("Seu imc é " + imc + ". Obesidade classe II");
} else if (imc >= 40.0) {
    alert("Seu imc é " + imc + ". Obesidade classe III");
}
