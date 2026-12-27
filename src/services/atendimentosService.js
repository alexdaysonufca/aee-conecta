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
