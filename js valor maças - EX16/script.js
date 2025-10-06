alert("Cálculo valor de maçãs");

let qtdMacas = parseInt(prompt("Quantas maçãs você comprou?"));
let valorFinal = 0;

if (qtdMacas < 12) {
    valorFinal = qtdMacas * 1.3;  // R$ 1,30 por maçã
} else {
    valorFinal = qtdMacas * 1.0;  // R$ 1,00 por maçã
}

alert("O valor final é: R$ " + valorFinal.toFixed(2));