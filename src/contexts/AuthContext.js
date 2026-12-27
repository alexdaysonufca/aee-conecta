import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { supabase } from '../lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    // Se a sessão salva não puder ser lida, o app segue para a Tela 1 em
    // vez de ficar preso no carregamento.
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (ativo) {
          setSessao(data.session);
        }
      })
      .catch(() => {
        if (ativo) {
          setSessao(null);
        }
      })
      .finally(() => {
        if (ativo) {
          setCarregando(false);
        }
      });

    // Evento: login, logout e renovação de token atualizam a sessão.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      setSessao(novaSessao);
      setCarregando(false);
    });

    return () => {
      ativo = false;
      subscription.unsubscribe();
    };
  }, []);

  const valor = useMemo(
    () => ({ sessao, usuario: sessao?.user ?? null, carregando }),
    [sessao, carregando],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  }
  return contexto;
}
