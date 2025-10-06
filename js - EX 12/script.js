alert("Converter fahrenheit para celsius");

let fahrnheit = parseFloat(prompt("Digite a temperatura em Fahrenheit:"));
let celsius = (5 * (fahrnheit - 32)) / 9;
alert("A temperatura em Celsius é " + celsius.toFixed(2) + "°C");