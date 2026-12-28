import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { lerSessao, observarSessao } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sessao, setSessao] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;

    // Se a sessão salva não puder ser lida, o app segue para a Tela 1 em
    // vez de ficar preso no carregamento.
    lerSessao()
      .then((sessaoSalva) => {
        if (ativo) {
          setSessao(sessaoSalva);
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
    const pararDeObservar = observarSessao((novaSessao) => {
      setSessao(novaSessao);
      setCarregando(false);
    });

    return () => {
      ativo = false;
      pararDeObservar();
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
