import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { FloatingInput } from '@/pages/Auth/FloatingInput';
import { ROUTES } from '@/routes';

interface DetailsStepProps {
  onComplete: () => void;
}

export function DetailsStep({ onComplete }: DetailsStepProps) {
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onComplete();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-1 flex-col justify-between px-6 pt-12 pb-[calc(28px+env(safe-area-inset-bottom,0px))] md:px-2 md:pt-8 md:pb-8"
    >
      <div>
        <div className="mb-5 flex items-center gap-2.5 select-none">
          <img
            src={logo}
            alt={env.appName}
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="text-[1.25rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)]">
            {env.appName}
          </span>
        </div>

        <h1 className="text-[1.375rem] leading-[1.25] font-bold tracking-[-0.02em] text-[var(--text-primary)] lg:text-[1.5rem] xl:text-[1.625rem]">
          Tell us about you
        </h1>
        <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] lg:text-[0.9375rem]">
          Add your details to finish setting up your profile.
        </p>

        <div className="mt-6 flex flex-col gap-4">
          <FloatingInput
            id="welcome-name"
            label="Your Full Name"
            placeholder="Your name"
            value={fullName}
            onChange={setFullName}
            autoComplete="name"
          />

          <FloatingInput
            id="welcome-identifier"
            label="Email/Phone"
            placeholder="Type your email/phone"
            value={identifier}
            onChange={setIdentifier}
            autoComplete="username"
          />

          <FloatingInput
            id="welcome-password"
            label="Password"
            type="password"
            placeholder="Type your password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
          />

          <FloatingInput
            id="welcome-confirm-password"
            label="Confirm Password"
            type="password"
            placeholder="Retype your password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            autoComplete="new-password"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="submit"
          className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
          style={{ background: 'var(--eq-gradient)' }}
        >
          <span>Create Account</span>
          <FontAwesomeIcon
            icon={faCheck}
            className="text-[13px] transition-transform duration-200 group-hover:scale-110"
          />
        </button>

        <p className="text-center text-[0.8125rem] text-[var(--text-secondary)]">
          Already have an account?{' '}
          <Link
            to={ROUTES.LOGIN}
            className="font-semibold text-[var(--primary)] no-underline hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </form>
  );
}
