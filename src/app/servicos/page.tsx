import { Metadata } from "next";
import Link from "next/link";
import { getServicos } from "../_services/servicosApi";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Conheça os serviços realizados pela Retífica Estação em motores, cabeçotes, blocos, virabrequins e montagem.",
};

type PageServicosProps = {
  searchParams: Promise<{
    search?: string;
  }>;
};

function formatCurrency(value: number | string | null) {
  const numberValue = Number(value ?? 0);

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(numberValue);
}

export default async function PageServicos({
  searchParams,
}: PageServicosProps) {
  const { search = "" } = await searchParams;

  const servicos = await getServicos();

  const termo = search.trim().toLocaleLowerCase("pt-BR");

  const servicosFiltrados = termo
    ? servicos.filter((servico) => {
        const nomeServico = String(servico.servico ?? "").toLocaleLowerCase(
          "pt-BR",
        );

        const linha = String(servico.linha ?? "").toLocaleLowerCase("pt-BR");

        return nomeServico.includes(termo) || linha.includes(termo);
      })
    : servicos;

  return (
    <main className="bg-slate-50">
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="rounded-md bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400 ring-1 ring-orange-500/30">
              Nossos serviços
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Serviços especializados para cuidar do seu motor do jeito certo.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Na Retífica Estação, cada serviço é realizado com atenção,
              precisão e transparência, desde a avaliação inicial até a entrega.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-black uppercase tracking-widest text-orange-600">
            Tabela de serviços
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
            Consulte nossos principais serviços
          </h2>

          <p className="mt-3 max-w-3xl leading-8 text-slate-600">
            Os valores podem variar conforme avaliação técnica, estado da peça e
            aplicação do motor.
          </p>
        </div>

        <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <form action="/servicos">
            <label
              htmlFor="search"
              className="mb-3 block text-sm font-black uppercase tracking-widest text-orange-600"
            >
              Buscar serviço
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="search"
                name="search"
                type="text"
                placeholder="Digite o nome do serviço ou linha..."
                defaultValue={search}
                className="w-full rounded-2xl border border-slate-300 px-5 py-4 text-base font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
              />

              <button
                type="submit"
                className="rounded-2xl bg-orange-600 px-6 py-4 font-black text-white transition hover:bg-orange-700"
              >
                Buscar
              </button>

              {search ? (
                <Link
                  href="/servicos"
                  className="rounded-2xl border border-slate-300 px-6 py-4 text-center font-black text-slate-700 transition hover:border-orange-500 hover:text-orange-600"
                >
                  Limpar
                </Link>
              ) : null}
            </div>
          </form>

          <p className="mt-3 text-sm text-slate-500">
            {servicosFiltrados.length} serviço(s) encontrado(s)
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse">
              <thead className="bg-slate-950">
                <tr>
                  <th className="px-6 py-5 text-left text-sm font-black uppercase tracking-widest text-orange-400">
                    Serviço
                  </th>

                  <th className="px-6 py-5 text-left text-sm font-black uppercase tracking-widest text-orange-400">
                    Linha
                  </th>

                  <th className="px-6 py-5 text-right text-sm font-black uppercase tracking-widest text-orange-400">
                    Valor
                  </th>

                  <th className="px-6 py-5 text-right text-sm font-black uppercase tracking-widest text-orange-400">
                    Orçamento
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {servicosFiltrados.length > 0 ? (
                  servicosFiltrados.map((servico) => (
                    <tr
                      key={servico.id}
                      className="transition hover:bg-orange-50/60"
                    >
                      <td className="px-6 py-5">
                        <p className="font-black text-slate-900">
                          {servico.servico}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700">
                          {servico.linha || "Não informado"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <strong className="text-lg font-black text-orange-600">
                          {formatCurrency(servico.valor)}
                        </strong>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <Link
                          href={`https://wa.me/5516991731306?text=${encodeURIComponent(
                            `Olá! Gostaria de solicitar orçamento para o serviço: ${servico.servico}`,
                          )}`}
                          target="_blank"
                          className="inline-flex rounded-xl bg-orange-600 px-4 py-3 text-sm font-black text-white transition hover:bg-orange-700"
                        >
                          Solicitar
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-10 text-center text-slate-600"
                    >
                      Nenhum serviço encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* O restante da página pode continuar igual */}
    </main>
  );
}