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

// Sessão salva no aparelho. Lança o erro se ela não puder ser lida.
export async function lerSessao() {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw error;
  }
  return data.session;
}

// Evento do Supabase Auth: login, saída e renovação do token chamam
// aoMudar com a sessão nova. Devolve a função que encerra a escuta.
export function observarSessao(aoMudar) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_evento, sessao) => {
    aoMudar(sessao);
  });
  return () => subscription.unsubscribe();
}
