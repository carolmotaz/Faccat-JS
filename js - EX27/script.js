alert("Verificar se o número é positivo, negativo ou zero.");

let numero = parseFloat(prompt("Digite um número:"));

if (numero > 0){
    alert("O número é positivo!");
}
else if (numero < 0){
    alert("O número é negativo :(");
}
else{
    alert("O número é zero. 0_0");
}