// Escreva um algoritmo para ler a quantidade (em Kg) de
// morangos e a quantidade (em Kg) de maças adquiridas e escreva o valor a ser pago pelo cliente

let kgMorango = parseFloat(prompt("Digite a quantidade (em Kg) de morangos:"));
let kgMaca = parseFloat(prompt("Digite a quantidade (em Kg) de maçãs:"));

let precoMorango;
let precoMaca;
let totalKg;
let totalCompra;
let desconto;
let valorFinal;

if (kgMorango <= 5) {
    precoMorango = 2.5;
}
else {
    precoMorango = 2.2;
}

if (kgMaca <= 5) {
    precoMaca = 1.8;
}
else {
    precoMaca = 1.5;
}

totalKg = kgMorango + kgMaca;
totalCompra = (kgMorango * precoMorango) + (kgMaca * precoMaca);

if (totalKg > 8 || totalCompra > 25) {
    desconto = totalCompra * 0.1;
}

valorFinal = totalCompra - (desconto);

alert("O valor total da compra é R$ " + totalCompra.toFixed(2)); 
alert("O valor do desconto aplicado é de: R$ " + desconto.toFixed(2));
alert("O valor final a ser pago é R$ " + valorFinal.toFixed(2));