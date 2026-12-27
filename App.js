import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/contexts/AuthContext';
import { FeedbackProvider } from './src/contexts/FeedbackContext';
import { useReduzirMovimento } from './src/hooks/useReduzirMovimento';
import AppNavigator from './src/navigation/AppNavigator';
import {
  navegacaoClara,
  navegacaoEscura,
  temaClaro,
  temaEscuro,
} from './src/theme/theme';

const configuracaoPaper = {
  icon: (props) => <MaterialCommunityIcons {...props} />,
};

export default function App() {
  const escuro = useColorScheme() === 'dark';
  const reduzirMovimento = useReduzirMovimento();

  // Com "reduzir movimento" ativo, as animações do Paper são desligadas.
  const tema = useMemo(() => {
    const base = escuro ? temaEscuro : temaClaro;
    return reduzirMovimento
      ? { ...base, animation: { ...base.animation, scale: 0 } }
      : base;
  }, [escuro, reduzirMovimento]);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={tema} settings={configuracaoPaper}>
        <AuthProvider>
          <FeedbackProvider>
            <NavigationContainer
              theme={escuro ? navegacaoEscura : navegacaoClara}
            >
              <AppNavigator />
            </NavigationContainer>
          </FeedbackProvider>
        </AuthProvider>
        <StatusBar style="auto" />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
