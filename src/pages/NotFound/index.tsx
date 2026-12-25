import { Link } from 'react-router-dom';
import { ROUTES } from '@/routes';

export function NotFoundPage() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4 text-center">
      <h1 className="text-4xl font-bold text-[var(--text-primary)]">404</h1>
      <p className="text-[var(--text-secondary)]">Page not found.</p>
      <Link
        to={ROUTES.HOME}
        className="rounded-full bg-[var(--primary)] px-5 py-2 text-sm font-semibold text-white no-underline hover:bg-[var(--primary-hover)]"
      >
        Back to home
      </Link>
    </section>
  );
}
