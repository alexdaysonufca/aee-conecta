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
