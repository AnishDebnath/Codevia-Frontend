import { AuthHeader } from './AuthHeader';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

interface AuthPageProps {
  mode: 'login' | 'signup';
}

export function AuthPage({ mode }: AuthPageProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-start bg-[var(--bg-primary)] px-6 pt-12 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-[var(--text-primary)] md:justify-center md:py-10">
      <div className="w-full max-w-[420px] lg:max-w-[440px]">
        <AuthHeader mode={mode} />
        {mode === 'login' ? <LoginForm /> : <SignupForm />}
      </div>
    </div>
  );
}
