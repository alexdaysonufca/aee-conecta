// Testes de segurança (Row Level Security) do banco do AEE Conecta.
// Usa as APIs de Auth e REST do Supabase, as mesmas usadas pelo app.
//
// Uso:
//   node --env-file=.env --env-file=.env.test.local scripts/test-rls.mjs
//
// Variáveis necessárias:
//   EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_KEY (.env)
//   RLS_USER_A_EMAIL, RLS_USER_A_PASSWORD,
//   RLS_USER_B_EMAIL, RLS_USER_B_PASSWORD (.env.test.local)

const env = (nome) => {
  const valor = process.env[nome];
  if (!valor) {
    console.error(`Variável ausente: ${nome}`);
    process.exit(2);
  }
  return valor;
};

const URL_BASE = env('EXPO_PUBLIC_SUPABASE_URL').replace(/\/$/, '');
const CHAVE = env('EXPO_PUBLIC_SUPABASE_KEY');
const TABELA = `${URL_BASE}/rest/v1/atendimentos_aee`;
const TIPOS = `${URL_BASE}/rest/v1/tipos_barreira`;
const MARCADOR = 'Teste RLS';

let aprovados = 0;
let reprovados = 0;

function verificar(condicao, descricao, detalhe = '') {
  if (condicao) {
    aprovados += 1;
    console.log(`  OK    ${descricao}`);
  } else {
    reprovados += 1;
    console.log(`  FALHA ${descricao}${detalhe ? ` – ${detalhe}` : ''}`);
  }
}

async function requisicao(url, { metodo = 'GET', token, corpo } = {}) {
  const headers = {
    apikey: CHAVE,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const resposta = await fetch(url, {
    method: metodo,
    headers,
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const texto = await resposta.text();
  let dados = null;
  try {
    dados = texto ? JSON.parse(texto) : null;
  } catch {
    dados = texto;
  }
  return { status: resposta.status, dados };
}

async function entrar(email, senha) {
  const login = await requisicao(
    `${URL_BASE}/auth/v1/token?grant_type=password`,
    { metodo: 'POST', corpo: { email, password: senha } },
  );
  if (login.status === 200) return login.dados;

  const cadastro = await requisicao(`${URL_BASE}/auth/v1/signup`, {
    metodo: 'POST',
    corpo: { email, password: senha },
  });
  if (cadastro.status === 200 && cadastro.dados?.access_token) {
    return cadastro.dados;
  }
  throw new Error(
    `Não foi possível entrar com ${email}: ` +
      `${cadastro.status} ${JSON.stringify(cadastro.dados)}`,
  );
}

const semLinhas = (r) =>
  r.status >= 400 || (Array.isArray(r.dados) && r.dados.length === 0);

async function limpar(token) {
  await requisicao(
    `${TABELA}?nome_estudante=like.${encodeURIComponent(`${MARCADOR}*`)}`,
    { metodo: 'DELETE', token },
  );
}

async function main() {
  console.log('Testes de RLS – AEE Conecta\n');

  const a = await entrar(env('RLS_USER_A_EMAIL'), env('RLS_USER_A_PASSWORD'));
  const b = await entrar(env('RLS_USER_B_EMAIL'), env('RLS_USER_B_PASSWORD'));
  const idA = a.user.id;

  await limpar(a.access_token);

  try {
    console.log('Visitante sem login');
    verificar(
      semLinhas(await requisicao(`${TABELA}?select=id`)),
      'não lê atendimentos',
    );
    verificar(
      semLinhas(await requisicao(`${TIPOS}?select=id`)),
      'não lê tipos de barreira',
    );

    console.log('\nUsuário A (dono)');
    const tipos = await requisicao(`${TIPOS}?select=id,nome&order=ordem`, {
      token: a.access_token,
    });
    verificar(
      tipos.status === 200 && tipos.dados.length === 5,
      'lê os 5 tipos de barreira',
      JSON.stringify(tipos.dados),
    );

    const novo = await requisicao(TABELA, {
      metodo: 'POST',
      token: a.access_token,
      corpo: {
        nome_estudante: `${MARCADOR} Estudante`,
        turma_ou_curso: 'Turma de teste',
        tipo_barreira_id: tipos.dados[0].id,
        recurso_acessibilidade: 'Recurso de teste',
      },
    });
    const registro = novo.dados?.[0];
    verificar(novo.status === 201, 'insere um atendimento', novo.status);
    verificar(registro?.user_id === idA, 'o banco preenche user_id com A');
    verificar(registro?.status === 'Pendente', 'status padrão é Pendente');

    const id = registro.id;
    const doRegistro = `${TABELA}?id=eq.${id}`;

    const lidoA = await requisicao(doRegistro, { token: a.access_token });
    verificar(lidoA.dados?.length === 1, 'lê o próprio atendimento');

    const editado = await requisicao(doRegistro, {
      metodo: 'PATCH',
      token: a.access_token,
      corpo: { status: 'Em andamento' },
    });
    verificar(
      editado.dados?.length === 1 && editado.dados[0].status === 'Em andamento',
      'atualiza o próprio atendimento',
    );
    verificar(
      new Date(editado.dados?.[0]?.updated_at) > new Date(registro.updated_at),
      'trigger atualiza updated_at',
    );

    const invalido = await requisicao(TABELA, {
      metodo: 'POST',
      token: a.access_token,
      corpo: {
        nome_estudante: 'A',
        turma_ou_curso: 'Turma de teste',
        tipo_barreira_id: tipos.dados[0].id,
        recurso_acessibilidade: 'Recurso de teste',
      },
    });
    verificar(
      invalido.status === 400,
      'recusa nome com menos de 2 caracteres',
      invalido.status,
    );

    console.log('\nUsuário B (outra pessoa)');
    const lidoB = await requisicao(doRegistro, { token: b.access_token });
    verificar(semLinhas(lidoB), 'não vê o atendimento de A');

    const editadoB = await requisicao(doRegistro, {
      metodo: 'PATCH',
      token: b.access_token,
      corpo: { status: 'Concluído' },
    });
    verificar(semLinhas(editadoB), 'não edita o atendimento de A');

    const excluidoB = await requisicao(doRegistro, {
      metodo: 'DELETE',
      token: b.access_token,
    });
    verificar(semLinhas(excluidoB), 'não exclui o atendimento de A');

    const intacto = await requisicao(doRegistro, { token: a.access_token });
    verificar(
      intacto.dados?.[0]?.status === 'Em andamento',
      'atendimento de A continua intacto',
    );

    const falsificado = await requisicao(TABELA, {
      metodo: 'POST',
      token: b.access_token,
      corpo: {
        user_id: idA,
        nome_estudante: `${MARCADOR} Falsificado`,
        turma_ou_curso: 'Turma de teste',
        tipo_barreira_id: tipos.dados[0].id,
        recurso_acessibilidade: 'Recurso de teste',
      },
    });
    verificar(
      falsificado.status >= 400,
      'não insere atendimento em nome de A',
      falsificado.status,
    );

    console.log('\nUsuário A (exclusão)');
    const excluidoA = await requisicao(doRegistro, {
      metodo: 'DELETE',
      token: a.access_token,
    });
    verificar(excluidoA.dados?.length === 1, 'exclui o próprio atendimento');
  } finally {
    await limpar(a.access_token);
  }

  console.log(`\n${aprovados} aprovado(s), ${reprovados} reprovado(s).`);
  process.exit(reprovados ? 1 : 0);
}

main().catch((erro) => {
  console.error(`\nErro: ${erro.message}`);
  process.exit(1);
});
