import { Modal, StyleSheet, View } from 'react-native';
import {
  ActivityIndicator,
  Dialog,
  Text,
  TouchableRipple,
  useTheme,
} from 'react-native-paper';

// Botão de texto do diálogo. Não usa o Button do Paper porque ele corta o
// rótulo em uma linha; aqui o texto quebra linha com fonte ampliada
// (WCAG 1.4.4) e a área de toque tem pelo menos 48 dp.
function BotaoDialogo({ rotulo, onPress, cor, desabilitado, carregando }) {
  const tema = useTheme();
  const corTexto = desabilitado ? tema.colors.onSurfaceDisabled : cor;

  return (
    <TouchableRipple
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ disabled: desabilitado, busy: carregando }}
      borderless
      style={estilos.botao}
    >
      <View style={estilos.conteudoBotao}>
        {carregando ? <ActivityIndicator size={18} color={cor} /> : null}
        <Text
          variant="labelLarge"
          style={[estilos.rotulo, { color: corTexto }]}
        >
          {rotulo}
        </Text>
      </View>
    </TouchableRipple>
  );
}

// Diálogo de confirmação para ações que não podem ser desfeitas
// (heurísticas de Nielsen 3 e 5; WCAG 3.3.4).
//
// Fica dentro de um Modal nativo: no Android, a janela separada impede que
// o leitor de tela navegue pelo conteúdo atrás do diálogo.
export default function ConfirmDialog({
  visivel,
  titulo,
  mensagem,
  rotuloConfirmar,
  rotuloCancelar = 'Cancelar',
  onConfirmar,
  onCancelar,
  destrutivo = false,
  carregando = false,
}) {
  const tema = useTheme();
  const cancelar = carregando ? () => {} : onCancelar;

  return (
    <Modal
      visible={visivel}
      transparent
      animationType={tema.animation.scale === 0 ? 'none' : 'fade'}
      statusBarTranslucent
      onRequestClose={cancelar}
    >
      <Dialog visible={visivel} onDismiss={cancelar} dismissable={!carregando}>
        <Dialog.Title accessibilityRole="header">{titulo}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyLarge">{mensagem}</Text>
        </Dialog.Content>
        <Dialog.Actions style={estilos.acoes}>
          <BotaoDialogo
            rotulo={rotuloCancelar}
            onPress={onCancelar}
            cor={tema.colors.primary}
            desabilitado={carregando}
          />
          <BotaoDialogo
            rotulo={rotuloConfirmar}
            onPress={onConfirmar}
            cor={destrutivo ? tema.colors.error : tema.colors.primary}
            desabilitado={carregando}
            carregando={carregando}
          />
        </Dialog.Actions>
      </Dialog>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  // Com fonte grande, os botões quebram para outra linha em vez de cortar.
  acoes: { flexWrap: 'wrap', gap: 8 },
  botao: {
    minHeight: 48,
    minWidth: 64,
    maxWidth: '100%',
    borderRadius: 24,
    justifyContent: 'center',
  },
  conteudoBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  rotulo: { flexShrink: 1, textAlign: 'center' },
});
