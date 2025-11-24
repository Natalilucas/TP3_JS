//Grupo - Eleições para Mascote

let totalVotosRoboRat = Number(prompt("Informe a quantidade de votos para o RoboRat: "));
let totalVotosSuperKeyboard = Number(prompt("Informe a quantidade de votos para SuperKeyboard: "));

let total = totalVotosRoboRat + totalVotosSuperKeyboard;

let votosInvalidosRoboRat = Number(prompt("Informe a quatidade de votos inválidos para o RoboRat: "));
let votosInvalidosSuperKeyboard = Number(prompt("Informe a quantidade de votos inválidos para o SuperKeyboard: "));

let calcularPercentagemInvalidosRoboRat = (votosInvalidosRoboRat / totalVotosRoboRat) * 100;
let calcularPercentagemInvalidosSuperKeyboard = (votosInvalidosSuperKeyboard / totalVotosSuperKeyboard) * 100;

let votosvalidosRoborat = totalVotosRoboRat - calcularPercentagemInvalidosRoboRat;
let votosvalidosSuperKeyboard = totalVotosSuperKeyboard - calcularPercentagemInvalidosRoboRat;

let calcularPercentagemValidosRoboRat = (votosvalidosRoborat / totalVotosRoboRat) * 100;
let calcularPercentagemValidosSuperKeyboard = (votosvalidosSuperKeyboard / totalVotosSuperKeyboard) * 100;

let percentagemRoboRat = (totalVotosRoboRat / total) * 100;
let percetagemSuperKeyboard = (totalVotosSuperKeyboard / total) * 100;

let vencedor;

if (percentagemRoboRat > percetagemSuperKeyboard) {
    vencedor = "RoboRat é o ganhador!!";
} else if (percetagemSuperKeyboard > percentagemRoboRat) {
    vencedor = "Superkeyboard é o ganhador!!"
} else {
    vencedor = "Deu empate."
}


alert("Porcentagem de votos para RoboRat " + percentagemRoboRat.toFixed(1) + "%. E porcentagem de SuperKeyboard: " + percetagemSuperKeyboard.toFixed(1) + "% \n" +
    "O percentual de votos RobotRat inválidos é de " + calcularPercentagemInvalidosRoboRat.toFixed(1) + "% \n" +
    "O percentual de votos SuperKeyboard inválidos é de " + calcularPercentagemInvalidosSuperKeyboard.toFixed(1) + "% \n" +
    "Os votos válidos RoboRat: " + votosvalidosRoborat + " representa " + calcularPercentagemValidosRoboRat + "% \n" +
    "Os votos válidos SuperKeyboard: " + votosvalidosSuperKeyboard + " representa " + calcularPercentagemValidosSuperKeyboard + "% \n" +
    vencedor
);

