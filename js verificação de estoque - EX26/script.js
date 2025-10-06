alert("Calcular a quantidade em estoque e verificar se é necessário realizar compras")
let qtdAtual = parseInt(prompt("Digite a quantidade atual em estoque"));
let qtdMax = parseInt(prompt("Digite a quantidade máxima em estoque"));
let qtdMin = parseInt(prompt("Digite a quantidade mínima em estoque")); 

let qtdMedia = Math.floor(qtdMax + qtdMin) /  2;

if (qtdAtual >= qtdMedia){
    alert("Não é necessário fazer a compra!");
}
else{
    alert("É necessario fazer a compra!");
}