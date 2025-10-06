// calcular area do hexagono

let lado = parseFloat(prompt("Digite o valor do lado do hexágono:"));

let area = (3 * Math.sqrt(3) * Math.pow(lado, 2)) / 2;
alert("A área do hexágono é: " + area.toFixed(2));