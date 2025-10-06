alert("Cálculo de peso ideal!");

let altura = parseFloat(prompt("Digite a sua altura: "));
let sexo = prompt("Digite seu sexo (M/F)").toUpperCase();
let pesoIdeal;

if (sexo === "M"){
    pesoIdeal = (72.7 * altura) - 58;
}
else if (sexo === "F"){
    pesoIdeal = (62.1 * altura) - 44.7;
}
else{
    alert("Sexo invalido");
}

alert("Seu peso ideal é de " + pesoIdeal.toFixed(2) + " kg");