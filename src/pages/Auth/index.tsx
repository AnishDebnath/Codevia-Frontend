import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import Grainient from '@/components/ui/Grainient';
import { ROUTES } from '@/routes';
import { cn } from '@/utils/cn';
import { Auth } from './login-signup';
import { ForgotPassword, type ForgotStep } from './ForgotPassword';
import { ImageSlider } from './ImageSlider';
import { Welcome } from './Welcome';

type WelcomeStep = 'welcome' | 'auth' | 'forgot';

interface WelcomePageProps {
  initialStep?: WelcomeStep;
  initialAuthTab?: 'login' | 'signup';
}

export function WelcomePage({
  initialStep = 'welcome',
  initialAuthTab = 'signup',
}: WelcomePageProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState<WelcomeStep>(initialStep);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>(initialAuthTab);
  const [forgotStep, setForgotStep] = useState<ForgotStep>('email');

  const handleBack = () => {
    if (step === 'forgot') {
      if (forgotStep === 'password') {
        setForgotStep('email');
        return;
      }
      setStep('auth');
      setAuthTab('login');
      return;
    }
    setStep('welcome');
  };

  const showBack = step === 'auth' || (step === 'forgot' && forgotStep !== 'success');

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] md:grid md:grid-cols-2">
      {/* Left Side (Desktop/Tablet) / Upper Side (Mobile welcome step): Image Slider */}
      <div
        className={cn(
          'relative w-full md:h-dvh',
          step !== 'welcome' && 'hidden md:block',
        )}
      >
        <ImageSlider />
      </div>

      {/* Right Side (Desktop/Tablet) / Bottom Sheet (Mobile): Content */}
      <div
        className={cn(
          'relative z-20 flex flex-1 flex-col justify-center overflow-hidden bg-[var(--bg-primary)] md:mt-0 md:-ml-7 md:min-h-dvh md:rounded-t-none md:rounded-l-[30px] md:px-9 md:py-8 lg:px-14 xl:px-20',
          step === 'welcome' && '-mt-7 rounded-t-[30px]',
        )}
      >
        {/* Flowing WebGL2 Grainient Background (Welcome step only) */}
        {step === 'welcome' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
          >
            <Grainient
              colors={['#FFFFFF', '#F5F8FF', '#DCE9FF', '#0878F8', '#FFAA18']}
              angle={55}
              flow={1.5}
              silk={0.35}
              speed={9}
              grainAmount={0.05}
              intro={false}
              lightMode
            />
          </div>
        )}

        {showBack && (
          <motion.button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-all duration-200 ease-out hover:-translate-x-0.5 hover:border-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-x-0 active:scale-95 md:top-6 md:left-7"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-[14px]" />
          </motion.button>
        )}

        <div className="relative z-10 mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center lg:max-w-[440px]">
          <AnimatePresence mode="wait">
            {step === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-center"
              >
                <Welcome
                  onGetStarted={() => {
                    setAuthTab('signup');
                    setStep('auth');
                  }}
                  onHaveAccount={() => {
                    setAuthTab('login');
                    setStep('auth');
                  }}
                />
              </motion.div>
            )}

            {step === 'auth' && (
              <motion.div
                key="auth"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-center"
              >
                <Auth
                  initialTab={authTab}
                  onForgotPassword={() => {
                    setForgotStep('email');
                    setStep('forgot');
                  }}
                  onComplete={() => navigate(ROUTES.HOME)}
                />
              </motion.div>
            )}

            {step === 'forgot' && (
              <motion.div
                key="forgot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-center"
              >
                <ForgotPassword
                  step={forgotStep}
                  onStepChange={setForgotStep}
                  onSignIn={() => {
                    setAuthTab('login');
                    setForgotStep('email');
                    setStep('auth');
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
