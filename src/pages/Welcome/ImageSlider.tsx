import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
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

export function ImageSlider() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[60dvh] min-h-[360px] w-full overflow-hidden bg-[var(--bg-secondary)] sm:h-[62dvh] md:h-dvh"
    >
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

      {/* Slider dots */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="absolute bottom-11 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 md:bottom-7"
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
      </motion.div>
    </motion.div>
  );
}
