import { StyleSheet, View } from 'react-native';
import { Icon, Text, TouchableRipple, useTheme } from 'react-native-paper';

// Seletor de opções em forma de abas. Diferente do SegmentedButtons:
// - os rótulos quebram linha com fonte ampliada em vez de serem cortados
//   (WCAG 1.4.4);
// - a opção selecionada tem ícone, não só cor (WCAG 1.4.1);
// - o estado "selecionada" chega ao leitor de tela (o Button do Paper
//   descarta o accessibilityState recebido).
export default function SeletorModo({ opcoes, valor, onChange }) {
  const tema = useTheme();

  return (
    <View accessibilityRole="tablist" style={estilos.grupo}>
      {opcoes.map((opcao) => {
        const selecionada = opcao.valor === valor;
        const corTexto = selecionada
          ? tema.colors.onSecondaryContainer
          : tema.colors.onSurface;

        return (
          <TouchableRipple
            key={opcao.valor}
            onPress={() => onChange(opcao.valor)}
            accessibilityRole="tab"
            accessibilityLabel={opcao.rotuloAcessivel}
            accessibilityState={{ selected: selecionada }}
            borderless
            style={[
              estilos.opcao,
              {
                borderColor: tema.colors.outline,
                backgroundColor: selecionada
                  ? tema.colors.secondaryContainer
                  : 'transparent',
              },
            ]}
          >
            <View style={estilos.conteudo}>
              {selecionada ? (
                <Icon source="check" size={18} color={corTexto} />
              ) : null}
              <Text
                variant="labelLarge"
                style={[estilos.rotulo, { color: corTexto }]}
              >
                {opcao.rotulo}
              </Text>
            </View>
          </TouchableRipple>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opcao: {
    flexGrow: 1,
    flexBasis: 140,
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 24,
    justifyContent: 'center',
  },
  conteudo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  rotulo: { flexShrink: 1, textAlign: 'center' },
});
