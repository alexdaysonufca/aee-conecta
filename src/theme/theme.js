import {
  DarkTheme as NavegacaoEscura,
  DefaultTheme as NavegacaoClara,
} from '@react-navigation/native';
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

import tokens from './tokens.json';

// Temas do React Native Paper (MD3) com as cores de tokens.json.
export const temaClaro = {
  ...MD3LightTheme,
  colors: { ...MD3LightTheme.colors, ...tokens.light },
};

export const temaEscuro = {
  ...MD3DarkTheme,
  colors: { ...MD3DarkTheme.colors, ...tokens.dark },
};

// Temas do React Navigation com as mesmas cores, para manter a consistência.
function temaNavegacao(base, cores) {
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: cores.primary,
      background: cores.background,
      card: cores.surface,
      text: cores.onSurface,
      border: cores.outline,
      notification: cores.error,
    },
  };
}

export const navegacaoClara = temaNavegacao(NavegacaoClara, tokens.light);
export const navegacaoEscura = temaNavegacao(NavegacaoEscura, tokens.dark);
