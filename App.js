import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider } from './src/contexts/AuthContext';
import { FeedbackProvider } from './src/contexts/FeedbackContext';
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

  return (
    <SafeAreaProvider>
      <PaperProvider
        theme={escuro ? temaEscuro : temaClaro}
        settings={configuracaoPaper}
      >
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
