import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, useTheme } from 'react-native-paper';

export default function TelaCarregando() {
  const tema = useTheme();

  return (
    <View
      style={[estilos.container, { backgroundColor: tema.colors.background }]}
    >
      <ActivityIndicator size="large" accessibilityLabel="Carregando" />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
