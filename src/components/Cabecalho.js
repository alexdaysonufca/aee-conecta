import { StyleSheet, View } from 'react-native';
import { Appbar, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Cabeçalho das telas. Não usa o Appbar.Header do Paper porque ele fixa a
// altura em 64 dp e corta o título em uma linha; aqui o título quebra
// linha e a barra cresce com a fonte ampliada (WCAG 1.4.4).
export default function Cabecalho({ navigation, route, options, back }) {
  const tema = useTheme();
  const { top, left, right } = useSafeAreaInsets();
  const titulo = options.title ?? route.name;

  return (
    <View
      style={{
        backgroundColor: tema.colors.surface,
        paddingTop: top,
        paddingLeft: left,
        paddingRight: right,
      }}
    >
      <View style={estilos.barra}>
        {back ? (
          <Appbar.BackAction
            onPress={navigation.goBack}
            accessibilityLabel="Voltar"
            style={estilos.voltar}
          />
        ) : null}
        <Text
          variant="titleLarge"
          accessibilityRole="header"
          style={[
            estilos.titulo,
            { color: tema.colors.onSurface },
            !back && estilos.tituloSemVoltar,
          ]}
        >
          {titulo}
        </Text>
        {options.headerRight ? options.headerRight({}) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    paddingHorizontal: 4,
    gap: 4,
  },
  voltar: { width: 48, height: 48 },
  titulo: { flex: 1, paddingVertical: 8 },
  tituloSemVoltar: { paddingLeft: 12 },
});
