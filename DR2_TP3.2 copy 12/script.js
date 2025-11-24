//Grupo - Cálculo Descontos

//gestante 20% desconto A
//aposentados 15% desconto B
// pensionistas 10% desconto C
// >= R$80,00
// gestante 15% desconto A
//aposentados 10% desconto B
// pensionistas 5% desconto C
// < R$80,00

let valorCompra = parseFloat(prompt("qual o valor da compra? "));

let comprador = prompt("Qual o comprador - A - Gestante | B- Aposentado | C - Pensionista").toUpperCase();

let valorCompraDesconto = 0;

if (valorCompra >= 80) {
    if (comprador == "A") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.20);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    } else if (comprador == "B") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.15);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    }
    else if (comprador == "C") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.10);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    } else {
        alert("Não identificado o comprador!")
    }
} else if (valorCompra < 80) {
    if (comprador == "A") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.15);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    } else if (comprador == "B") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.10);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    }
    else if (comprador == "C") {
        valorCompraDesconto = valorCompra - (valorCompra * 0.05);
        alert("O valor da compra para este cliente: " + comprador + " é de R$" + valorCompraDesconto);
    } else {
        alert("Não identificado o comprador!")
    }
}