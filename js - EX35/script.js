let precGasolina = 3.3;
let precAlcool = 2.9;
let tipoCombustivel;

alert("Calculadora de combustivel");

while (tipoCombustivel != 'A' & tipoCombustivel != 'G') {
    tipoCombustivel = prompt("Digite o tipo de combustivel (A-álcool, G-gasolina):").toUpperCase();
    if (tipoCombustivel != 'A' & tipoCombustivel != 'G') {
        alert("Tipo de combustivel inválido. Tente novamente.");
    }
}

let litros = parseFloat(prompt("Digite a quantidade de litros:"));

if (tipoCombustivel == 'A' & litros <= 20){
    var total = (litros * precAlcool) * 0.97;
}
else if (tipoCombustivel == 'A' & litros > 20){
    var total = (litros * precAlcool) * 0.95;
}
else if (tipoCombustivel == 'G' & litros <= 20){
    var total = (litros * precGasolina) * 0.96;
}
else {
    var total = (litros * precGasolina) * 0.94;
}

alert("O valor total é R$: " + total.toFixed(2));