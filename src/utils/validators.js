// Regras de validação dos formulários (mesmas regras do Supabase Auth).

const PADRAO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const REGRA_SENHA = '8 ou mais caracteres, com letras e números.';

export function validarEmail(email) {
  const valor = email.trim();
  if (!valor) {
    return 'Preencha o e-mail.';
  }
  if (!PADRAO_EMAIL.test(valor)) {
    return 'Digite um e-mail válido, como nome@escola.edu.br.';
  }
  return null;
}

// Na criação de conta, a senha precisa seguir a regra do projeto.
export function validarSenha(senha, { nova = false } = {}) {
  if (!senha) {
    return 'Preencha a senha.';
  }
  if (nova && !senhaForte(senha)) {
    return `A senha precisa ter ${REGRA_SENHA}`;
  }
  return null;
}

function senhaForte(senha) {
  return senha.length >= 8 && /[A-Za-z]/.test(senha) && /\d/.test(senha);
}

// Limites dos campos do atendimento: os mesmos das restrições do banco.
export const LIMITES = {
  nome_estudante: { minimo: 2, maximo: 120 },
  turma_ou_curso: { minimo: 1, maximo: 80 },
  recurso_acessibilidade: { minimo: 2, maximo: 160 },
  observacoes: { minimo: 0, maximo: 500 },
};

const MENSAGEM_VAZIO = {
  nome_estudante: 'Preencha o nome do estudante.',
  turma_ou_curso: 'Preencha a turma ou o curso.',
  recurso_acessibilidade: 'Preencha o recurso de acessibilidade.',
};

// Ordem dos campos na tela, usada para levar o foco ao primeiro erro.
export const ORDEM_CAMPOS = [
  'nome_estudante',
  'turma_ou_curso',
  'tipo_barreira_id',
  'recurso_acessibilidade',
  'observacoes',
];

export function validarCampoAtendimento(campo, valor) {
  if (campo === 'tipo_barreira_id') {
    return valor ? null : 'Escolha o tipo de barreira.';
  }
  const limite = LIMITES[campo];
  if (!limite) {
    return null;
  }
  const tamanho = (valor ?? '').trim().length;
  if (tamanho === 0 && limite.minimo > 0) {
    return MENSAGEM_VAZIO[campo];
  }
  if (tamanho < limite.minimo) {
    return `Digite pelo menos ${limite.minimo} caracteres.`;
  }
  if (tamanho > limite.maximo) {
    return `Use no máximo ${limite.maximo} caracteres.`;
  }
  return null;
}

export function validarAtendimento(campos) {
  return Object.fromEntries(
    ORDEM_CAMPOS.map((campo) => [
      campo,
      validarCampoAtendimento(campo, campos[campo]),
    ]),
  );
}
