let ano = 2025
let nascimento = parseInt(prompt("Digite o ano de seu nascimento: "))

if ( ano - nascimento >= 16 ){
    alert("Você pode votar esse ano")
}
else{
    alert("Você ainda não pode votar esse ano")
}