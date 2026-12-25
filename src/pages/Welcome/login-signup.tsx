import { type FormEvent, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faFingerprint } from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { FloatingInput } from '@/pages/Auth/FloatingInput';
import { SocialAuthButtons } from '@/pages/Auth/SocialAuthButtons';
import { cn } from '@/utils/cn';

interface LoginSignupProps {
  initialTab: 'login' | 'signup';
  onComplete: () => void;
}

export function LoginSignup({ initialTab, onComplete }: LoginSignupProps) {
  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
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

        {/* Underline Tabs */}
        <div className="flex w-full items-center border-b border-[var(--border)]">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={cn(
              'relative mr-6 cursor-pointer border-none bg-transparent px-1 pb-2.5 text-[0.9375rem] font-semibold transition-colors',
              tab === 'login'
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
            )}
          >
            Sign in
            {tab === 'login' && (
              <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[var(--primary)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab('signup')}
            className={cn(
              'relative cursor-pointer border-none bg-transparent px-1 pb-2.5 text-[0.9375rem] font-semibold transition-colors',
              tab === 'signup'
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
            )}
          >
            Sign up
            {tab === 'signup' && (
              <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[var(--primary)]" />
            )}
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {tab === 'signup' && (
            <FloatingInput
              id="welcome-name"
              label="Your Full Name"
              placeholder="Your name"
              value={fullName}
              onChange={setFullName}
              autoComplete="name"
            />
          )}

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
            placeholder={
              tab === 'login' ? 'Enter password' : 'Type your password'
            }
            value={password}
            onChange={setPassword}
            autoComplete={
              tab === 'login' ? 'current-password' : 'new-password'
            }
          />

          {tab === 'signup' && (
            <FloatingInput
              id="welcome-confirm-password"
              label="Confirm Password"
              type="password"
              placeholder="Retype your password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              autoComplete="new-password"
            />
          )}
        </div>

        {tab === 'login' && (
          <div className="mt-2.5 flex justify-end">
            <button
              type="button"
              className="cursor-pointer border-none bg-transparent text-[0.8rem] font-medium text-[var(--text-primary)] hover:text-[var(--primary)]"
            >
              Forgot Password?
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col">
        <button
          type="submit"
          className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
          style={{ background: 'var(--eq-gradient)' }}
        >
          {tab === 'login' ? (
            <>
              <FontAwesomeIcon
                icon={faFingerprint}
                className="text-[14px] transition-transform duration-200 group-hover:scale-110"
              />
              <span>Log in</span>
            </>
          ) : (
            <>
              <span>Create Account</span>
              <FontAwesomeIcon
                icon={faCheck}
                className="text-[13px] transition-transform duration-200 group-hover:scale-110"
              />
            </>
          )}
        </button>

        <SocialAuthButtons
          label={tab === 'login' ? 'Or sign in with' : 'Or sign up with'}
          onSocialClick={onComplete}
        />

        <p className="mt-5 text-center text-[0.8125rem] text-[var(--text-secondary)]">
          {tab === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => setTab('signup')}
                className="cursor-pointer border-none bg-transparent font-semibold text-[var(--primary)] hover:underline"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setTab('login')}
                className="cursor-pointer border-none bg-transparent font-semibold text-[var(--primary)] hover:underline"
              >
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
