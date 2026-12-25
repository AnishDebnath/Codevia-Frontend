import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { ROUTES } from '@/routes';
import { cn } from '@/utils/cn';
import { Auth } from './Auth';
import { ImageSlider } from './ImageSlider';
import { Welcome } from './Welcome';

type WelcomeStep = 'welcome' | 'auth';

export function WelcomePage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<WelcomeStep>('welcome');
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('signup');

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
          'relative z-20 flex flex-1 flex-col justify-center bg-[var(--bg-primary)] md:mt-0 md:-ml-7 md:min-h-dvh md:rounded-t-none md:rounded-l-[30px] md:px-9 md:py-8 lg:px-14 xl:px-20',
          step === 'welcome' && '-mt-7 rounded-t-[30px]',
        )}
      >
        {step === 'auth' && (
          <motion.button
            type="button"
            onClick={() => setStep('welcome')}
            aria-label="Back"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute top-4 left-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] md:top-6 md:left-7"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="text-[15px]" />
          </motion.button>
        )}

        <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center lg:max-w-[440px]">
          <AnimatePresence mode="wait">
            {step === 'welcome' ? (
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
            ) : (
                <motion.div
                key="auth"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-start md:justify-center"
              >
                <Auth
                  initialTab={authTab}
                  onComplete={() => navigate(ROUTES.HOME)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
