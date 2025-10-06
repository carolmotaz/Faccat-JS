alert("Calculo de  Reajuste Salarial");

let salario = parseFloat(prompt("Digite o salário do funcionário:"));
let percentual = parseFloat(prompt("Digite o percentual de reajuste:"));
let valorReajuste = (salario * percentual) / 100;
let novoSalario = salario + valorReajuste;

alert("O valor do reajuste é R$ " + valorReajuste.toFixed(2) + " e o novo salário é R$ " + novoSalario.toFixed(2));