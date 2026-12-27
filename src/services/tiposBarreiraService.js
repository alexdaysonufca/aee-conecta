import { supabase } from '../lib/supabase';

// Leitura da tabela de apoio tipos_barreira (somente leitura no app).
export async function listarTiposBarreira() {
  const { data, error } = await supabase
    .from('tipos_barreira')
    .select('id, nome, descricao')
    .order('ordem');
  if (error) {
    throw error;
  }
  return data;
}
