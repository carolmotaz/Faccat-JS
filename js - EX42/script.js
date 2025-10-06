// Verificar se pode ou nao se aposentar

alert("Verificar aposentadoria");

let codigo = parseInt(prompt("Digite o código do funcionário:"));
let nascimento = parseInt(prompt("Digite o ano de nascimento do funcionário:"));
let anoIngresso = parseInt(prompt("Digite o ano de ingresso na empresa:"));
let anoAtual = parseInt(prompt("Digite o ano atual:"));

let idade = anoAtual - nascimento;
let tempoServico = anoAtual - anoIngresso;

alert("Idade: " + idade);
alert("Tempo de serviço: " + tempoServico); 

if ((idade >= 65) || (tempoServico >= 30) || (idade >= 60 && tempoServico >= 25)){
    alert("Requerer aposentadoria");
}
else {
    alert("Não requerer aposentadoria");
}