import { Produto } from "./Produto";
import { Suspense } from "react";
import { Loading } from "../_components/loading";

type PageProdutosProps = {
  searchParams: Promise<{
    search?: string;
  }>;
};

export default async function PageProdutos({
  searchParams,
}: PageProdutosProps) {
  const { search = "" } = await searchParams;

  const termo = search.trim().toLowerCase();

  return (
    <main className="bg-slate-50">
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="rounded-md bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400 ring-1 ring-orange-500/30">
              Produtos à venda
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Peças, produtos e componentes para o seu motor.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Consulte nosso catálogo e fale com a equipe para verificar
              aplicação, disponibilidade e formas de pagamento.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <form action="/produtos">
            <label
              htmlFor="search"
              className="mb-3 block text-sm font-black uppercase tracking-widest text-orange-600"
            >
              Buscar produto
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="search"
                name="search"
                type="text"
                placeholder="Digite o nome, marca, aplicação ou descrição..."
                defaultValue={search}
                className="w-full rounded-2xl border border-slate-300 px-5 py-4 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
              />

              <button
                type="submit"
                className="rounded-2xl bg-orange-600 px-6 py-4 font-black text-white transition hover:bg-orange-700"
              >
                Buscar
              </button>
            </div>
          </form>
        </div>

        <Suspense fallback={<Loading />}>
          <Produto termo={termo} />
        </Suspense>
      </section>
    </main>
  );
}
