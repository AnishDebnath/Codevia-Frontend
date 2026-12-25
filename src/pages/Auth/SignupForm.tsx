import { type FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/routes';
import { FloatingInput } from './FloatingInput';
import { SocialAuthButtons } from './SocialAuthButtons';

export function SignupForm() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate(ROUTES.HOME);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-7 flex w-full flex-col">
      <div className="flex flex-col gap-4">
        <FloatingInput
          id="signup-name"
          label="Your Full Name"
          placeholder="Your name"
          value={fullName}
          onChange={setFullName}
          autoComplete="name"
        />

        <FloatingInput
          id="signup-identifier"
          label="Email/Phone"
          placeholder="Type your email/phone"
          value={identifier}
          onChange={setIdentifier}
          autoComplete="username"
        />

        <FloatingInput
          id="signup-password"
          label="Password"
          type="password"
          placeholder="Type your password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
        />

        <FloatingInput
          id="signup-confirm-password"
          label="Confirm Password"
          type="password"
          placeholder="Retype your password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-xl border-none bg-[var(--primary)] px-6 text-[0.9375rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985]"
      >
        Join Now
      </button>

      <SocialAuthButtons
        label="Or sign up with"
        onSocialClick={() => navigate(ROUTES.HOME)}
      />

      <p className="mt-6 text-center text-[0.8125rem] leading-relaxed text-[var(--text-secondary)]">
        By using this app you agree with the{' '}
        <a
          href="#terms"
          onClick={(e) => e.preventDefault()}
          className="font-medium text-[var(--primary)] no-underline hover:underline"
        >
          Terms of Service
        </a>
      </p>
    </form>
  );
}
