import { supabase } from "../_lib/supabase";

export async function getServicos() {
  const { data: servicos, error } = await supabase
    .from("Servicos")
    .select("*")
    .eq("tipo", "servico")
    .order("servico", {ascending: true});

  if (error) throw new Error("Não foi possível obter os itens do estoque");

  return servicos;
}
