import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt } from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';

interface WelcomeProps {
  onGetStarted: () => void;
  onHaveAccount: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Welcome({ onGetStarted, onHaveAccount }: WelcomeProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-between px-6 pt-8 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-center md:flex-none md:items-start md:px-0 md:py-6 md:text-left">
      <div className="flex flex-1 flex-col items-center justify-center md:flex-none md:items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          className="inline-flex items-center gap-2.5 select-none"
        >
          <img
            src={logo}
            alt={env.appName}
            className="h-9 w-9 shrink-0 object-contain lg:h-10 lg:w-10"
          />
          <span className="text-[1.5rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)] lg:text-[1.625rem] xl:text-[1.875rem]">
            {env.appName}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, delay: 0.08, ease: EASE }}
          className="mt-4 max-w-[290px] text-[1.5rem] leading-[1.22] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:max-w-[300px] md:text-[1.5rem] lg:max-w-[360px] lg:text-[1.75rem] xl:max-w-[420px] xl:text-[2.125rem]"
        >
          Connect with friends on{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: 'var(--eq-gradient)' }}
          >
            {env.appName}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.42, delay: 0.16, ease: EASE }}
          className="mt-2.5 max-w-[270px] text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] md:max-w-[290px] lg:max-w-[340px] lg:text-[0.9375rem] xl:text-[1rem]"
        >
          Share your updates and create new moments with your circle.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26, delay: 0.24 }}
        className="mt-6 flex w-full flex-col gap-2.5 md:max-w-[300px] lg:max-w-[320px] xl:max-w-[340px]"
      >
        <button
          type="button"
          onClick={onGetStarted}
          className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none bg-[var(--accent)] px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] lg:h-12 lg:text-[0.9375rem]"
        >
          <FontAwesomeIcon
            icon={faBolt}
            className="text-[13px] transition-transform duration-200 group-hover:scale-110"
          />
          <span>Get Started</span>
        </button>

        <button
          type="button"
          onClick={onHaveAccount}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-[var(--primary)]/45 bg-[var(--surface)] px-6 text-[0.875rem] font-semibold text-[var(--primary)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] lg:h-12 lg:text-[0.9375rem]"
        >
          I already have an account
        </button>
      </motion.div>
    </div>
  );
}
