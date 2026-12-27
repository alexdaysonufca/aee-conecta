import { useLayoutEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, FAB, Text, useTheme } from 'react-native-paper';

import ConfirmDialog from '../components/ConfirmDialog';
import { useFeedback } from '../contexts/FeedbackContext';
import { sair } from '../services/authService';
import { traduzirErro } from '../utils/errorMessages';

// Tela 2 – Meus atendimentos (lista na Etapa 5; aqui, o botão Sair).
export default function HomeScreen({ navigation }) {
  const tema = useTheme();
  const { mostrarMensagem } = useFeedback();
  const [confirmarSaida, setConfirmarSaida] = useState(false);
  const [saindo, setSaindo] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          icon="logout"
          accessibilityLabel="Sair"
          onPress={() => setConfirmarSaida(true)}
          contentStyle={estilos.botaoSair}
        >
          Sair
        </Button>
      ),
    });
  }, [navigation]);

  async function confirmarSair() {
    setSaindo(true);
    try {
      await sair();
      // Sem sessão, a navegação volta para a Tela 1.
    } catch (erro) {
      setSaindo(false);
      setConfirmarSaida(false);
      mostrarMensagem(traduzirErro(erro));
    }
  }

  return (
    <View
      style={[estilos.container, { backgroundColor: tema.colors.background }]}
    >
      <Text variant="bodyLarge" style={estilos.texto}>
        Lista de atendimentos.
      </Text>
      <FAB
        icon="plus"
        label="Novo atendimento"
        style={estilos.fab}
        onPress={() => navigation.navigate('Form')}
      />
      <ConfirmDialog
        visivel={confirmarSaida}
        titulo="Sair do aplicativo?"
        mensagem="Para ver seus atendimentos de novo, você precisará entrar com seu e-mail e senha."
        rotuloConfirmar="Sair"
        onConfirmar={confirmarSair}
        onCancelar={() => setConfirmarSaida(false)}
        carregando={saindo}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  texto: { padding: 16 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
  botaoSair: { minHeight: 48 },
});
