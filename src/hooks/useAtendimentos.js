import { useCallback, useState } from 'react';

import {
  excluirAtendimento,
  listarAtendimentos,
} from '../services/atendimentosService';

// Estado da lista de atendimentos: carregamento, atualização ("puxar para
// atualizar"), erro e exclusão.
export function useAtendimentos() {
  // null indica que a lista ainda não foi carregada nenhuma vez.
  const [atendimentos, setAtendimentos] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState(null);

  // Retorna o erro, se houver, para a tela decidir como avisar.
  const carregar = useCallback(async ({ puxar = false } = {}) => {
    if (puxar) {
      setAtualizando(true);
    } else {
      setCarregando(true);
    }
    try {
      const dados = await listarAtendimentos();
      setAtendimentos(dados);
      setErro(null);
      return null;
    } catch (falha) {
      setErro(falha);
      return falha;
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  const excluir = useCallback(async (id) => {
    await excluirAtendimento(id);
    setAtendimentos((atuais) =>
      atuais ? atuais.filter((item) => item.id !== id) : atuais,
    );
  }, []);

  return { atendimentos, carregando, atualizando, erro, carregar, excluir };
}
