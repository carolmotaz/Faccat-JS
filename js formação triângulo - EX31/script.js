// Ler 3 valores (A, B e C) representando as medidas dos lados de um triângulo e escrever se formam
//ou não um triângulo. OBS: para formar um triângulo, o valor de cada lado deve ser menor que a soma

alert("Verificador de Triângulo");

let a = parseFloat(prompt("Digite o valor do lado A:"));
let b = parseFloat(prompt("Digite o valor do lado B:"));
let c = parseFloat(prompt("Digite o valor do lado C:"));

if (a < b + c && b < a + c && c < a + b) {
    alert("Os valores formam um triângulo.");
}
else {
    alert("Os valores não formam um triângulo.");
}