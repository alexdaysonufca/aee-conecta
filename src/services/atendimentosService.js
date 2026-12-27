import { supabase } from '../lib/supabase';

// Operações na tabela atendimentos_aee. O RLS do banco garante que cada
// pessoa só acesse os próprios registros.

const CAMPOS_LISTA = `
  id, nome_estudante, turma_ou_curso, recurso_acessibilidade, status,
  updated_at, tipos_barreira ( id, nome )
`;

// SELECT com relacionamento: traz o nome do tipo de barreira na mesma
// consulta, do mais recente para o mais antigo.
export async function listarAtendimentos() {
  const { data, error } = await supabase
    .from('atendimentos_aee')
    .select(CAMPOS_LISTA)
    .order('updated_at', { ascending: false });
  if (error) {
    throw error;
  }
  return data;
}

// DELETE que confirma a exclusão: sem linha retornada, nada foi apagado
// (registro inexistente ou de outra pessoa).
export async function excluirAtendimento(id) {
  const { data, error } = await supabase
    .from('atendimentos_aee')
    .delete()
    .eq('id', id)
    .select('id');
  if (error) {
    throw error;
  }
  if (!data || data.length === 0) {
    const erro = new Error('Nenhum atendimento foi excluído.');
    erro.code = 'NADA_EXCLUIDO';
    throw erro;
  }
}

const CAMPOS_FORMULARIO = `
  id, nome_estudante, turma_ou_curso, tipo_barreira_id,
  recurso_acessibilidade, observacoes, status
`;

// Lê um atendimento para edição. Sem linha (excluído ou de outra pessoa),
// o Supabase devolve o erro PGRST116.
export async function buscarAtendimento(id) {
  const { data, error } = await supabase
    .from('atendimentos_aee')
    .select(CAMPOS_FORMULARIO)
    .eq('id', id)
    .single();
  if (error) {
    throw error;
  }
  return data;
}

// INSERT: o banco preenche user_id (auth.uid()), datas e o id.
export async function criarAtendimento(dados) {
  const { data, error } = await supabase
    .from('atendimentos_aee')
    .insert(dados)
    .select('id')
    .single();
  if (error) {
    throw error;
  }
  return data;
}

// UPDATE: o trigger do banco atualiza updated_at.
export async function atualizarAtendimento(id, dados) {
  const { data, error } = await supabase
    .from('atendimentos_aee')
    .update(dados)
    .eq('id', id)
    .select('id')
    .single();
  if (error) {
    throw error;
  }
  return data;
}
