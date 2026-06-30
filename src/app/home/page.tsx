import Link from "next/link";
import { Manrope } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin"],
});

export default function PageHome() {
  return (
    <main className="bg-slate-50">
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f97316,transparent_35%)] opacity-30" />

        <div className="relative mx-auto grid min-h-[calc(100vh-82px)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="mb-5 inline-flex rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-300">
              Retífica de motores em Franca e região
            </span>

            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Precisão, confiança e experiência para cuidar do seu motor.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Serviços especializados em retífica, manutenção e recuperação de
              motores, com atendimento transparente do orçamento até a entrega.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/orcamentos"
                className="rounded-full bg-orange-500 px-7 py-4 text-center font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
              >
                Solicitar orçamento
              </Link>

              <Link
                href="/servicos"
                className="rounded-full border border-white/20 px-7 py-4 text-center font-bold text-white transition hover:border-orange-400 hover:text-orange-300"
              >
                Ver serviços
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <strong className="block text-2xl font-black text-white">
                  +20
                </strong>
                <span className="text-sm text-slate-400">anos</span>
              </div>

              <div>
                <strong className="block text-2xl font-black text-white">
                  +500
                </strong>
                <span className="text-sm text-slate-400">motores</span>
              </div>

              <div>
                <strong className="block text-2xl font-black text-white">
                  100%
                </strong>
                <span className="text-sm text-slate-400">transparência</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6">
              <h2 className="text-xl font-black text-slate-900">
                Acompanhe seu serviço
              </h2>

              <p className="mt-2 text-slate-600">
                Clientes podem consultar serviços realizados, débitos em aberto
                e pagamentos.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Histórico de serviços",
                  "Débitos em aberto",
                  "Pagamento online",
                  "Status da ordem de serviço",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <span className="font-semibold text-slate-700">{item}</span>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                      Cliente
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/area-do-cliente"
                className="mt-6 block rounded-full bg-slate-900 px-6 py-4 text-center font-bold text-white transition hover:bg-slate-800"
              >
                Entrar na área do cliente
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="font-bold text-orange-600">Nossos serviços</span>

          <h2
            className={`mt-3 text-3xl font-black text-slate-900 sm:text-4xl ${manrope.className}`}
          >
            Soluções completas para motores
          </h2>

          <p className="mt-4 text-slate-600">
            Serviços feitos com cuidado técnico, equipamentos adequados e
            comunicação clara com o cliente.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            "Retífica de motores",
            "Cabeçotes",
            "Virabrequim",
            "Blocos",
            "Montagem de motores",
            "Peças e produtos",
          ].map((service) => (
            <Link
              key={service}
              href="/servicos"
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-xl font-black text-orange-600">
                ✓
              </div>

              <h3 className={`${manrope.className} text-xl font-black text-slate-900`}>{service}</h3>

              <p className="mt-3 text-slate-600">
                Conheça mais sobre esse serviço e veja como podemos ajudar.
              </p>

              <span className="mt-5 inline-block font-bold text-orange-600 group-hover:underline">
                Ver detalhes
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
