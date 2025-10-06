// calcular o valor do desconto baseado na quantidade comprada

let nome = prompt("Digite o nome do produto:");
let precoUnitario = parseFloat(prompt("Digite o preço do produto:"));
let quantidade = parseInt(prompt("Digite a quantidade comprada:"));

let desconto;

total = precoUnitario * quantidade;

if (quantidade <= 5) {
    desconto = total * 0.02;
}
else if (quantidade > 5 && quantidade <= 10) {
    desconto = total * 0.03;
}
else {
    desconto = total * 0.05;
}

let totalPagar = total - desconto;

alert("O total da compra é R$ " + total.toFixed(2));
alert("O valor do desconto é R$ " + desconto.toFixed(2));
alert("O valor final a ser pago é R$ " + totalPagar.toFixed(2));  