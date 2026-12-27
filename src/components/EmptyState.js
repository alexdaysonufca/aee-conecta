import { StyleSheet, View } from 'react-native';
import { Button, Icon, Text, useTheme } from 'react-native-paper';

// Estado vazio ou sem resultados: explica a situação e oferece o próximo
// passo (heurística 10 – ajuda e documentação).
export default function EmptyState({
  icone,
  titulo,
  mensagem,
  rotuloAcao,
  onAcao,
}) {
  const tema = useTheme();

  return (
    <View style={estilos.container}>
      {icone ? (
        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Icon source={icone} size={56} color={tema.colors.onSurfaceVariant} />
        </View>
      ) : null}
      <Text variant="titleMedium" style={estilos.centro}>
        {titulo}
      </Text>
      {mensagem ? (
        <Text variant="bodyLarge" style={estilos.centro}>
          {mensagem}
        </Text>
      ) : null}
      {rotuloAcao ? (
        <Button
          mode="contained"
          onPress={onAcao}
          contentStyle={estilos.botao}
          style={estilos.acao}
        >
          {rotuloAcao}
        </Button>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { padding: 24, gap: 12, alignItems: 'center' },
  centro: { textAlign: 'center' },
  acao: { alignSelf: 'stretch' },
  botao: { minHeight: 48 },
});
