// Calcule e escreva a soma das idades do homem mais velho com a mulher mais nova, e o produto das idades do
// homem mais novo com a mulher mais velha.

let idadeH1 = parseInt(prompt("Digite a idade do primeiro homem:"));
let idadeH2 = parseInt(prompt("Digite a idade do segundo homem:"));
let idadeM1 = parseInt(prompt("Digite a idade da primeira mulher:"));
let idadeM2 = parseInt(prompt("Digite a idade da segunda mulher:"));

let homemMaisVelho = Math.max(idadeH1, idadeH2);
// math.max é um metodo do js que retorna o maior valor entre os parametros passados
let homemMaisNovo = Math.min(idadeH1, idadeH2);
// math.min é um metodo do js que retorna o menor valor entre os parametros passados
let mulherMaisVelha = Math.max(idadeM1, idadeM2);
let mulherMaisNova = Math.min(idadeM1, idadeM2);

let soma = homemMaisVelho + mulherMaisNova;
let produto = homemMaisNovo * mulherMaisVelha;

alert("A soma das idades do homem mais velho com a mulher mais nova é: " + soma);
alert("O produto das idades do homem mais novo com a mulher mais velha é: " + produto);