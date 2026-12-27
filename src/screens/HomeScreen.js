import { StyleSheet, View } from 'react-native';
import { FAB, Text, useTheme } from 'react-native-paper';

// Tela 2 – Meus atendimentos (estrutura inicial; implementação na Etapa 5).
export default function HomeScreen({ navigation }) {
  const tema = useTheme();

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
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1 },
  texto: { padding: 16 },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
