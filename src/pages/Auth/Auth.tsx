import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faEye,
  faEyeSlash,
  faUser,
} from '@fortawesome/free-regular-svg-icons';
import {
  faArrowRight,
  faCheck,
  faLock,
} from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { cn } from '@/utils/cn';
import { AuthButtons } from './AuthButtons';

interface AuthProps {
  initialTab: 'login' | 'signup';
  onForgotPassword: () => void;
  onComplete: () => void;
}

export function Auth({
  initialTab,
  onForgotPassword,
  onComplete,
}: AuthProps) {
  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onComplete();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-1 flex-col justify-center px-5 py-8 md:flex-none md:px-2 md:py-6"
    >
      {/* Brand + Dynamic Greeting */}
      <div className="mb-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="inline-flex items-center gap-2 select-none"
        >
          <img
            src={logo}
            alt={env.appName}
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)]">
            {env.appName}
          </span>
        </motion.div>

        <motion.h1
          key={`title-${tab}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2.5 text-[1.25rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]"
        >
          {tab === 'login' ? 'Welcome back' : `Join ${env.appName}`}
        </motion.h1>
        <motion.p
          key={`sub-${tab}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="mt-0.5 max-w-[270px] text-[0.8125rem] leading-snug text-[var(--text-secondary)]"
        >
          {tab === 'login'
            ? 'Pick up where you left off with your circle.'
            : 'Share moods, connect, and hang out.'}
        </motion.p>
      </div>

      {/* Modern Segmented Pill Tabs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-1"
        role="tablist"
        aria-label="Authentication mode"
      >
        {(['login', 'signup'] as const).map((item) => {
          const isActive = tab === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(item)}
              className={cn(
                'relative h-9 cursor-pointer rounded-lg border-none bg-transparent text-[0.8125rem] font-semibold transition-colors duration-200',
                isActive
                  ? 'text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="auth-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className={cn(
                    'absolute inset-0 rounded-lg transition-colors duration-200',
                    item === 'login'
                      ? 'bg-[var(--primary)]'
                      : 'bg-[var(--accent)]',
                  )}
                />
              )}
              <span className="relative z-10">
                {item === 'login' ? 'Sign in' : 'Create account'}
              </span>
            </button>
          );
        })}
      </motion.div>

      {/* Inputs (fixed min-height keeps exact same gap between tabs and button on both tabs) */}
      <div className="mt-4 flex min-h-[280px] flex-col overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, x: 14, transition: { duration: 0.14 } }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.065, delayChildren: 0.02 },
              },
            }}
            className={cn(
              'flex flex-1 flex-col',
              tab === 'login' ? 'justify-between gap-3' : 'gap-2.5',
            )}
          >
            {tab === 'signup' && (
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="flex flex-col gap-1"
              >
                <label
                  htmlFor="welcome-name"
                  className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
                >
                  Full name
                </label>
                <div className="relative flex items-center">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="pointer-events-none absolute left-3 text-[13px] text-[var(--text-muted)]"
                  />
                  <input
                    id="welcome-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    autoComplete="name"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-3 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                  />
                </div>
              </motion.div>
            )}

            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex flex-col gap-1"
            >
              <label
                htmlFor="welcome-identifier"
                className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
              >
                {tab === 'login'
                  ? 'Username, email, or phone'
                  : 'Email or phone number'}
              </label>
              <div className="relative flex items-center">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="pointer-events-none absolute left-3 text-[13px] text-[var(--text-muted)]"
                />
                <input
                  id="welcome-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    tab === 'login'
                      ? 'Enter username, email, or phone'
                      : 'you@example.com'
                  }
                  autoComplete="username"
                  className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-3 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                />
              </div>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center justify-between">
                <label
                  htmlFor="welcome-password"
                  className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
                >
                  Password
                </label>
                {tab === 'login' && (
                  <button
                    type="button"
                    onClick={onForgotPassword}
                    className="cursor-pointer border-none bg-transparent text-[0.75rem] font-semibold text-[var(--primary)] hover:underline"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative flex items-center">
                <FontAwesomeIcon
                  icon={faLock}
                  className="pointer-events-none absolute left-3 text-[12px] text-[var(--text-muted)]"
                />
                <input
                  id="welcome-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={
                    tab === 'login' ? 'Enter your password' : 'Create a password'
                  }
                  autoComplete={
                    tab === 'login' ? 'current-password' : 'new-password'
                  }
                  className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-10 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
                >
                  <FontAwesomeIcon
                    icon={showPassword ? faEyeSlash : faEye}
                    className="text-[13px]"
                  />
                </button>
              </div>
            </motion.div>

            {tab === 'login' && (
              <>
                <motion.label
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="mt-1 flex w-fit cursor-pointer items-center gap-2.5 select-none text-[0.8rem] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] border transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--primary)] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[var(--bg-primary)]',
                      rememberMe
                        ? 'border-[var(--primary)] bg-[var(--primary)] text-white'
                        : 'border-[var(--border)] bg-[var(--surface)] text-transparent',
                    )}
                  >
                    <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                  </span>
                  <span>Keep me signed in on this device</span>
                </motion.label>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--success)]" />
                      <p className="text-[0.8rem] font-semibold leading-tight text-[var(--text-primary)]">
                        Friends are active now
                      </p>
                    </div>
                    <p className="mt-0.5 text-[0.72rem] leading-snug text-[var(--text-secondary)]">
                      See new moods &amp; posts from your circle.
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=faces"
                      alt=""
                      className="h-7 w-7 rounded-full border-2 border-[var(--bg-secondary)] object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=faces"
                      alt=""
                      className="-ml-2 h-7 w-7 rounded-full border-2 border-[var(--bg-secondary)] object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=faces"
                      alt=""
                      className="-ml-2 h-7 w-7 rounded-full border-2 border-[var(--bg-secondary)] object-cover"
                    />
                    <span className="-ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--bg-secondary)] bg-[var(--text-primary)] text-[0.625rem] font-bold text-[var(--bg-primary)]">
                      +12
                    </span>
                  </div>
                </motion.div>
              </>
            )}

            {tab === 'signup' && (
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="flex flex-col gap-1"
              >
                <label
                  htmlFor="welcome-confirm-password"
                  className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
                >
                  Confirm password
                </label>
                <div className="relative flex items-center">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="pointer-events-none absolute left-3 text-[12px] text-[var(--text-muted)]"
                  />
                  <input
                    id="welcome-confirm-password"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-10 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    className="absolute right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
                  >
                    <FontAwesomeIcon
                      icon={showConfirm ? faEyeSlash : faEye}
                      className="text-[13px]"
                    />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Primary Action Button */}
      <motion.button
        type="submit"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] lg:h-12 lg:text-[0.9375rem]',
          tab === 'login'
            ? 'bg-[var(--primary)] hover:bg-[var(--primary-hover)] focus-visible:ring-[var(--primary)]'
            : 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] focus-visible:ring-[var(--accent)]',
        )}
      >
        <span>{tab === 'login' ? 'Sign in' : 'Create account'}</span>
        <FontAwesomeIcon
          icon={faArrowRight}
          className="text-[12px] transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </motion.button>

      {/* Social Auth */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <AuthButtons
          label="Or continue with"
          onSocialClick={onComplete}
        />
      </motion.div>

      {/* Footer */}
      <div className="mt-4 min-h-[36px] overflow-hidden">
        <AnimatePresence mode="wait">
          {tab === 'login' ? (
            <motion.p
              key="footer-login"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-center text-[0.78rem] text-[var(--text-secondary)]"
            >
              New to {env.appName}?{' '}
              <button
                type="button"
                onClick={() => setTab('signup')}
                className="cursor-pointer border-none bg-transparent font-semibold text-[var(--accent)] hover:underline"
              >
                Create an account
              </button>
            </motion.p>
          ) : (
            <motion.p
              key="footer-signup"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-center text-[0.75rem] leading-snug text-[var(--text-secondary)]"
            >
              By continuing, you agree to {env.appName}&apos;s{' '}
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="font-semibold text-[var(--primary)] no-underline hover:underline"
              >
                Terms of Service
              </a>
              .
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
