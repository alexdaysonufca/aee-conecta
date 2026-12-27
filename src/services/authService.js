import { supabase } from '../lib/supabase';

// Operações de autenticação no Supabase Auth. Em caso de erro, lança o
// erro original para a tela traduzir a mensagem.

export async function entrar(email, senha) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password: senha,
  });
  if (error) {
    throw error;
  }
  return data;
}

// Com a confirmação de e-mail ativa, o Supabase cria a conta sem sessão.
export async function criarConta(email, senha) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password: senha,
  });
  if (error) {
    throw error;
  }
  return { ...data, precisaConfirmar: !data.session };
}

export async function sair() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
}
