// Status de um atendimento: o texto é o valor gravado no banco; o ícone e
// a cor (token do tema) garantem que o status não dependa só da cor.
export const STATUS = [
  { valor: 'Pendente', icone: 'clock-outline', cor: 'statusPendente' },
  { valor: 'Em andamento', icone: 'progress-clock', cor: 'statusAndamento' },
  { valor: 'Concluído', icone: 'check-circle-outline', cor: 'statusConcluido' },
];

export function dadosDoStatus(valor) {
  return STATUS.find((status) => status.valor === valor) ?? STATUS[0];
}
