import {
  validarAtendimento,
  validarCampoAtendimento,
  validarEmail,
  validarSenha,
} from '../src/utils/validators';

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

describe('validarAtendimento', () => {
  const valido = {
    nome_estudante: 'Ana Souza',
    turma_ou_curso: '5º ano B',
    tipo_barreira_id: 1,
    recurso_acessibilidade: 'Intérprete de Libras',
    observacoes: '',
  };

  it('aceita um atendimento válido', () => {
    expect(Object.values(validarAtendimento(valido)).every((e) => !e)).toBe(
      true,
    );
  });

  it('aponta campos obrigatórios vazios (ignorando espaços)', () => {
    const erros = validarAtendimento({
      ...valido,
      nome_estudante: '   ',
      tipo_barreira_id: null,
    });
    expect(erros.nome_estudante).toBe('Preencha o nome do estudante.');
    expect(erros.tipo_barreira_id).toBe('Escolha o tipo de barreira.');
  });

  it('respeita os mesmos limites do banco', () => {
    expect(validarCampoAtendimento('nome_estudante', 'A')).toMatch(
      /pelo menos 2/,
    );
    expect(
      validarCampoAtendimento('recurso_acessibilidade', 'x'.repeat(161)),
    ).toMatch(/no máximo 160/);
    expect(validarCampoAtendimento('observacoes', 'x'.repeat(501))).toMatch(
      /no máximo 500/,
    );
    expect(validarCampoAtendimento('turma_ou_curso', 'A')).toBeNull();
  });
});
