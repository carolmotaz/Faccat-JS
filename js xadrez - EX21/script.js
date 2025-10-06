let horaInicio = parseInt(prompt("Digite a hora de inicio do jogo"));
let horaFinal = parseInt(prompt("Digire a hora que o jogo acabou"));
let tempoJogo;

if (horaInicio < horaFinal){
    tempoJogo = horaFinal - horaInicio
}
else{
    tempoJogo = 24 - horaInicio + horaFinal
}

alert("O jogo teve uma duração de " + tempoJogo + " horas")