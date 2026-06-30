import { supabase } from "../_lib/supabase"

export async function getEstoque() {
  const { data: estoque, error } = await supabase.from("Estoque").select("*");

  if (error) throw new Error ("Não foi possível obter os itens do estoque")

  return estoque;
}
