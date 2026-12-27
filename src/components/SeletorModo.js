import { StyleSheet, View } from 'react-native';
import { Icon, Text, TouchableRipple, useTheme } from 'react-native-paper';

// Seletor de opções com semântica de abas (papel "tab") ou de grupo de
// opções (papel "radio"). Diferente do SegmentedButtons e do Chip:
// - os rótulos quebram linha com fonte ampliada em vez de serem cortados
//   (WCAG 1.4.4);
// - a opção selecionada tem ícone, não só cor (WCAG 1.4.1);
// - o estado selecionado chega ao leitor de tela (o Button do Paper
//   descarta o accessibilityState recebido);
// - a área de toque tem pelo menos 48 dp.
export default function SeletorModo({
  opcoes,
  valor,
  onChange,
  papel = 'tab',
  rotuloGrupo,
  compacto = false,
}) {
  const tema = useTheme();
  const radio = papel === 'radio';

  return (
    <View
      accessibilityRole={radio ? 'radiogroup' : 'tablist'}
      accessibilityLabel={rotuloGrupo}
      style={estilos.grupo}
    >
      {opcoes.map((opcao) => {
        const selecionada = opcao.valor === valor;
        const corTexto = selecionada
          ? tema.colors.onSecondaryContainer
          : tema.colors.onSurface;

        return (
          <TouchableRipple
            key={opcao.valor}
            onPress={() => onChange(opcao.valor)}
            accessibilityRole={radio ? 'radio' : 'tab'}
            accessibilityLabel={opcao.rotuloAcessivel ?? opcao.rotulo}
            accessibilityHint={opcao.dica}
            accessibilityState={
              radio ? { checked: selecionada } : { selected: selecionada }
            }
            borderless
            style={[
              estilos.opcao,
              compacto ? estilos.opcaoCompacta : estilos.opcaoLarga,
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
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 24,
    justifyContent: 'center',
  },
  opcaoLarga: { flexGrow: 1, flexBasis: 140 },
  opcaoCompacta: { flexGrow: 0, maxWidth: '100%' },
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
