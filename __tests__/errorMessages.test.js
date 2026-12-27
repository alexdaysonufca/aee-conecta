import {
  MENSAGEM_GENERICA,
  MENSAGEM_SEM_CONEXAO,
  traduzirErro,
} from '../src/utils/errorMessages';

describe('traduzirErro', () => {
  it.each([
    ['invalid_credentials', /E-mail ou senha incorretos/],
    ['user_already_exists', /já tem uma conta/],
    ['email_exists', /já tem uma conta/],
    ['weak_password', /8 ou mais caracteres/],
    ['email_not_confirmed', /Confirme seu e-mail/],
    ['over_email_send_rate_limit', /Muitas tentativas/],
  ])('traduz o código %s', (code, esperado) => {
    expect(traduzirErro({ code })).toMatch(esperado);
  });

  it('reconhece falha de rede', () => {
    expect(traduzirErro({ name: 'AuthRetryableFetchError' })).toBe(
      MENSAGEM_SEM_CONEXAO,
    );
    expect(traduzirErro(new TypeError('Network request failed'))).toBe(
      MENSAGEM_SEM_CONEXAO,
    );
  });

  it('usa mensagem genérica para erros desconhecidos', () => {
    expect(traduzirErro({ code: 'xyz', message: 'falha' })).toBe(
      MENSAGEM_GENERICA,
    );
  });

  it('retorna null sem erro', () => {
    expect(traduzirErro(null)).toBeNull();
  });
});
