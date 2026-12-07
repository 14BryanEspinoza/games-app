const STACK = ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 8'] as const;

export default function App() {
  return (
    <main className="grid min-h-dvh place-items-center bg-bg p-6">
      <section className="glass-panel w-full max-w-xl rounded-card p-8 text-center shadow-glow sm:p-12">
        <p className="text-xs font-semibold tracking-[0.35em] text-primary uppercase">
          Games App v2
        </p>

        <h1 className="mt-4 text-3xl font-extrabold text-balance sm:text-4xl">
          Toolchain listo
        </h1>

        <p className="mt-3 text-sm text-text-muted sm:text-base">
          Fase 0 completada. La capa de dominio arranca en la fase 1.
        </p>

        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {STACK.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted"
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs text-text-muted">
          v1: HangmanGame y Games · v2: este proyecto
        </p>
      </section>
    </main>
  );
}
