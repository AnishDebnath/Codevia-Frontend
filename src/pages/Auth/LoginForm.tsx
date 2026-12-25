import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes';
import { FloatingInput } from './FloatingInput';
import { SocialAuthButtons } from './SocialAuthButtons';

export function LoginForm() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(ROUTES.HOME);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-7 flex w-full flex-col">
      <div className="flex flex-col gap-4">
        <FloatingInput
          id="login-identifier"
          label="E-mail/Phone"
          placeholder="Email/Phone"
          value={identifier}
          onChange={setIdentifier}
          autoComplete="username"
        />

        <FloatingInput
          id="login-password"
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
        />
      </div>

      <div className="mt-2.5 flex justify-end">
        <button
          type="button"
          className="cursor-pointer border-none bg-transparent text-[0.8rem] font-medium text-[var(--text-primary)] hover:text-[var(--primary)]"
        >
          Forgot Password?
        </button>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border-none bg-[var(--primary)] px-6 text-[0.9375rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985]"
      >
        Login
      </button>

      <SocialAuthButtons
        label="Or sign in with"
        onSocialClick={() => navigate(ROUTES.HOME)}
      />

      <p className="mt-6 text-center text-[0.8125rem] text-[var(--text-secondary)]">
        Don&apos;t have an Account?{' '}
        <Link
          to={ROUTES.SIGNUP}
          className="font-semibold text-[var(--primary)] no-underline hover:underline"
        >
          Sign up
        </Link>
      </p>
    </form>
  );
}
