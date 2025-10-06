// verificar codigo e senha de acesso

let codigo = parseInt(prompt("Digite o código do Usuário:"));

if (codigo != 1234) {
    alert("Código inválido!");
}
else {
    let senha = parseInt(prompt("Digite a senha de acesso:"));
    if (senha != 9999) {
        alert("Senha inválida!");
    }
    else {
        alert("Acesso permitido!");
    }
}