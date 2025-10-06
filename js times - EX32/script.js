// Ler o nome de 2 times e o número de gols marcados na partida (para cada time). Escrever o nome
//do vencedor. Caso não haja vencedor deverá ser impressa a palavra EMPATE.

alert("Verificador do time vencedor");

let time1 = prompt("Digite o nome do primeiro time:");
let gols1 = parseInt(prompt("Digite o número de gols marcados pelo time 1: "));
let time2 = prompt("Digite o nome do segundo time:");
let gols2 = parseInt(prompt("Digite o número de gols marcados pelo time 2: "));

if (gols1 > gols2) {
    alert("O vencedor é: " + time1);
}
else if (gols2 > gols1) {
    alert("O vencedor é: " + time2);
}
else {
    alert("EMPATE");
}