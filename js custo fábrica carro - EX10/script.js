alert("Calculo valor do custo de fabrica do carro");

let valorCarro = parseFloat(prompt("Digite o valor do carro:"));
let custoFabrica = valorCarro * 0.27;
let distribuidor = valorCarro * 0.28;
let impostos = valorCarro * 0.45;

alert("O valor do carro corresponde a:" + "\n 27% de custo de fábrica: R$ " + custoFabrica.toFixed(2) + "\n 28% de custo do distribuidor: R$ " + distribuidor.toFixed(2) + "\n 45% de impostos: R$ " + impostos.toFixed(2));