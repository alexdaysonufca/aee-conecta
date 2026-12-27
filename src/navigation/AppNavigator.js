import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Cabecalho from '../components/Cabecalho';
import TelaCarregando from '../components/TelaCarregando';
import { useAuth } from '../contexts/AuthContext';
import FormScreen from '../screens/FormScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

// Sem sessão, só a Tela 1 existe; com sessão, as Telas 2 e 3.
export default function AppNavigator() {
  const { sessao, carregando } = useAuth();

  if (carregando) {
    return <TelaCarregando />;
  }

  return (
    <Stack.Navigator
      screenOptions={{ header: (props) => <Cabecalho {...props} /> }}
    >
      {sessao ? (
        <Stack.Group>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Meus atendimentos' }}
          />
          <Stack.Screen
            name="Form"
            component={FormScreen}
            options={{ title: 'Novo atendimento' }}
          />
        </Stack.Group>
      ) : (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}
