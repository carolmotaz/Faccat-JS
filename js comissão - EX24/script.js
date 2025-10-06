alert("Cálculo de comissão");
let salarioFixo = parseFloat(prompt("Digite o salário fixo do vendedor:"));
let valorVenda = parseFloat(prompt("Digite o valor total de vendas:"));

if (valorVenda <= 1500){
    let comissaoFixa = salarioFixo * 0.03;
    let salarioFinal = salarioFixo + comissaoFixa;
    alert("O salário total do vendedor é de R$ " + salarioFinal.toFixed(2));
}
else{
    comissaoFixa = 1500 * 0.03;
    let comissaoExtra = (valorVenda - 1500) * 0.05;
    salarioFinal = salarioFixo + comissaoFixa + comissaoExtra;
    alert("O salário total do vendedor é de R$ " + salarioFinal.toFixed(2));
}