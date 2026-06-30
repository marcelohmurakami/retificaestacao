import { Metadata } from "next";
import Link from "next/link";
import { Formulario } from "./Formulario";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Retífica Estação para orçamentos, dúvidas, serviços e atendimento.",
};

const contactOptions = [
  {
    title: "WhatsApp",
    description:
      "Fale direto com nossa equipe para tirar dúvidas ou pedir orçamento.",
    value: "(16) 99173-1306",
    href: "https://wa.me/5516991731306",
  },
  {
    title: "Telefone",
    description: "Atendimento durante o horário comercial.",
    value: "(16) 3724-7336",
    href: "tel:+551637247336",
  },
];

export default function PageContato() {
  return (
    <main className="bg-slate-50">
      <section className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <span className="rounded-md bg-orange-500/10 px-3 py-1.5 text-sm font-bold text-orange-400 ring-1 ring-orange-500/30">
              Fale conosco
            </span>

            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl">
              Precisa de orçamento ou atendimento para seu motor?
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Entre em contato com a Retífica Estação. Nossa equipe está pronta
              para entender sua necessidade e orientar o melhor caminho para o
              seu serviço.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            {contactOptions.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg"
              >
                <p className="text-sm font-black uppercase tracking-widest text-orange-600">
                  {item.title}
                </p>

                <h2 className="mt-4 text-lg font-black text-slate-900">
                  {item.value}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-black uppercase tracking-widest text-orange-600">
              Envie sua solicitação
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900">
              Conte o que você precisa
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Preencha as informações abaixo para facilitar o atendimento. Se
              preferir, envie fotos do motor ou peça diretamente pelo WhatsApp.
            </p>

            <Formulario />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:p-8">
            <p className="text-sm font-black uppercase tracking-widest text-orange-400">
              Atendimento
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Horário de funcionamento
            </h2>

            <div className="mt-6 space-y-4 text-slate-300">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span>Segunda a sexta</span>
                <strong className="text-white">07:30 às 17:45</strong>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span>Sábados e domingos</span>
                <strong className="text-white">Fechado</strong>
              </div>

              <div className="flex justify-between">
                <span>Horário de almoço (FECHADO)</span>
                <strong className="text-white">11:00 às 12:30</strong>
              </div>
            </div>

            <Link
              href="https://wa.me/5516991731306"
              target="_blank"
              className="mt-8 block rounded-xl bg-orange-600 px-6 py-4 text-center font-black text-white transition hover:bg-orange-700"
            >
              Chamar no WhatsApp
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-black uppercase tracking-widest text-orange-600">
              Localização
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-900">
              Venha até a Retífica Estação
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Rua Benedito Merlino, 405, Jd. Maria Rosa - Franca/SP
            </p>

            <div className="mt-6 flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-100 text-center text-sm font-bold text-slate-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3736.739458965923!2d-47.41183432512994!3d-20.516904156851957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b0a7ab0c65a781%3A0x567c347af440bea1!2zUmV0w61maWNhIEVzdGHDp8Ojbw!5e0!3m2!1spt-BR!2sbr!4v1780174292471!5m2!1spt-BR!2sbr"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              ></iframe>
            </div>

            <Link
              href="https://maps.app.goo.gl/fAqGWuyCzXjoGmLU7"
              target="_blank"
              className="mt-6 block rounded-xl border border-slate-300 px-6 py-4 text-center font-black text-slate-800 transition hover:border-orange-600 hover:text-orange-600"
            >
              Ver rota no mapa
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
