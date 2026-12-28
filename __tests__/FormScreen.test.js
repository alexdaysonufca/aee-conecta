import { fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';

import App from '../App';
import { supabase } from '../src/lib/supabase';
import {
  atualizarAtendimento,
  buscarAtendimento,
  criarAtendimento,
  listarAtendimentos,
} from '../src/services/atendimentosService';
import { listarTiposBarreira } from '../src/services/tiposBarreiraService';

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
  buscarAtendimento: jest.fn(),
  criarAtendimento: jest.fn(),
  atualizarAtendimento: jest.fn(),
}));

jest.mock('../src/services/tiposBarreiraService', () => ({
  listarTiposBarreira: jest.fn(),
}));

const TIPOS = [
  {
    id: 1,
    nome: 'Comunicacional',
    descricao: 'Dificulta expressar ou receber mensagens e informações',
  },
  {
    id: 3,
    nome: 'Tecnológica',
    descricao: 'Falta de tecnologia assistiva ou de recursos digitais',
  },
];

const ANA_LISTA = {
  id: 'a1',
  nome_estudante: 'Ana Souza',
  turma_ou_curso: '5º ano B',
  recurso_acessibilidade: 'Intérprete de Libras',
  status: 'Pendente',
  tipos_barreira: { id: 1, nome: 'Comunicacional' },
};

const ANA_REGISTRO = {
  id: 'a1',
  nome_estudante: 'Ana Souza',
  turma_ou_curso: '5º ano B',
  tipo_barreira_id: 1,
  recurso_acessibilidade: 'Intérprete de Libras',
  observacoes: 'Usa Libras.',
  status: 'Pendente',
};

const campo = (nome) => screen.getByLabelText(new RegExp(`^${nome}`));

let anuncio;

beforeEach(() => {
  jest.clearAllMocks();
  anuncio = jest
    .spyOn(AccessibilityInfo, 'announceForAccessibility')
    .mockImplementation(() => {});
  supabase.auth.getSession.mockResolvedValue({
    data: { session: { user: { id: 'usuario-teste' } } },
  });
  listarAtendimentos.mockResolvedValue([ANA_LISTA]);
  listarTiposBarreira.mockResolvedValue(TIPOS);
});

async function abrirNovo() {
  await render(<App />);
  await fireEvent.press(
    await screen.findByRole('button', { name: 'Novo atendimento' }),
  );
  await screen.findByRole('radio', { name: 'Comunicacional' });
}

async function abrirEdicao() {
  buscarAtendimento.mockResolvedValue(ANA_REGISTRO);
  await render(<App />);
  await fireEvent.press(
    await screen.findByRole('button', {
      name: 'Editar atendimento de Ana Souza',
    }),
  );
  await screen.findByDisplayValue('Ana Souza');
}

async function preencherValido() {
  await fireEvent.changeText(campo('Nome do estudante'), '  Ana Souza ');
  await fireEvent.changeText(campo('Turma ou curso'), '5º ano B');
  await fireEvent.press(screen.getByRole('radio', { name: 'Comunicacional' }));
  await fireEvent.changeText(
    campo('Recurso de acessibilidade'),
    'Intérprete de Libras',
  );
}

