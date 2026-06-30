"use client"
import { useState } from "react";

export function Formulario() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `
Olá, gostaria de solicitar um ajuda.

Nome: ${nome}
Telefone: ${telefone}

Assunto: ${assunto}

Mensagem:
${mensagem}
`;

    const url = `https://wa.me/5516991731306?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-bold text-slate-700">
            Nome
          </label>
          <input
            type="text"
            placeholder="Seu nome"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-slate-700">
            Telefone
          </label>
          <input
            type="tel"
            placeholder="(16) 99999-9999"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Assunto
        </label>
        <select
          value={assunto}
          onChange={(e) => setAssunto(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
        >
          <option>Orçamento</option>
          <option>Dúvida sobre serviço</option>
          <option>Produtos à venda</option>
          <option>Área do cliente</option>
          <option>Outro assunto</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-slate-700">
          Mensagem
        </label>
        <textarea
          rows={5}
          placeholder="Descreva o serviço, problema ou dúvida..."
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-orange-600 px-6 py-4 font-black text-white shadow-sm transition hover:bg-orange-700"
      >
        Enviar mensagem
      </button>
    </form>
  );
}
