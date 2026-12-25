import { AuthHeader } from './AuthHeader';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

interface AuthPageProps {
  mode: 'login' | 'signup';
}

export function AuthPage({ mode }: AuthPageProps) {
  return (
    <div
      className="flex min-h-dvh w-full flex-col items-center justify-start bg-[var(--bg-primary)] px-6 pt-12 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-[var(--text-primary)] md:justify-center md:py-10"
      style={{
        backgroundImage:
          'radial-gradient(circle at 0% 0%, color-mix(in srgb, var(--eq-blue-light) 11%, transparent) 0%, transparent 45%), radial-gradient(circle at 100% 100%, color-mix(in srgb, var(--eq-blue-light) 10%, transparent) 0%, transparent 45%)',
      }}
    >
      <div className="w-full max-w-[420px] md:max-w-[440px] md:rounded-3xl md:border md:border-[var(--border)] md:bg-[var(--surface)] md:p-9 md:shadow-[0_20px_50px_rgba(23,32,51,0.08)] lg:max-w-[460px] lg:p-10">
        <AuthHeader mode={mode} />
        {mode === 'login' ? <LoginForm /> : <SignupForm />}
      </div>
    </div>
  );
}
