import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';

const SLIDER_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=900&h=1200&fit=crop&crop=top',
    alt: 'Smiling friend connecting on phone',
  },
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&h=1200&fit=crop&crop=center',
    alt: 'Friends laughing together outdoors',
  },
  {
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&h=1200&fit=crop&crop=top',
    alt: 'Creator sharing a daily mood',
  },
];

export function IntroImageSlider() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[62dvh] min-h-[380px] w-full bg-[var(--bg-primary)] sm:h-[64dvh] md:h-full md:min-h-dvh">
      {/* Image layer masked directly so alpha reaches 0 before container edge */}
      <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_0%,#000_64%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_64%,transparent_98%)] md:[mask-image:linear-gradient(to_right,#000_0%,#000_62%,transparent_95%)] md:[-webkit-mask-image:linear-gradient(to_right,#000_0%,#000_62%,transparent_95%)]">
        {SLIDER_IMAGES.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700',
              index === slide ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      </div>

      {/* Slider dots */}
      <div
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-10"
        role="tablist"
        aria-label="Gallery slides"
      >
        {SLIDER_IMAGES.map((item, index) => (
          <button
            key={item.src}
            type="button"
            role="tab"
            aria-selected={index === slide}
            aria-label={`Image ${index + 1}`}
            onClick={() => setSlide(index)}
            className={cn(
              'h-1.5 cursor-pointer rounded-full border-none p-0 transition-all duration-300',
              index === slide
                ? 'w-6 bg-[var(--text-primary)]'
                : 'w-1.5 bg-[var(--text-primary)]/30',
            )}
          />
        ))}
      </div>
    </div>
  );
}
