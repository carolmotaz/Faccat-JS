let litros = parseFloat(prompt("Digite a quantidade de litros você abasteceu:"))
let tipocombustivel = prompt("Digite o tipo de combustível (A-álcool, G-gasolina):").toUpperCase()
if (tipocombustivel === "A") { if (litros <= 20) { let valorparcial = litros * 4.13 
    let desconto = valorparcial * 0.03
    let valorfinal = valorparcial - desconto
    alert("O valor a ser pago é: R$" + valorfinal.toFixed(2)) }
    else { let valorparcial = litros * 4.13
        let desconto = valorparcial * 0.05
        let valorfinal = valorparcial - desconto
        alert("O valor a ser pago é: R$" + valorfinal.toFixed(2)) }
}