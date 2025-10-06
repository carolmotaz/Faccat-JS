//  verificar o tipo de triângulo

alert("Verificar tipo de triângulo");

let A = parseFloat(prompt("Digite o valor do lado A:"));
let B = parseFloat(prompt("Digite o valor do lado B:"));
let C = parseFloat(prompt("Digite o valor do lado C:"));

if (A < B + C && B < A + C && C < A + B) {
    if (A == B && B == C) {
        alert("Triângulo Equilátero");
    }
    else if (A == B || A == C || B == C) {
        alert("Triângulo Isósceles");
    }
    else {
        alert("Triângulo Escaleno");
    }
}
else {
    alert("Não é possivel formar um triângulo");
}