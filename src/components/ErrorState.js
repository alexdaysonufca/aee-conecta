import { StyleSheet, View } from 'react-native';
import { Button, Icon, Text, useTheme } from 'react-native-paper';

// Falha ao carregar: diz o que aconteceu e oferece "Tentar novamente"
// (heurística 9 – recuperação de erros).
export default function ErrorState({
  titulo = 'Não foi possível carregar os atendimentos.',
  mensagem,
  onTentarNovamente,
  rotuloAcao = 'Tentar novamente',
  iconeAcao = 'refresh',
}) {
  const tema = useTheme();

  return (
    <View style={estilos.container}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Icon
          source="alert-circle-outline"
          size={56}
          color={tema.colors.error}
        />
      </View>
      <Text
        variant="titleMedium"
        accessibilityRole="alert"
        style={estilos.centro}
      >
        {titulo}
      </Text>
      <Text variant="bodyLarge" style={estilos.centro}>
        {mensagem}
      </Text>
      <Button
        mode="contained"
        icon={iconeAcao}
        accessibilityLabel={rotuloAcao}
        onPress={onTentarNovamente}
        contentStyle={estilos.botao}
        style={estilos.acao}
      >
        {rotuloAcao}
      </Button>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { padding: 24, gap: 12, alignItems: 'center' },
  centro: { textAlign: 'center' },
  acao: { alignSelf: 'stretch' },
  botao: { minHeight: 48 },
});
