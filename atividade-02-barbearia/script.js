// Atualiza a fila e calcula o tempo estimado de espera.
let filaDeEspera = 0;
filaDeEspera += 1;
console.log("Pessoas na fila:", filaDeEspera);
filaDeEspera += 1;
console.log("Pessoas na fila:", filaDeEspera);
filaDeEspera += 1;
console.log("Pessoas na fila:", filaDeEspera);
filaDeEspera -= 1;
console.log("Depois de um atendimento:", filaDeEspera);

const tempoPorCorte = 30;
const tempoEstimado = filaDeEspera * tempoPorCorte;
console.log(`Espera estimada: ${tempoEstimado} minutos.`);
