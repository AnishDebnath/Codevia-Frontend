import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import {
  FindFriendsSvg,
  HangoutSvg,
  MeetPeopleSvg,
} from './AuthIllustrations';

interface AuthProps {
  onSignUp: () => void;
  onLogin: () => void;
  onSocialAuth?: () => void;
}

const SLIDES = [
  {
    title: 'Find Friends & Get Inspiration',
    subtitle:
      'Discover creative people, share your everyday moods, and stay inspired.',
    Illustration: FindFriendsSvg,
  },
  {
    title: 'Meet Awesome People & Enjoy Yourself',
    subtitle:
      'Join conversations that matter and build real friendships across the globe.',
    Illustration: MeetPeopleSvg,
  },
  {
    title: 'Hangout with Friends',
    subtitle:
      'Chat, react, and keep your favorite circle close wherever you go.',
    Illustration: HangoutSvg,
  },
];

export function Auth({ onSignUp, onLogin }: AuthProps) {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];
  const ActiveIllustration = current.Illustration;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 pt-10 pb-[calc(28px+env(safe-area-inset-bottom,0px))] text-center md:px-2 md:py-6">
      {/* Custom Brand-Themed SVG Illustration */}
      <div
        className="flex h-[220px] w-full max-w-[300px] cursor-pointer items-center justify-center sm:h-[240px] sm:max-w-[320px] lg:h-[260px] lg:max-w-[340px]"
        onClick={() => setSlide((prev) => (prev + 1) % SLIDES.length)}
        role="img"
        aria-label={current.title}
      >
        <ActiveIllustration />
      </div>

      {/* Title & Subtitle */}
      <h1 className="mt-5 max-w-[300px] text-[1.25rem] leading-[1.3] font-bold tracking-[-0.02em] text-[var(--text-primary)] lg:max-w-[360px] lg:text-[1.45rem]">
        {current.title}
      </h1>
      <p className="mt-2.5 max-w-[290px] text-[0.875rem] leading-[1.55] text-[var(--text-secondary)] lg:max-w-[340px] lg:text-[0.9375rem]">
        {current.subtitle}
      </p>

      {/* Dots */}
      <div
        className="mt-6 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Feature slides"
      >
        {SLIDES.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={index === slide}
            aria-label={`Slide ${index + 1}`}
            onClick={() => setSlide(index)}
            className={cn(
              'h-1.5 cursor-pointer rounded-full border-none p-0 transition-all duration-300',
              index === slide
                ? 'w-6 bg-[var(--primary)]'
                : 'w-1.5 bg-[var(--border)] hover:bg-[var(--text-muted)]',
            )}
          />
        ))}
      </div>

      {/* Join Now + Sign in */}
      <div className="mt-7 flex w-full max-w-[320px] flex-col items-center gap-3.5">
        <button
          type="button"
          onClick={onSignUp}
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border-none px-6 text-[0.875rem] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985] active:brightness-85 lg:h-12 lg:text-[0.9375rem]"
          style={{ background: 'var(--eq-gradient)' }}
        >
          Join Now
        </button>

        <button
          type="button"
          onClick={onLogin}
          className="cursor-pointer border-none bg-transparent py-1 text-[0.875rem] font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)] hover:underline"
        >
          Sign in
        </button>
      </div>
    </div>
  );
}
