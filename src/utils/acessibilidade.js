import { AccessibilityInfo } from 'react-native';

// Lê uma mensagem pelo leitor de tela (TalkBack ou VoiceOver) sem mover o
// foco. Usado para erros de envio e resultados de ações.
export function anunciar(texto) {
  if (texto) {
    AccessibilityInfo.announceForAccessibility(texto);
  }
}
