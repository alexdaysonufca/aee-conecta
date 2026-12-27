import { useCallback, useEffect, useState } from 'react';

import { listarTiposBarreira } from '../services/tiposBarreiraService';

// Tipos de barreira lidos do banco (tabela de apoio), para o formulário.
export function useTiposBarreira() {
  const [tipos, setTipos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  // Só grava o estado quando a consulta termina.
  const buscar = useCallback(
    () =>
      listarTiposBarreira()
        .then((dados) => {
          setTipos(dados);
          setErro(null);
        })
        .catch(setErro)
        .finally(() => setCarregando(false)),
    [],
  );

  useEffect(() => {
    buscar();
  }, [buscar]);

  // "Tentar de novo" (ação da pessoa usuária).
  const recarregar = useCallback(() => {
    setCarregando(true);
    setErro(null);
    buscar();
  }, [buscar]);

  return { tipos, carregando, erro, recarregar };
}
