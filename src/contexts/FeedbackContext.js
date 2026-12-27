import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AccessibilityInfo, Platform, StyleSheet, View } from 'react-native';
import { Snackbar } from 'react-native-paper';

const FeedbackContext = createContext(null);

// Mensagens de sucesso e erro que continuam visíveis ao trocar de tela.
export function FeedbackProvider({ children }) {
  const [mensagem, setMensagem] = useState(null);

  const mostrarMensagem = useCallback((texto) => {
    setMensagem({ texto, id: Date.now() });
  }, []);

  const fechar = useCallback(() => setMensagem(null), []);

  // No Android a região "live" do Snackbar já anuncia a mensagem.
  useEffect(() => {
    if (mensagem && Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility(mensagem.texto);
    }
  }, [mensagem]);

  const valor = useMemo(() => ({ mostrarMensagem }), [mostrarMensagem]);

  return (
    <FeedbackContext.Provider value={valor}>
      <View style={estilos.container}>
        {children}
        <Snackbar
          key={mensagem?.id}
          visible={Boolean(mensagem)}
          onDismiss={fechar}
          duration={5000}
          accessibilityLiveRegion="polite"
          action={{
            label: 'Fechar',
            onPress: fechar,
            accessibilityLabel: 'Fechar mensagem',
            contentStyle: estilos.acao,
          }}
        >
          {mensagem?.texto}
        </Snackbar>
      </View>
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const contexto = useContext(FeedbackContext);
  if (!contexto) {
    throw new Error('useFeedback deve ser usado dentro de FeedbackProvider.');
  }
  return contexto;
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  // Área de toque de 48 dp para a ação da mensagem.
  acao: { minHeight: 48 },
});
