import { Metadata } from "next";
import { Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Área do Cliente",
  description:
    "Portal do cliente da Retífica Estação em desenvolvimento.",
};

export default function PageAreaDoCliente() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-slate-50 px-5">
      <div className="text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-orange-100">
          <Wrench className="h-12 w-12 text-orange-600" />
        </div>

        <h1 className="mt-8 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Área do Cliente
        </h1>

        <p className="mt-4 text-lg font-medium text-slate-600">
          Em desenvolvimento.
        </p>

        <p className="mt-2 text-slate-500">
          Estamos preparando a melhor experiência para nossos clientes.
        </p>
      </div>
    </main>
  );
}