// Ler dois valores e imprimir uma mensagem indicando se são iguais, maiores ou menores

alert("Verificador de Números Iguais ou Diferentes");

let num1 = parseInt(prompt("Digite o primeiro número:"));
let num2 = parseInt(prompt("Digite o segundo número:"));

if (num1 > num2) {
    alert("O primeiro número é maior que o segundo.");
}
else if (num1 < num2) {
    alert("O primeiro número é menor que o segundo.");
}
else {
    alert("Os dois números são iguais.");
}