describe('Tela 3 – Cadastro e edição', () => {
  it('abre em modo cadastro, com tipos do banco e status Pendente', async () => {
    await abrirNovo();

    expect(
      screen.getByRole('header', { name: 'Novo atendimento' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('radio', { name: 'Tecnológica' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('radio', { name: 'Pendente', checked: true }),
    ).toBeOnTheScreen();
  });

  it('mostra a descrição do tipo de barreira escolhido', async () => {
    await abrirNovo();

    await fireEvent.press(
      screen.getByRole('radio', { name: 'Comunicacional' }),
    );

    expect(
      screen.getByText(
        'Dificulta expressar ou receber mensagens e informações',
      ),
    ).toBeOnTheScreen();
  });

  it('valida e anuncia os erros ao salvar vazio', async () => {
    await abrirNovo();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Salvar atendimento' }),
    );

    expect(screen.getByText('Preencha o nome do estudante.')).toBeOnTheScreen();
    expect(screen.getByText('Preencha a turma ou o curso.')).toBeOnTheScreen();
    expect(screen.getByText('Escolha o tipo de barreira.')).toBeOnTheScreen();
    expect(
      screen.getByText('Preencha o recurso de acessibilidade.'),
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText(
        'Nome do estudante, obrigatório. Erro: Preencha o nome do estudante.',
      ),
    ).toBeOnTheScreen();
    expect(anuncio).toHaveBeenCalledWith(
      '4 campos precisam de correção. Nome do estudante: Preencha o nome do estudante.',
    );
    expect(criarAtendimento).not.toHaveBeenCalled();
  });

  it('valida o tamanho mínimo ao sair do campo', async () => {
    await abrirNovo();

    await fireEvent.changeText(campo('Nome do estudante'), 'A');
    await fireEvent(campo('Nome do estudante'), 'blur');

    expect(
      screen.getByText('Digite pelo menos 2 caracteres.'),
    ).toBeOnTheScreen();
  });

  it('cadastra com os dados limpos e volta para a lista', async () => {
    criarAtendimento.mockResolvedValue({ id: 'novo' });
    await abrirNovo();
    await preencherValido();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Salvar atendimento' }),
    );

    expect(criarAtendimento).toHaveBeenCalledWith({
      nome_estudante: 'Ana Souza',
      turma_ou_curso: '5º ano B',
      tipo_barreira_id: 1,
      recurso_acessibilidade: 'Intérprete de Libras',
      observacoes: null,
      status: 'Pendente',
    });
    expect(await screen.findByText('Atendimento salvo.')).toBeOnTheScreen();
    expect(
      screen.queryByRole('header', { name: 'Novo atendimento' }),
    ).not.toBeOnTheScreen();
  });

  it('mantém os dados e avisa quando falha ao salvar', async () => {
    criarAtendimento.mockRejectedValue(new TypeError('Network request failed'));
    await abrirNovo();
    await preencherValido();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Salvar atendimento' }),
    );

    const mensagem =
      'Não foi possível salvar. Sem conexão com a internet. Verifique e tente de novo.';
    expect(await screen.findByRole('alert')).toHaveTextContent(mensagem);
    expect(anuncio).toHaveBeenCalledWith(mensagem);
    expect(screen.getByDisplayValue('  Ana Souza ')).toBeOnTheScreen();
  });

  it('conta os caracteres das observações', async () => {
    await abrirNovo();

    await fireEvent.changeText(campo('Observações'), 'Usa Libras.');

    expect(screen.getByText('11/500')).toBeOnTheScreen();
    expect(screen.getByLabelText('11 de 500 caracteres')).toBeOnTheScreen();
  });

  it('edita um atendimento existente, com os campos preenchidos', async () => {
    atualizarAtendimento.mockResolvedValue({ id: 'a1' });
    await abrirEdicao();

    expect(
      screen.getByRole('header', { name: 'Editar atendimento' }),
    ).toBeOnTheScreen();
    expect(buscarAtendimento).toHaveBeenCalledWith('a1');
    expect(screen.getByDisplayValue('Usa Libras.')).toBeOnTheScreen();
    expect(
      screen.getByRole('radio', { name: 'Comunicacional', checked: true }),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('radio', { name: 'Concluído' }));
    await fireEvent.press(
      screen.getByRole('button', { name: 'Salvar atendimento' }),
    );

    expect(atualizarAtendimento).toHaveBeenCalledWith('a1', {
      nome_estudante: 'Ana Souza',
      turma_ou_curso: '5º ano B',
      tipo_barreira_id: 1,
      recurso_acessibilidade: 'Intérprete de Libras',
      observacoes: 'Usa Libras.',
      status: 'Concluído',
    });
    expect(await screen.findByText('Atendimento salvo.')).toBeOnTheScreen();
  });

  it('pede confirmação antes de descartar alterações', async () => {
    await abrirNovo();
    await fireEvent.changeText(campo('Nome do estudante'), 'Ana');

    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }));
    expect(
      await screen.findByRole('header', { name: 'Descartar alterações?' }),
    ).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Continuar editando' }),
    );
    expect(screen.getByDisplayValue('Ana')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }));
    await fireEvent.press(
      await screen.findByRole('button', { name: 'Descartar' }),
    );

    expect(
      screen.queryByRole('header', { name: 'Novo atendimento' }),
    ).not.toBeOnTheScreen();
    expect(criarAtendimento).not.toHaveBeenCalled();
  });

  it('sem alterações, Cancelar volta direto para a lista', async () => {
    await abrirNovo();

    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar' }));

    expect(
      screen.queryByRole('header', { name: 'Descartar alterações?' }),
    ).not.toBeOnTheScreen();
    expect(
      screen.queryByRole('header', { name: 'Novo atendimento' }),
    ).not.toBeOnTheScreen();
  });

  it('avisa quando o atendimento não existe mais', async () => {
    buscarAtendimento.mockRejectedValue({ code: 'PGRST116' });
    await render(<App />);

    await fireEvent.press(
      await screen.findByRole('button', {
        name: 'Editar atendimento de Ana Souza',
      }),
    );

    expect(
      await screen.findByText('Atendimento não encontrado.'),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('button', { name: 'Voltar para a lista' }),
    ).toBeOnTheScreen();
  });
});
