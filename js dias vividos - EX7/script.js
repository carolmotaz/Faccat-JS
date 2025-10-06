var anos = parseInt(prompt("Digite sua idade em anos:"));
var meses = parseInt(prompt("Digite sua idade em meses:"));
var dias = parseInt(prompt("Digite sua idade em dias:"));
var totalDias = (anos * 365) + (meses * 30) + dias;

alert("Você já viveu aproximadamente " + totalDias + " dias.");