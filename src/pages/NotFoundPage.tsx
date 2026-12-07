import { Link } from 'react-router';

export const NotFoundPage = () => (
  <section className="mx-auto max-w-xl space-y-4 text-center">
    <h1 className="text-3xl font-extrabold text-balance text-text sm:text-4xl">
      Página no encontrada
    </h1>

    <p className="text-sm text-text-muted sm:text-base">
      La ruta que buscas no existe.
    </p>

    <Link
      to="/"
      className="inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface-muted"
    >
      Volver al inicio
    </Link>
  </section>
);
