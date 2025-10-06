alert("Eleições - Porcentagem de votos");

let votosValidos = parseInt(prompt("Digite o total de votos válidos:"));
let votosBrancos = parseInt(prompt("Digite o total de votos brancos:"));
let votosNulos = parseInt(prompt("Digite o total de votos nulos:"));
let totalVotos = votosBrancos + votosNulos + votosValidos;

let percBrancos = (votosBrancos / totalVotos) * 100;
let percNulos = (votosNulos / totalVotos) * 100;
let percValidos = (votosValidos / totalVotos) * 100;

alert("A votação teve " + totalVotos + " votos no total, sendo : \n" + percBrancos.toFixed(2) + "% votos brancos \n" + percNulos.toFixed(2) + "% votos nulos \n" + percValidos.toFixed(2) + "% votos válidos");