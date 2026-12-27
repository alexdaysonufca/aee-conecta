import { fireEvent, render, screen } from '@testing-library/react-native';

import App from '../App';
import { supabase } from '../src/lib/supabase';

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

jest.mock('../src/services/tiposBarreiraService', () => ({
  listarTiposBarreira: jest.fn(() => Promise.resolve([])),
}));

function simularSessao(sessao) {
  supabase.auth.getSession.mockResolvedValue({ data: { session: sessao } });
}

describe('Navegação condicional', () => {
  it('mostra a Tela 1 quando não há sessão', async () => {
    simularSessao(null);
    await render(<App />);

    expect(
      await screen.findByRole('header', { name: 'AEE Conecta' }),
    ).toBeOnTheScreen();
    expect(screen.queryByText('Meus atendimentos')).not.toBeOnTheScreen();
  });

  it('vai para a Tela 1 se a sessão salva não puder ser lida', async () => {
    supabase.auth.getSession.mockRejectedValue(new Error('armazenamento'));
    await render(<App />);

    expect(
      await screen.findByRole('header', { name: 'AEE Conecta' }),
    ).toBeOnTheScreen();
  });

  it('mostra a Tela 2 com sessão e abre a Tela 3 pelo botão', async () => {
    simularSessao({ user: { id: 'usuario-teste' } });
    await render(<App />);

    expect(await screen.findByText('Meus atendimentos')).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Novo atendimento' }),
    );

    expect(
      await screen.findByRole('button', { name: 'Salvar atendimento' }),
    ).toBeOnTheScreen();
  });
});
