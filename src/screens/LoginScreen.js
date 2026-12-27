import { StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

// Tela 1 – Autenticação (estrutura inicial; implementação na Etapa 4).
export default function LoginScreen() {
  const tema = useTheme();

  return (
    <SafeAreaView
      style={[estilos.container, { backgroundColor: tema.colors.background }]}
    >
      <View style={estilos.conteudo}>
        <Text variant="headlineSmall" accessibilityRole="header">
          AEE Conecta
        </Text>
        <Text variant="bodyLarge">
          Acompanhe as demandas de acessibilidade dos estudantes.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  conteudo: { padding: 16, gap: 8 },
});
