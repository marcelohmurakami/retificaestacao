import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orçamentos",
  description:
    "Solicite um orçamento para serviços de retífica, recuperação e manutenção de motores.",
};

export default function PageOrcamentos() {
  return (
    <main className="bg-slate-50">
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="rounded-md bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400 ring-1 ring-orange-500/30">
              Solicite um orçamento
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Conte o problema e receba uma avaliação da nossa equipe.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Quanto mais informações você fornecer, mais rápido e preciso será
              o atendimento.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-black uppercase tracking-widest text-orange-600">
              Formulário
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-900">
              Solicitação de orçamento
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Preencha os dados abaixo para que possamos entender melhor sua
              necessidade.
            </p>

            <form className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Nome
                  </label>

                  <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Telefone
                  </label>

                  <input
                    type="tel"
                    placeholder="(16) 99999-9999"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Veículo
                  </label>

                  <input
                    type="text"
                    placeholder="Ex: Gol, Hilux, F-250..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Motor
                  </label>

                  <input
                    type="text"
                    placeholder="Ex: AP 1.8, Cummins..."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Cidade
                </label>

                <input
                  type="text"
                  placeholder="Cidade / Estado"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Descreva o problema
                </label>

                <textarea
                  rows={6}
                  placeholder="Explique o problema, sintomas, histórico ou serviço desejado..."
                  className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-orange-600 px-6 py-4 font-black text-white transition hover:bg-orange-700"
              >
                Solicitar orçamento
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-950 p-8 text-white">
              <p className="text-sm font-black uppercase tracking-widest text-orange-400">
                Como funciona?
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Processo simples e transparente.
              </h2>

              <div className="mt-8 space-y-4">
                {[
                  "Você envia os detalhes do serviço",
                  "Nossa equipe analisa as informações",
                  "Entramos em contato para orientar",
                  "Apresentamos a melhor solução",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 font-black">
                      {index + 1}
                    </span>

                    <span className="font-bold text-slate-200">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8">
              <p className="text-sm font-black uppercase tracking-widest text-orange-600">
                Dica importante
              </p>

              <h2 className="mt-3 text-2xl font-black text-slate-900">
                Envie fotos pelo WhatsApp
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Fotos do motor, peças ou do veículo ajudam nossa equipe a
                entender melhor a situação e agilizam o orçamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="rounded-3xl bg-slate-950 px-8 py-12 text-center">
          <p className="text-sm font-black uppercase tracking-widest text-orange-400">
            Atendimento rápido
          </p>

          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            Prefere falar diretamente com nossa equipe?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-300">
            Entre em contato pelo WhatsApp e envie fotos, vídeos ou detalhes do
            serviço que precisa.
          </p>

          <button className="mt-8 rounded-xl bg-orange-600 px-8 py-4 font-black text-white transition hover:bg-orange-700">
            Falar no WhatsApp
          </button>
        </div>
      </section>
    </main>
  );
}