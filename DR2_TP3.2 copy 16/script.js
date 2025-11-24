let passoCafe = Number(prompt("Vamos fazer um café? "));

switch (passoCafe) {
    case 1:
        alert("1. Você já deve ter os grãos do café e a maquina onde vamos fazer.")
    case 2:
        alert("2. Lave os grãos de café.")
    case 3:
        alert("3. Torrar os grãos na máquina de café.")
    case 4:
        alert("4. Moer os grão de café na máquina")
    case 5:
        alert("5. Coloque a quantidade de pó adequada no filtro de café.")
    case 6:
        alert("6. Encaixe o filtro de café num repositório para receber o café.")
    case 7:
        alert("7. Fever a água.")
    case 8:
        alert("8. Despeje a água fervida sobre o pó no filtro")
    case 9:
        alert("9. Espere o café coar.")
    case 10:
        alert("10. Sirva o café em uma xícara.")
        break;
    default:
        "Tem 10 passos na lista, você não está em nenhum deles."
        break;
}