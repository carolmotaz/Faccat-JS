alert("Cálculo de salário: horas extras");

let horasTrabalhadas = parseFloat(prompt("Digite a quantidade de horas trabalhadas no mês:"));
let valorHora = parseFloat(prompt("Digite o valor da hora trabalhada:"));


if (horasTrabalhadas > 160){
    horaExtra = (horasTrabalhadas - 160) * valorHora + (valorHora * 0.5);
    salario = (160 * valorHora) + horaExtra;
}
else{
    salario = horasTrabalhadas * valorHora;
}

alert("O salário do funcionário é de R$ " + salario.toFixed(2));