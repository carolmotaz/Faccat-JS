alert("Valor do salario baseado na quantidade de carros vendidos e comissao de 5% por carro");

let salario = parseFloat(prompt("Digite o salário fixo do vendedor:"));
let qtd_vendas = parseInt(prompt("Digite a quantidade de carros vendidos:"));
let valor_vendas = parseFloat(prompt("Digite o valor total das vendas:"));

let comissao = qtd_vendas * 0.05 * valor_vendas;
let salarioFinal = salario + comissao;

alert("O valor da comissão é R$ " + comissao.toFixed(2) + " e o salário final é R$ " + salarioFinal.toFixed(2));