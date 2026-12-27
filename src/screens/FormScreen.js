import { StyleSheet, View } from 'react-native';
import { Button, Text, useTheme } from 'react-native-paper';

// Tela 3 – Cadastro e edição (estrutura inicial; implementação na Etapa 6).
export default function FormScreen({ navigation }) {
  const tema = useTheme();

  return (
    <View
      style={[estilos.container, { backgroundColor: tema.colors.background }]}
    >
      <Text variant="bodyLarge">Formulário de atendimento.</Text>
      <Button mode="outlined" onPress={() => navigation.goBack()}>
        Cancelar
      </Button>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
});
