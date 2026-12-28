import { fireEvent, render, screen } from '@testing-library/react-native';

import App from '../App';
import { supabase } from '../src/lib/supabase';
import {
  excluirAtendimento,
  listarAtendimentos,
} from '../src/services/atendimentosService';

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

jest.mock('../src/services/authService', () => ({
  ...jest.requireActual('../src/services/authService'),
  sair: jest.fn(),
}));

jest.mock('../src/services/atendimentosService', () => ({
  listarAtendimentos: jest.fn(),
  excluirAtendimento: jest.fn(),
}));

const ATENDIMENTOS = [
  {
    id: 'a1',
    nome_estudante: 'Ana Souza',
    turma_ou_curso: '5º ano B',
    recurso_acessibilidade: 'Intérprete de Libras',
    status: 'Pendente',
    tipos_barreira: { id: 1, nome: 'Comunicacional' },
  },
  {
    id: 'a2',
    nome_estudante: 'Marcos Lima',
    turma_ou_curso: '1º ano – Informática',
    recurso_acessibilidade: 'Leitor de tela',
    status: 'Em andamento',
    tipos_barreira: { id: 3, nome: 'Tecnológica' },
  },
  {
    id: 'a3',
    nome_estudante: 'Beatriz Alves',
    turma_ou_curso: '3º ano A',
    recurso_acessibilidade: 'Rampa de acesso',
    status: 'Concluído',
    tipos_barreira: { id: 4, nome: 'Arquitetônica' },
  },
];

const RESUMO_ANA =
  'Ana Souza, 5º ano B. Barreira comunicacional. ' +
  'Recurso: Intérprete de Libras. Status: Pendente.';

async function abrirComLista(lista = ATENDIMENTOS) {
  listarAtendimentos.mockResolvedValue(lista);
  await render(<App />);
}

beforeEach(() => {
  jest.clearAllMocks();
  supabase.auth.getSession.mockResolvedValue({
    data: { session: { user: { id: 'usuario-teste' } } },
  });
});

describe('Tela 2 – Meus atendimentos', () => {
  it('lista os atendimentos com resumo acessível por card', async () => {
    await abrirComLista();

    expect(await screen.findByText('3 atendimentos')).toBeOnTheScreen();
    expect(screen.getByLabelText(RESUMO_ANA)).toBeOnTheScreen();
    expect(
      screen.getByRole('header', { name: 'Meus atendimentos' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Editar atendimento de Ana Souza' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Excluir atendimento de Ana Souza' }),
    ).toBeOnTheScreen();
  });

  it('mostra o estado vazio com o próximo passo', async () => {
    await abrirComLista([]);

    expect(
      await screen.findByText('Nenhum atendimento ainda'),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Cadastrar o primeiro atendimento' }),
    ).toBeOnTheScreen();
  });

  it('mostra o erro de conexão e tenta de novo', async () => {
    listarAtendimentos
      .mockRejectedValueOnce(new TypeError('Network request failed'))
      .mockResolvedValueOnce(ATENDIMENTOS);
    await render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível carregar os atendimentos.',
    );
    expect(
      screen.getByText(
        'Sem conexão com a internet. Verifique e tente de novo.',
      ),
    ).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Tentar novamente' }),
    );
    expect(await screen.findByText('3 atendimentos')).toBeOnTheScreen();
  });

  it('busca sem diferenciar acentos e oferece limpar a busca', async () => {
    await abrirComLista();
    await screen.findByText('3 atendimentos');

    const busca = screen.getByLabelText('Buscar por estudante ou recurso');
    await fireEvent.changeText(busca, 'interprete');
    expect(screen.getByText('1 de 3 atendimentos')).toBeOnTheScreen();
    expect(screen.getByLabelText(RESUMO_ANA)).toBeOnTheScreen();

    await fireEvent.changeText(busca, 'zzz');
    expect(screen.getByText('Nenhum resultado para "zzz".')).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Limpar busca e filtro' }),
    );
    expect(screen.getByText('3 atendimentos')).toBeOnTheScreen();
  });

  it('filtra por status com o estado anunciado', async () => {
    await abrirComLista();
    await screen.findByText('3 atendimentos');

    await fireEvent.press(screen.getByRole('radio', { name: 'Concluído' }));

    expect(
      screen.getByRole('radio', { name: 'Concluído', checked: true }),
    ).toBeOnTheScreen();
    expect(screen.getByText('1 de 3 atendimentos')).toBeOnTheScreen();
    expect(screen.queryByText('Ana Souza')).not.toBeOnTheScreen();
  });

  it('exclui depois de confirmar e avisa o resultado', async () => {
    excluirAtendimento.mockResolvedValue();
    await abrirComLista();
    await screen.findByText('3 atendimentos');

    await fireEvent.press(
      screen.getByRole('button', { name: 'Excluir atendimento de Ana Souza' }),
    );
    expect(
      await screen.findByRole('header', { name: 'Excluir atendimento?' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByText(
        'O atendimento de Ana Souza será excluído. Esta ação não pode ser desfeita.',
      ),
    ).toBeOnTheScreen();
    expect(excluirAtendimento).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'Excluir' }));

    expect(excluirAtendimento).toHaveBeenCalledWith('a1');
    expect(await screen.findByText('Atendimento excluído.')).toBeOnTheScreen();
    expect(screen.getByText('2 atendimentos')).toBeOnTheScreen();
  });

  it('cancelar a exclusão mantém o atendimento', async () => {
    await abrirComLista();
    await screen.findByText('3 atendimentos');

    await fireEvent.press(
      screen.getByRole('button', { name: 'Excluir atendimento de Ana Souza' }),
    );
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Cancelar' }),
    );

    expect(excluirAtendimento).not.toHaveBeenCalled();
    expect(screen.getByText('3 atendimentos')).toBeOnTheScreen();
  });

  it('avisa quando a exclusão não acontece', async () => {
    excluirAtendimento.mockRejectedValue({ code: 'NADA_EXCLUIDO' });
    await abrirComLista();
    await screen.findByText('3 atendimentos');

    await fireEvent.press(
      screen.getByRole('button', { name: 'Excluir atendimento de Ana Souza' }),
    );
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Excluir' }),
    );

    expect(
      await screen.findByText(
        'Não foi possível excluir. Atualize a lista e tente de novo.',
      ),
    ).toBeOnTheScreen();
    expect(screen.getByText('3 atendimentos')).toBeOnTheScreen();
  });
});
