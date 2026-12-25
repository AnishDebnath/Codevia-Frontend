import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesRight } from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';

interface WelcomeProps {
  onContinue: () => void;
}

export function Welcome({ onContinue }: WelcomeProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-between px-6 pt-8 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-center md:flex-none md:items-start md:px-0 md:py-6 md:text-left">
      <div className="flex flex-1 flex-col items-center justify-center md:flex-none md:items-start">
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

        <h1 className="mt-4 max-w-[290px] text-[1.5rem] leading-[1.22] font-bold tracking-[-0.025em] text-[var(--text-primary)] md:max-w-[300px] md:text-[1.5rem] lg:max-w-[360px] lg:text-[1.75rem] xl:max-w-[420px] xl:text-[2.125rem]">
          Connect with friends on{' '}
          <span className="text-[var(--primary)]">{env.appName}</span>
        </h1>
        <p className="mt-2.5 max-w-[270px] text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] md:max-w-[290px] lg:max-w-[340px] lg:text-[0.9375rem] xl:text-[1rem]">
          Share your updates and create new moments with your circle.
        </p>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 md:mt-6 md:max-w-[280px] lg:h-12 lg:max-w-[320px] lg:text-[0.9375rem] xl:max-w-[340px]"
        style={{ background: 'var(--eq-gradient)' }}
      >
        <span>Continue</span>
        <FontAwesomeIcon
          icon={faAnglesRight}
          className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </button>
    </div>
  );
}
