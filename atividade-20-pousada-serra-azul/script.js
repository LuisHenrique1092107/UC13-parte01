// Converte dados de texto e calcula o valor da hospedagem.
const noitesInformadas = "3";
const hospedesInformados = "2";
const noites = Number(noitesInformadas);
const hospedes = Number(hospedesInformados);
const diaria = 180;
const total = noites * diaria;
const valorPorHospede = total / hospedes;

console.log(`Noites: ${noites}`);
console.log(`Hóspedes: ${hospedes}`);
console.log(`Total: R$ ${total}`);
console.log(`Por hóspede: R$ ${valorPorHospede}`);
