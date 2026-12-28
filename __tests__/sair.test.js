import { fireEvent, render, screen } from '@testing-library/react-native';

import App from '../App';
import { supabase } from '../src/lib/supabase';
import { sair } from '../src/services/authService';

jest.mock('../src/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: jest.fn(),
      onAuthStateChange: jest.fn(() => ({
        data: { subscription: { unsubscribe: jest.fn() } },
      })),
    },
  },
}));
jest.mock('../src/services/atendimentosService', () => ({
  listarAtendimentos: jest.fn(() => Promise.resolve([])),
  excluirAtendimento: jest.fn(),
}));

jest.mock('../src/services/authService', () => ({
  ...jest.requireActual('../src/services/authService'),
  entrar: jest.fn(),
  criarConta: jest.fn(),
  sair: jest.fn(),
}));

beforeEach(() => {
  jest.clearAllMocks();
  supabase.auth.getSession.mockResolvedValue({
    data: { session: { user: { id: 'usuario-teste' } } },
  });
});

describe('Sair do aplicativo', () => {
  it('pede confirmação antes de sair', async () => {
    sair.mockResolvedValue();
    await render(<App />);

    await fireEvent.press(await screen.findByRole('button', { name: 'Sair' }));
    expect(
      await screen.findByRole('header', { name: 'Sair do aplicativo?' }),
    ).toBeOnTheScreen();
    expect(sair).not.toHaveBeenCalled();

    const botoes = screen.getAllByRole('button', { name: 'Sair' });
    await fireEvent.press(botoes[botoes.length - 1]);
    expect(sair).toHaveBeenCalledTimes(1);
  });

  it('cancelar mantém a sessão', async () => {
    await render(<App />);

    await fireEvent.press(await screen.findByRole('button', { name: 'Sair' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }));

    expect(sair).not.toHaveBeenCalled();
  });
});
