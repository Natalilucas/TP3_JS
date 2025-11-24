//convertendo horas para segundo

let horas = prompt("Informe um número de horas para ser convertido: ");

function horasParaSegundos(horas){
    return horas = (horas * 60) * 60;
}

let resultado = horasParaSegundos(horas);
alert("Os segundos convertidos: " + resultado);

const resA = horasParaSegundos(1);
console.log(resA);

const resB = horasParaSegundos(24);
console.log(resB);