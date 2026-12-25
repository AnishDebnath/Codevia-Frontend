import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage } from '@fortawesome/free-regular-svg-icons';
import type { MoodItem } from './types';

interface MoodsSectionProps {
  moods: MoodItem[];
}

export function MoodsSection({ moods }: MoodsSectionProps) {
  return (
    <section className="pt-1.5 pb-3.5" aria-label="Moods">
      <div className="no-scrollbar flex items-start gap-3 overflow-x-auto px-4 pt-1 pb-0.5">
        {moods.map((mood, index) => (
          <motion.button
            key={mood.id}
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.35,
              delay: index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex w-[102px] shrink-0 cursor-pointer flex-col items-center gap-1.5 border-none bg-transparent p-0 text-center text-[var(--text-primary)]"
          >
            {mood.isAdd ? (
              <span className="relative flex h-[126px] w-[102px] items-center justify-center overflow-hidden rounded-[22px] border-[1.5px] border-dashed border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-[0.97]">
                <img
                  src={mood.avatar}
                  alt=""
                  className="absolute top-2 left-2 h-[30px] w-[30px] rounded-full border-2 border-[var(--bg-primary)] bg-[var(--bg-tertiary)] object-cover shadow-sm"
                />
                <FontAwesomeIcon icon={faImage} className="text-[22px]" />
              </span>
            ) : (
              <span className="relative block h-[126px] w-[102px] overflow-hidden rounded-[22px] bg-[var(--bg-secondary)] transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-[0.97]">
                <img
                  src={mood.image}
                  alt={`${mood.name}'s mood`}
                  className="block h-full w-full object-cover"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/15" />
                <img
                  src={mood.avatar}
                  alt=""
                  className="absolute top-2 left-2 h-[30px] w-[30px] rounded-full border-2 border-[var(--bg-primary)] bg-[var(--bg-tertiary)] object-cover shadow-sm"
                />
              </span>
            )}
            <span className="w-full truncate text-[0.72rem] leading-tight font-semibold text-[var(--text-primary)]">
              {mood.name}
              {mood.emoji ? ` ${mood.emoji}` : ''}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
