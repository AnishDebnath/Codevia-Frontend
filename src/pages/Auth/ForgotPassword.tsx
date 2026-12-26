import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faEye,
  faEyeSlash,
} from '@fortawesome/free-regular-svg-icons';
import {
  faArrowRight,
  faCheck,
  faLock,
} from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';

export type ForgotStep = 'email' | 'password' | 'success';

interface ForgotPasswordProps {
  step: ForgotStep;
  onStepChange: (step: ForgotStep) => void;
  onSignIn: () => void;
}

export function ForgotPassword({
  step,
  onStepChange,
  onSignIn,
}: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onStepChange('password');
  };

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onStepChange('success');
  };

  return (
    <div className="flex w-full flex-1 flex-col justify-center px-5 py-8 md:flex-none md:px-2 md:py-6">
      <AnimatePresence mode="wait">
        {step === 'email' && (
          <motion.form
            key="reset-email"
            onSubmit={handleEmailSubmit}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col"
          >
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 select-none">
                <img
                  src={logo}
                  alt={env.appName}
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)]">
                  {env.appName}
                </span>
              </div>

              <h1 className="mt-4 text-[1.35rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Reset your Password
              </h1>
              <p className="mt-1.5 max-w-[300px] text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                Enter the email address associated with your account, and
                we&apos;ll send you instructions to reset your password.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-1.5"
            >
              <label
                htmlFor="reset-email"
                className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
              >
                Email
              </label>
              <div className="relative flex items-center">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="pointer-events-none absolute left-3 text-[13px] text-[var(--text-muted)]"
                />
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-3 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                />
              </div>
            </motion.div>

            <motion.button
              type="submit"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
              style={{ background: 'var(--eq-gradient)' }}
            >
              <span>Send Reset Link</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-[12px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </motion.button>
          </motion.form>
        )}

        {step === 'password' && (
          <motion.form
            key="reset-password"
            onSubmit={handlePasswordSubmit}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col"
          >
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 select-none">
                <img
                  src={logo}
                  alt={env.appName}
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <span className="text-[1.35rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)]">
                  {env.appName}
                </span>
              </div>

              <h1 className="mt-4 text-[1.35rem] leading-tight font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                Create a New Password
              </h1>
              <p className="mt-1.5 max-w-[290px] text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                Enter a new password for your account.
              </p>
            </div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.07, delayChildren: 0.02 },
                },
              }}
              className="flex flex-col gap-3"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -18 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="flex flex-col gap-1"
              >
                <label
                  htmlFor="new-password"
                  className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
                >
                  New Password
                </label>
                <div className="relative flex items-center">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="pointer-events-none absolute left-3 text-[12px] text-[var(--text-muted)]"
                  />
                  <input
                    id="new-password"
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)]/70 pr-10 pl-9 text-[0.875rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)] focus:bg-[var(--bg-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    aria-label={showNew ? 'Hide password' : 'Show password'}
                    className="absolute right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
                  >
                    <FontAwesomeIcon
                      icon={showNew ? faEyeSlash : faEye}
                      className="text-[13px]"
                    />
                  </button>
                </div>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -18 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="flex flex-col gap-1"
              >
                <label
                  htmlFor="confirm-new-password"
                  className="text-[0.75rem] font-semibold text-[var(--text-primary)]"
                >
                  Confirm New Password
                </label>
                <div className="relative flex items-center">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="pointer-events-none absolute left-3 text-[12px] text-[var(--text-muted)]"
                  />
                  <input
                    id="confirm-new-password"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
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

              <motion.p
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { duration: 0.3 } },
                }}
                className="flex items-start gap-2 pt-0.5 text-[0.76rem] leading-snug text-[var(--text-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]" />
                <span>
                  Use at least 8 characters with a mix of letters and numbers.
                </span>
              </motion.p>
            </motion.div>

            <motion.button
              type="submit"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group mt-6 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
              style={{ background: 'var(--eq-gradient)' }}
            >
              <span>Reset Password</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="text-[12px] transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </motion.button>
          </motion.form>
        )}

        {step === 'success' && (
          <motion.div
            key="reset-success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)]">
                <FontAwesomeIcon icon={faCheck} className="text-[16px]" />
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 text-[1.35rem] font-bold tracking-[-0.025em] text-[var(--text-primary)]"
            >
              Password Reset!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="mt-1.5 max-w-[270px] text-[0.84rem] leading-relaxed text-[var(--text-secondary)]"
            >
              Your password has been updated. You can now sign in with your new
              password.
            </motion.p>

            <motion.button
              type="button"
              onClick={onSignIn}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 inline-flex h-11 w-full max-w-[200px] cursor-pointer items-center justify-center rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
              style={{ background: 'var(--eq-gradient)' }}
            >
              Sign in
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
