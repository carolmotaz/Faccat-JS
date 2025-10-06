// media aproveitamento

alert("Nota aproveitamento");

let n1 = parseFloat(prompt("Digite a nota da primeira verificação:"));
let n2 = parseFloat(prompt("Digite a nota da segunda  verificação:"));
let n3 = parseFloat(prompt("Digite a nota da terceira verificação:"));

let mediaExercicios = parseFloat(prompt("Digite a média dos exercícios:"));

let mediaAproveitamento = (n1 + (n2 * 2) + (n3 * 3) + mediaExercicios) / 7;

alert("A média de aproveitamento é: " + mediaAproveitamento.toFixed(2));

if (mediaAproveitamento >= 9) {
    alert("Conceito A");
}
else if (mediaAproveitamento >= 7.5 && mediaAproveitamento < 9) {
    alert("Conceito B");
}
else if (mediaAproveitamento >= 6 && mediaAproveitamento < 7.5) {
    alert("Conceito C");
}
else{
    alert("Conceito D");
}