import { render } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { FeedbackProvider } from '../src/contexts/FeedbackContext';
import { temaClaro } from '../src/theme/theme';

// Renderiza um componente com os provedores usados pelo app.
export function renderComProvedores(elemento) {
  return render(
    <SafeAreaProvider>
      <PaperProvider theme={temaClaro}>
        <FeedbackProvider>{elemento}</FeedbackProvider>
      </PaperProvider>
    </SafeAreaProvider>,
  );
}
