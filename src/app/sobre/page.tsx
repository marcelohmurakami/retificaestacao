import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a história da Retífica Estação, nossa equipe, estrutura e compromisso com a qualidade.",
};

const diferenciais = [
  "Atendimento transparente",
  "Equipamentos especializados",
  "Equipe experiente",
  "Compromisso com a qualidade",
  "Garantia dos serviços realizados",
  "Acompanhamento durante todo o processo",
];

const numeros = [
  {
    valor: "+20",
    descricao: "anos de experiência",
  },
  {
    valor: "+500",
    descricao: "motores atendidos",
  },
  {
    valor: "100%",
    descricao: "compromisso com a qualidade",
  },
];

export default function PageSobre() {
  return (
    <main className="bg-slate-50">
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-4xl">
            <span className="rounded-md bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400 ring-1 ring-orange-500/30">
              Conheça nossa história
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Uma empresa construída com trabalho, confiança e paixão por motores.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              A Retífica Estação nasceu com o objetivo de oferecer serviços de
              qualidade, atendimento honesto e soluções confiáveis para clientes
              que precisam recuperar o desempenho e a durabilidade de seus motores.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-widest text-orange-600">
              Nossa história
            </p>

            <h2 className="mt-3 text-4xl font-black text-slate-900">
              Mais do que uma retífica.
            </h2>

            <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600">
              <p>
                Aqui você pode contar a história da empresa, quando ela foi
                fundada, quem iniciou o negócio e como ele cresceu ao longo dos anos.
              </p>

              <p>
                Fale sobre os desafios enfrentados, os investimentos realizados
                e os valores que fazem parte da cultura da empresa.
              </p>

              <p>
                Histórias reais criam conexão e passam muito mais confiança do
                que apenas listar serviços.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/empresa.jpg"
              alt="Foto da empresa"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {numeros.map((item) => (
              <div
                key={item.descricao}
                className="rounded-3xl border border-slate-200 p-8 text-center shadow-sm"
              >
                <h2 className="text-5xl font-black text-orange-600">
                  {item.valor}
                </h2>

                <p className="mt-3 font-semibold text-slate-600">
                  {item.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-black uppercase tracking-widest text-orange-600">
              Diferenciais
            </p>

            <h2 className="mt-3 text-3xl font-black text-slate-900">
              O que faz a diferença no nosso trabalho
            </h2>

            <div className="mt-8 space-y-4">
              {diferenciais.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-black text-orange-700">
                    ✓
                  </div>

                  <span className="font-bold text-slate-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-slate-950 p-8 text-white">
            <p className="text-sm font-black uppercase tracking-widest text-orange-400">
              Garantia e qualidade
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Compromisso com cada serviço realizado.
            </h2>

            <p className="mt-5 leading-8 text-slate-300">
              Trabalhamos com processos técnicos, conferências rigorosas e foco
              total na satisfação do cliente.
            </p>

            <p className="mt-5 leading-8 text-slate-300">
              Nosso objetivo é entregar um serviço que gere tranquilidade,
              segurança e confiança para quem depende do veículo no dia a dia.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="font-bold text-orange-300">
                Garantia dos serviços realizados
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                Personalize aqui conforme a política de garantia da sua empresa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div>
          <p className="text-center text-sm font-black uppercase tracking-widest text-orange-600">
            Nossa estrutura
          </p>

          <h2 className="mt-3 text-center text-4xl font-black text-slate-900">
            Conheça nossa oficina
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-slate-600">
            Mostre sua estrutura, máquinas, equipe e ambiente de trabalho.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl bg-slate-200"
              >
                <Image
                  src={`/galeria/${item}.jpg`}
                  alt={`Foto ${item}`}
                  width={600}
                  height={400}
                  className="h-64 w-full object-cover transition hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="rounded-3xl bg-slate-950 px-8 py-14 text-center">
          <p className="text-sm font-black uppercase tracking-widest text-orange-400">
            Vamos conversar?
          </p>

          <h2 className="mt-4 text-4xl font-black text-white">
            Precisa de um orçamento ou orientação?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Nossa equipe está pronta para entender sua necessidade e encontrar a
            melhor solução para o seu motor.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/orcamentos"
              className="rounded-xl bg-orange-600 px-8 py-4 font-black text-white transition hover:bg-orange-700"
            >
              Solicitar orçamento
            </Link>

            <Link
              href="/contato"
              className="rounded-xl border border-white/20 px-8 py-4 font-black text-white transition hover:border-orange-500 hover:text-orange-400"
            >
              Entrar em contato
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}