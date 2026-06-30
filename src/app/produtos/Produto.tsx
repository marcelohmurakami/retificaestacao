import Image from "next/image";
import { getEstoque } from "../_services/estoqueApi";

export async function Produto({ termo }: any) {
  const estoque = await getEstoque();

  const produtosFiltrados = termo
    ? estoque.filter((produto) => {
        return (
          produto?.nome?.toLowerCase().includes(termo) ||
          produto?.descricao?.toLowerCase().includes(termo)
        );
      })
    : estoque;

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  }

  function formatProductName(name: string) {
    const formatted = name
      .replace(/\bvenda de\b/gi, "")
      .replace(/\bvenda\b/gi, "")
      .replace(/\(líq\.\)/gi, "")
      .replace(/\(líq\)/gi, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLocaleLowerCase("pt-BR");

    return formatted.replace(/(^|\s)(\p{L})/gu, (_, space, letter) => {
      return space + letter.toLocaleUpperCase("pt-BR");
    });
  }

  return (
    <>
      <p className="mt-3 text-sm text-slate-500">
        {produtosFiltrados.length} produto(s) encontrado(s)
      </p>
      
      {produtosFiltrados.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtosFiltrados.map((produto: any) => {
            const disponivel = produto.qtdEstoque > 0;
            const imgPath = produto.imagePath || "/images/default-img.avif";

            return (
              <article
                key={produto.id}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
              >
                <div className="relative h-64 bg-slate-100">
                  <Image
                    src={imgPath}
                    alt={produto.nome}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />

                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-black ${
                      disponivel
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {disponivel ? "Disponível" : "Indisponível"}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-black text-slate-900">
                    {formatProductName(produto.nome)}
                  </h2>

                  <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
                    {formatProductName(produto.nome)}
                  </p>

                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-slate-500">Valor</p>

                      <strong className="text-2xl font-black text-orange-600">
                        {formatCurrency(produto.valor)}
                      </strong>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-slate-500">
                        Estoque
                      </p>

                      <strong className="text-lg font-black text-slate-900">
                        {produto.qtdEstoque}
                      </strong>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/5516999999999?text=${encodeURIComponent(
                      `Olá! Tenho interesse no produto: ${produto.nome}`,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 block rounded-xl bg-orange-600 px-5 py-4 text-center font-black text-white transition hover:bg-orange-700"
                  >
                    Consultar produto
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <h2 className="text-2xl font-black text-slate-900">
            Nenhum produto encontrado
          </h2>

          <p className="mt-3 text-slate-600">
            Tente buscar por outro nome, marca, aplicação ou descrição.
          </p>
        </div>
      )}
    </>
  );
}
