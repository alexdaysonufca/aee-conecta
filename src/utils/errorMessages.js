// Traduz erros técnicos em mensagens claras, que dizem o que fazer.

export const MENSAGEM_SEM_CONEXAO =
  'Sem conexão com a internet. Verifique e tente de novo.';

export const MENSAGEM_GENERICA = 'Algo deu errado. Tente de novo em instantes.';

const MUITAS_TENTATIVAS =
  'Muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.';

const EMAIL_JA_CADASTRADO =
  'Este e-mail já tem uma conta. Toque em Entrar para acessar.';

const MENSAGENS_POR_CODIGO = {
  invalid_credentials: 'E-mail ou senha incorretos. Confira e tente novamente.',
  user_already_exists: EMAIL_JA_CADASTRADO,
  email_exists: EMAIL_JA_CADASTRADO,
  weak_password:
    'A senha precisa ter 8 ou mais caracteres, com letras e números.',
  email_not_confirmed:
    'Confirme seu e-mail pelo link que enviamos e tente de novo.',
  email_address_invalid: 'Digite um e-mail válido, como nome@escola.edu.br.',
  over_email_send_rate_limit: MUITAS_TENTATIVAS,
  over_request_rate_limit: MUITAS_TENTATIVAS,
  signup_disabled: 'O cadastro de novas contas está desativado no momento.',
  NADA_EXCLUIDO: 'Não foi possível excluir. Atualize a lista e tente de novo.',
  PGRST301: 'Sua sessão expirou. Entre de novo para continuar.',
  PGRST116: 'Este atendimento não foi encontrado. Ele pode ter sido excluído.',
};

const PADRAO_FALHA_DE_REDE =
  /network request failed|failed to fetch|fetch failed|network error/i;

export function traduzirErro(erro) {
  if (!erro) {
    return null;
  }
  if (erro.code && MENSAGENS_POR_CODIGO[erro.code]) {
    return MENSAGENS_POR_CODIGO[erro.code];
  }
  if (
    erro.name === 'AuthRetryableFetchError' ||
    PADRAO_FALHA_DE_REDE.test(String(erro.message ?? ''))
  ) {
    return MENSAGEM_SEM_CONEXAO;
  }
  return MENSAGEM_GENERICA;
}
