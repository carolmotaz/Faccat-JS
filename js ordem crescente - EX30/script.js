alert("Ler 3 valores (considere que não serão informados valores iguais) e escrevê-los em ordem crescente.");

let numeros = new Array(3);

for (let i = 0; i < 3; i++) {
    numeros[i] = parseInt(prompt("Digite um valor:"))
}


for (let i = 0; i < numeros.length - 1 ; i++) {
    for (let j = i+1 ; j < numeros.length; j++){
        if (numeros[i] > numeros[j]) {
            let aux = numeros[i]
            numeros[i] = numeros[j]
            numeros[j] = aux
        }
    }
}

alert("Números em ordem crescente: " + numeros[0] + ", " + numeros[1] + ", " + numeros[2])