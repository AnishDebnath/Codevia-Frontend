import { env } from '@/config/env';

export function HomePage() {
  return (
    <section>
      <h1>{env.appName}</h1>
    </section>
  );
}
