export default function LoginCliente() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border border-slate-700/50 bg-slate-900/80 backdrop-blur-xl p-8 shadow-2xl">
          <div className="mb-8">
            <span className="inline-flex rounded-full bg-orange-500/15 px-3 py-1 text-sm font-semibold text-orange-400">
              Área do Cliente
            </span>

            <h1 className="mt-4 text-3xl font-bold text-white">
              Bem-vindo de volta
            </h1>

            <p className="mt-2 text-slate-400">
              Consulte suas ordens de serviço, acompanhe o andamento do motor e
              visualize seu histórico de atendimentos.
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                E-mail
              </label>

              <input
                type="email"
                placeholder="seuemail@exemplo.com"
                className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Senha
              </label>

              <input
                type="password"
                placeholder="Digite sua senha"
                className="h-12 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 text-white outline-none transition focus:border-orange-500"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-orange-400 hover:text-orange-300"
              >
                Esqueceu a senha?
              </button>
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-orange-500 font-semibold text-white transition hover:bg-orange-600"
            >
              Entrar
            </button>
          </form>

          <div className="mt-8 border-t border-slate-700 pt-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-xl font-bold text-orange-400">24h</p>
                <p className="text-xs text-slate-400">Status OS</p>
              </div>

              <div>
                <p className="text-xl font-bold text-orange-400">100%</p>
                <p className="text-xs text-slate-400">Online</p>
              </div>

              <div>
                <p className="text-xl font-bold text-orange-400">PDF</p>
                <p className="text-xs text-slate-400">Relatórios</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}