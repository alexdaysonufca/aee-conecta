import { validarEmail, validarSenha } from '../src/utils/validators';

describe('validarEmail', () => {
  it('exige o e-mail', () => {
    expect(validarEmail('   ')).toBe('Preencha o e-mail.');
  });

  it('recusa formato inválido', () => {
    expect(validarEmail('joana@escola')).toMatch(/e-mail válido/);
  });

  it('aceita e-mail válido, ignorando espaços nas pontas', () => {
    expect(validarEmail('  joana@escola.edu.br ')).toBeNull();
  });
});

describe('validarSenha', () => {
  it('exige a senha', () => {
    expect(validarSenha('')).toBe('Preencha a senha.');
  });

  it('no login, aceita qualquer senha preenchida', () => {
    expect(validarSenha('abc')).toBeNull();
  });

  it.each(['abc123', 'abcdefgh', '12345678'])(
    'na criação de conta, recusa senha fraca (%s)',
    (senha) => {
      expect(validarSenha(senha, { nova: true })).toMatch(/8 ou mais/);
    },
  );

  it('na criação de conta, aceita 8+ caracteres com letras e números', () => {
    expect(validarSenha('escola2026', { nova: true })).toBeNull();
  });
});
