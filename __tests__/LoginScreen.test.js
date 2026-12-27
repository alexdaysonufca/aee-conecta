import { fireEvent, screen } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';

import LoginScreen from '../src/screens/LoginScreen';
import { criarConta, entrar } from '../src/services/authService';
import { renderComProvedores } from '../test-utils/renderComProvedores';

jest.mock('../src/services/authService', () => ({
  entrar: jest.fn(),
  criarConta: jest.fn(),
}));

const campoEmail = () => screen.getByLabelText(/^E-mail, obrigatório/);
const campoSenha = () => screen.getByLabelText(/^Senha, obrigatório/);

async function preencher(email, senha) {
  await fireEvent.changeText(campoEmail(), email);
  await fireEvent.changeText(campoSenha(), senha);
}

let anuncio;

beforeEach(() => {
  jest.clearAllMocks();
  anuncio = jest
    .spyOn(AccessibilityInfo, 'announceForAccessibility')
    .mockImplementation(() => {});
});

describe('Tela 1 – Autenticação', () => {
  it('tem título e campos com rótulos acessíveis', async () => {
    await renderComProvedores(<LoginScreen />);

    expect(
      screen.getByRole('header', { name: 'AEE Conecta' }),
    ).toBeOnTheScreen();
    expect(campoEmail()).toBeOnTheScreen();
    expect(campoSenha()).toBeOnTheScreen();
    expect(screen.getByText('* campo obrigatório')).toBeOnTheScreen();
    expect(
      screen.getByRole('tab', { name: 'Modo Entrar', selected: true }),
    ).toBeOnTheScreen();
    expect(
      screen.getByRole('tab', { name: 'Modo Criar conta', selected: false }),
    ).toBeOnTheScreen();
  });

  it('mostra e anuncia os erros ao enviar vazio, sem chamar o Supabase', async () => {
    await renderComProvedores(<LoginScreen />);

    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));

    expect(screen.getByText('Preencha o e-mail.')).toBeOnTheScreen();
    expect(screen.getByText('Preencha a senha.')).toBeOnTheScreen();
    expect(
      screen.getByLabelText('E-mail, obrigatório. Erro: Preencha o e-mail.'),
    ).toBeOnTheScreen();
    expect(anuncio).toHaveBeenCalledWith(
      '2 campos precisam de correção. Preencha o e-mail.',
    );
    expect(entrar).not.toHaveBeenCalled();
  });

  it('não aponta erro ao sair de um campo vazio', async () => {
    await renderComProvedores(<LoginScreen />);

    await fireEvent(campoEmail(), 'blur');

    expect(screen.queryByText('Preencha o e-mail.')).not.toBeOnTheScreen();
  });

  it('valida o e-mail ao sair do campo', async () => {
    await renderComProvedores(<LoginScreen />);

    await fireEvent.changeText(campoEmail(), 'joana@escola');
    await fireEvent(campoEmail(), 'blur');

    expect(
      screen.getByText('Digite um e-mail válido, como nome@escola.edu.br.'),
    ).toBeOnTheScreen();
  });

  it('entra com e-mail e senha', async () => {
    entrar.mockResolvedValue({});
    await renderComProvedores(<LoginScreen />);

    await preencher('joana@escola.edu.br', 'segredo1');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));

    expect(entrar).toHaveBeenCalledWith('joana@escola.edu.br', 'segredo1');
  });

  it('mostra e anuncia o erro de credenciais', async () => {
    entrar.mockRejectedValue({ code: 'invalid_credentials' });
    await renderComProvedores(<LoginScreen />);

    await preencher('joana@escola.edu.br', 'errada123');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));

    const mensagem = 'E-mail ou senha incorretos. Confira e tente novamente.';
    expect(await screen.findByRole('alert')).toHaveTextContent(mensagem);
    expect(anuncio).toHaveBeenCalledWith(mensagem);
  });

  it('avisa quando não há conexão', async () => {
    entrar.mockRejectedValue(new TypeError('Network request failed'));
    await renderComProvedores(<LoginScreen />);

    await preencher('joana@escola.edu.br', 'segredo1');
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Sem conexão com a internet. Verifique e tente de novo.',
    );
  });

  it('na criação de conta, mostra a regra e recusa senha fraca', async () => {
    await renderComProvedores(<LoginScreen />);

    await fireEvent.press(
      screen.getByRole('tab', { name: 'Modo Criar conta' }),
    );
    expect(
      screen.getByText(
        'A senha precisa ter 8 ou mais caracteres, com letras e números.',
      ),
    ).toBeOnTheScreen();

    await preencher('joana@escola.edu.br', 'abc');
    await fireEvent.press(screen.getByRole('button', { name: 'Criar conta' }));

    expect(criarConta).not.toHaveBeenCalled();
    expect(
      screen.getByLabelText(/^Senha, obrigatório\. Erro: A senha precisa/),
    ).toBeOnTheScreen();
  });

  it('cria a conta e avisa quando é preciso confirmar o e-mail', async () => {
    criarConta.mockResolvedValue({ precisaConfirmar: true });
    await renderComProvedores(<LoginScreen />);

    await fireEvent.press(
      screen.getByRole('tab', { name: 'Modo Criar conta' }),
    );
    await preencher('joana@escola.edu.br', 'escola2026');
    await fireEvent.press(screen.getByRole('button', { name: 'Criar conta' }));

    expect(criarConta).toHaveBeenCalledWith(
      'joana@escola.edu.br',
      'escola2026',
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /Enviamos um link de confirmação/,
    );
  });

  it('mostra e oculta a senha com rótulo acessível', async () => {
    await renderComProvedores(<LoginScreen />);

    await fireEvent.press(screen.getByLabelText('Mostrar senha'));
    expect(screen.getByLabelText('Ocultar senha')).toBeOnTheScreen();
  });
});
