// Apresenta os dados básicos da Padaria Pão Quente.
const nomePadaria = "Padaria Pão Quente";
const anoFundacao = 1998;
const aceitaEncomendas = true;
const precoPaoFrances = 0.75;
const horarioAbertura = "06:00";
const promocaoDoDia = null;
let encomendaPendente;

const apresentacao = `${nomePadaria}, fundada em ${anoFundacao}, abre às ${horarioAbertura}. O pão francês custa R$ ${precoPaoFrances}. Aceita encomendas: ${aceitaEncomendas}.`;
console.log(apresentacao);
console.log("Tipo do nome:", typeof nomePadaria);
console.log("Tipo do ano:", typeof anoFundacao);
console.log("Tipo de aceitaEncomendas:", typeof aceitaEncomendas);
console.log("Tipo do preço:", typeof precoPaoFrances);
console.log("Tipo do horário:", typeof horarioAbertura);
console.log("Tipo da promoção:", typeof promocaoDoDia);
console.log("Tipo da encomenda pendente:", typeof encomendaPendente);
