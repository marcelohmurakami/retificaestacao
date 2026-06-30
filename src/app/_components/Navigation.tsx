"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Serviços", href: "/servicos" },
  { name: "Produtos", href: "/produtos" },
  { name: "Orçamentos", href: "/orcamentos" },
  { name: "Sobre", href: "/sobre" },
  { name: "Contato", href: "/contato" },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação Principal"
      className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-lg transition-all"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo e Branding */}
          <Link
            href="/home"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            aria-label="Ir para a página inicial da Retífica Estação"
          >
            <Image
              width={52}
              height={52}
              src="/logo-retifica.png"
              alt="Logo da Retífica Estação"
              className="rounded-full object-cover shadow-sm"
            />
            <div className="hidden sm:block">
              <strong className="block text-lg font-extrabold tracking-tight text-slate-900">
                Retífica Estação
              </strong>
              <span className="block text-xs font-medium text-slate-500">
                Especialistas em motores
              </span>
            </div>
          </Link>

          {/* Links Desktop */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                    isActive
                      ? "bg-orange-50 text-orange-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Ações e Menu Mobile */}
          <div className="flex items-center gap-3">
            <Link
              href="/area-do-cliente"
              className="hidden rounded-full bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 transition-all hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 sm:block"
            >
              Área do cliente
            </Link>

            <Link
              href="/orcamentos"
              className="hidden sm:block rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-orange-700 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              Pedir orçamento
            </Link>

            {/* Botão Hambúrguer (Mobile) */}
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 lg:hidden"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">
                {isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              </span>
              {isMobileMenuOpen ? (
                // Ícone de X (Fechar)
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Ícone de Hambúrguer (Abrir)
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Expandido */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden" id="mobile-menu">
          <div className="space-y-1 px-4 pb-3 pt-2 sm:px-6">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)} // Fecha o menu ao clicar
                  className={`block rounded-md px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-orange-50 text-orange-600"
                      : "text-slate-700 hover:bg-slate-50 hover:text-orange-600"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            {/* Botões de Ação no Mobile */}
            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 pb-2 sm:hidden">
              <Link
                href="/area-do-cliente"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-slate-50 px-4 py-3 text-base font-semibold text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-100"
              >
                Área do cliente
              </Link>
              <Link
                href="/orcamentos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-orange-600 px-4 py-3 text-base font-bold text-white shadow-sm hover:bg-orange-700"
              >
                Pedir orçamento
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
