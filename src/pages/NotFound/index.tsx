import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes';

export function NotFoundPage() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-4xl font-bold text-[var(--text-primary)]">404</h1>
      <p className="text-[var(--text-secondary)]">Page not found.</p>
      <Link
        to={ROUTES.HOME}
        className="inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold text-white no-underline transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.985]"
        style={{ background: 'var(--eq-gradient)' }}
      >
        Back to home
      </Link>
    </section>
  );
}
