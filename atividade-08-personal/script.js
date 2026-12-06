// Calcula o total estimado dos planos da personal trainer.
const nomePersonal = "Marina Alves"; // Não muda neste exemplo.
const cref = "123456-G/MG"; // Registro profissional fixo.
let alunosAtivos = 12; // Pode mudar com as matrículas.
const precoPlano = 99; // Preço fixo usado no cálculo.
const atendeEmCasa = true; // Informação fixa neste exemplo.
let novosAlunosNoMes = 0; // Pode ser atualizado durante o mês.
novosAlunosNoMes += 2;
const totalRecebido = alunosAtivos * precoPlano;

console.log(`${nomePersonal} — CREF ${cref}`);
console.log(`Alunos ativos: ${alunosAtivos}`);
console.log(`Novos alunos: ${novosAlunosNoMes}`);
console.log(`Atende em casa: ${atendeEmCasa}`);
console.log(`Total estimado: R$ ${totalRecebido}`);
