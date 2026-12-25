import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faFingerprint } from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { SocialAuthButtons } from '@/pages/Auth/SocialAuthButtons';

interface AuthChoiceStepProps {
  onSignUp: () => void;
  onLogin: () => void;
  onSocialAuth: () => void;
}

export function AuthChoiceStep({
  onSignUp,
  onLogin,
  onSocialAuth,
}: AuthChoiceStepProps) {
  return (
    <div className="flex flex-1 flex-col justify-between px-6 pt-8 pb-[calc(28px+env(safe-area-inset-bottom,0px))] md:px-2 md:pb-8">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2.5 select-none">
          <img
            src={logo}
            alt={env.appName}
            className="h-9 w-9 shrink-0 object-contain lg:h-10 lg:w-10"
          />
          <span className="text-[1.5rem] font-extrabold leading-none tracking-[-0.025em] text-[var(--text-primary)] lg:text-[1.625rem] xl:text-[1.875rem]">
            {env.appName}
          </span>
        </div>

        <h1 className="mt-5 text-[1.375rem] leading-[1.25] font-bold tracking-[-0.02em] text-[var(--text-primary)] lg:text-[1.5rem] xl:text-[1.625rem]">
          Join your circle
        </h1>
        <p className="mt-2 max-w-[270px] text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] lg:max-w-[310px] lg:text-[0.9375rem]">
          Create a new account or sign in to pick up right where you left off.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2.5">
        <button
          type="button"
          onClick={onSignUp}
          className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
          style={{ background: 'var(--eq-gradient)' }}
        >
          <FontAwesomeIcon
            icon={faBolt}
            className="text-[13px] transition-transform duration-200 group-hover:scale-110"
          />
          <span>Sign up</span>
        </button>

        <button
          type="button"
          onClick={onLogin}
          className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--primary)]/40 bg-[var(--surface)] px-6 text-[0.875rem] font-semibold text-[var(--primary)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] lg:h-12 lg:text-[0.9375rem]"
        >
          <FontAwesomeIcon
            icon={faFingerprint}
            className="text-[14px] transition-transform duration-200 group-hover:scale-110"
          />
          <span>Log in</span>
        </button>

        <SocialAuthButtons
          label="Or continue with"
          onSocialClick={onSocialAuth}
        />
      </div>
    </div>
  );
}
