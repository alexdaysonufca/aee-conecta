import { Modal, StyleSheet } from 'react-native';
import { Button, Dialog, Text, useTheme } from 'react-native-paper';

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
      animationType="fade"
      statusBarTranslucent
      onRequestClose={cancelar}
    >
      <Dialog visible={visivel} onDismiss={cancelar} dismissable={!carregando}>
        <Dialog.Title accessibilityRole="header">{titulo}</Dialog.Title>
        <Dialog.Content>
          <Text variant="bodyLarge">{mensagem}</Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button
            onPress={onCancelar}
            disabled={carregando}
            contentStyle={estilos.botao}
          >
            Cancelar
          </Button>
          <Button
            onPress={onConfirmar}
            loading={carregando}
            disabled={carregando}
            textColor={destrutivo ? tema.colors.error : undefined}
            contentStyle={estilos.botao}
          >
            {rotuloConfirmar}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Modal>
  );
}

const estilos = StyleSheet.create({
  botao: { minHeight: 48, minWidth: 64 },
});
