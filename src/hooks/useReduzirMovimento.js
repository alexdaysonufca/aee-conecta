import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// Acompanha a opção "Remover animações" / "Reduzir movimento" do sistema
// (WCAG 2.3.3), inclusive quando ela muda com o app aberto.
export function useReduzirMovimento() {
  const [reduzir, setReduzir] = useState(false);

  useEffect(() => {
    let ativo = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((valor) => {
        if (ativo) {
          setReduzir(valor);
        }
      })
      .catch(() => {
        // Sem a informação, mantém as animações (padrão do sistema).
      });
    const inscricao = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setReduzir,
    );
    return () => {
      ativo = false;
      inscricao.remove();
    };
  }, []);

  return reduzir;
}
