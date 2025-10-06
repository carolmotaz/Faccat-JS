alert("Verificar saldo da conta");

let saldoAtual = parseFloat(prompt("Digite o saldo atual da conta"));
let debito = parseFloat(prompt("Digite o valor do débito"));
let credito = parseFloat(prompt("Digite o valor do crédito"));

let saldoFinal = saldoAtual - debito + credito;

if (saldoFinal >= 0){
    alert("Saldo positivo de R$ " + saldoFinal.toFixed(2));
}
else{
    alert("Saldo negativo de R$ " + saldoFinal.toFixed(2));
}   