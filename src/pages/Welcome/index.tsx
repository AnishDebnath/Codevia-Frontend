import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faAnglesRight,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { ROUTES } from '@/routes';
import { cn } from '@/utils/cn';
import { AuthChoiceStep } from './AuthChoiceStep';
import { DetailsStep } from './DetailsStep';
import { IntroImageSlider } from './IntroStep';

export function WelcomePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] md:grid md:grid-cols-2">
      {/* Left Side (Desktop/Tablet) / Upper Side (Mobile step 0): Image Slider */}
      <div className={cn('relative w-full', step !== 0 && 'hidden md:block')}>
        <IntroImageSlider />
      </div>

      {/* Right Side (Desktop/Tablet) / Bottom Side (Mobile): Logo + Content + Actions */}
      <div className="relative flex flex-1 flex-col justify-center md:min-h-dvh md:px-7 md:py-6 lg:px-10 xl:px-16">
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((prev) => prev - 1)}
            aria-label="Back"
            className="absolute top-4 left-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] md:top-5 md:left-5"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-[15px]" />
          </button>
        )}

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center lg:max-w-[420px] xl:max-w-[460px]">
          {step === 0 && (
            <div className="flex flex-1 flex-col items-center justify-between px-6 pt-2 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-center md:flex-none md:items-start md:px-0 md:py-6 md:text-left">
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
                onClick={() => setStep(1)}
                className="group mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 md:mt-6 md:max-w-[280px] lg:h-12 lg:max-w-[320px] lg:text-[0.9375rem] xl:max-w-[340px]"
                style={{ background: 'var(--eq-gradient)' }}
              >
                <span>Continue</span>
                <FontAwesomeIcon
                  icon={faAnglesRight}
                  className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          )}

          {step === 1 && (
            <AuthChoiceStep
              onSignUp={() => setStep(2)}
              onLogin={() => navigate(ROUTES.LOGIN)}
              onSocialAuth={() => navigate(ROUTES.HOME)}
            />
          )}

          {step === 2 && (
            <DetailsStep onComplete={() => navigate(ROUTES.HOME)} />
          )}
        </div>
      </div>
    </div>
  );
}
