import { AccessibilityInfo } from 'react-native';

// Move o foco do leitor de tela para um elemento (por exemplo, o rótulo
// de um grupo de opções com erro, que não recebe foco de teclado).
export function focarLeitorDeTela(ref) {
  if (ref?.current) {
    AccessibilityInfo.sendAccessibilityEvent(ref.current, 'focus');
  }
}

// Lê uma mensagem pelo leitor de tela (TalkBack ou VoiceOver) sem mover o
// foco. Usado para erros de envio e resultados de ações.
export function anunciar(texto) {
  if (texto) {
    AccessibilityInfo.announceForAccessibility(texto);
  }
}
