import { StyleSheet, View } from 'react-native';
import { Icon, Text, useTheme } from 'react-native-paper';

import { dadosDoStatus } from '../constants/status';

// Indicador de status (não interativo): ícone + texto + cor, para que a
// informação não dependa só da cor (WCAG 1.4.1).
export default function StatusChip({ status }) {
  const tema = useTheme();
  const dados = dadosDoStatus(status);
  const cor = tema.colors[dados.cor];

  return (
    <View style={[estilos.chip, { borderColor: cor }]}>
      <Icon source={dados.icone} size={18} color={cor} />
      <Text variant="labelLarge" style={[estilos.texto, { color: cor }]}>
        {dados.valor}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    maxWidth: '100%',
  },
  texto: { flexShrink: 1 },
});
