import { type MouseEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage } from '@fortawesome/free-regular-svg-icons';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import type { MoodItem } from './types';

interface StoryProps {
  moods: MoodItem[];
  onAddStory?: () => void;
}

export function Story({ moods, onAddStory }: StoryProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
    overscrollCollapse: false,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const myStory = moods[0];
  const otherStories = moods.slice(1);

  const handleCollapse = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    setExpanded(false);
  };

  const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (!expanded) return;
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: event.pageX - el.offsetLeft,
      startScrollLeft: el.scrollLeft,
      moved: false,
      overscrollCollapse: false,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!expanded) return;
    const el = scrollRef.current;
    if (!el || !dragState.current.active) return;
    const x = event.pageX - el.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 5) dragState.current.moved = true;

    // Pulling right while already at start edge folds stories back behind My Story
    if (dragState.current.startScrollLeft <= 2 && walk > 52) {
      dragState.current.overscrollCollapse = true;
      dragState.current.active = false;
      setIsDragging(false);
      handleCollapse();
      return;
    }

    event.preventDefault();
    el.scrollLeft = dragState.current.startScrollLeft - walk;
  };

  const stopDragging = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  return (
    <section className="relative pt-2 pb-3.5" aria-label="Stories">
      {/* Scrollable/draggable row containing My Story + all other stories */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar flex items-start px-4 select-none ${
          expanded
            ? `overflow-x-auto pr-12 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`
            : 'overflow-hidden'
        }`}
      >
        {/* My Story card (scrolls along when dragging; strictly triggers onAddStory) */}
        {myStory && (
          <button
            type="button"
            onClick={(event) => {
              if (dragState.current.moved || dragState.current.overscrollCollapse) {
                event.preventDefault();
                dragState.current.moved = false;
                dragState.current.overscrollCollapse = false;
                return;
              }
              onAddStory?.();
            }}
            aria-label="Add your story"
            className="group relative z-30 flex w-[88px] shrink-0 cursor-inherit flex-col items-center gap-1.5 border-none bg-transparent p-0 text-center text-[var(--text-primary)]"
          >
            <span className="relative flex h-[112px] w-[88px] items-center justify-center overflow-hidden rounded-[18px] border-[1.5px] border-dashed border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-[0.97]">
              <img
                src={myStory.avatar}
                alt=""
                draggable={false}
                className="absolute top-2 left-2 h-[26px] w-[26px] rounded-full border-2 border-[var(--bg-primary)] bg-[var(--bg-tertiary)] object-cover"
              />
              <FontAwesomeIcon icon={faImage} className="text-[20px]" />
            </span>
            <span className="w-full truncate text-[0.7rem] leading-tight font-semibold text-[var(--text-primary)]">
              + Add Story
            </span>
          </button>
        )}

        {/* Other Stories: fan out L->R when expanded, collect R->L behind My Story when collapsed */}
        {otherStories.map((story, idx) => {
          const isPeek = idx < 3;
          const collapsedMargin = isPeek ? (idx === 0 ? -68 : -70) : -88;
          const expandedMargin = 10;

          return (
            <motion.button
              key={story.id}
              type="button"
              onClick={(event) => {
                if (!expanded) {
                  setExpanded(true);
                  return;
                }
                if (dragState.current.moved || dragState.current.overscrollCollapse) {
                  event.preventDefault();
                  dragState.current.moved = false;
                  dragState.current.overscrollCollapse = false;
                }
              }}
              initial={false}
              animate={{
                marginLeft: expanded ? expandedMargin : collapsedMargin,
                scale: expanded ? 1 : isPeek ? 1 - (idx + 1) * 0.06 : 0.85,
                opacity: expanded ? 1 : isPeek ? 1 - idx * 0.14 : 0,
              }}
              transition={{
                duration: expanded ? 0.44 : 0.34,
                ease: [0.22, 1, 0.36, 1],
                delay: expanded
                  ? Math.min(idx * 0.028, 0.16)
                  : Math.min((otherStories.length - 1 - idx) * 0.018, 0.09),
              }}
              style={{
                zIndex: 25 - idx,
                pointerEvents: expanded || isPeek ? 'auto' : 'none',
                willChange: 'margin-left, transform, opacity',
              }}
              className="group flex w-[88px] shrink-0 origin-left cursor-inherit flex-col items-center gap-1.5 border-none bg-transparent p-0 text-center text-[var(--text-primary)]"
            >
              <span className="relative block h-[112px] w-[88px] overflow-hidden rounded-[18px] border-2 border-[var(--bg-primary)] bg-[var(--bg-secondary)] transition-transform duration-150 group-hover:-translate-y-0.5 group-active:scale-[0.97]">
                <img
                  src={story.image ?? ''}
                  alt={`${story.name}'s story`}
                  draggable={false}
                  className="block h-full w-full object-cover"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/10" />
                <img
                  src={story.avatar}
                  alt=""
                  draggable={false}
                  className="absolute top-2 left-2 h-[26px] w-[26px] rounded-full border-2 border-[var(--bg-primary)] bg-[var(--bg-tertiary)] object-cover"
                />
              </span>

              <motion.span
                initial={false}
                animate={{ opacity: expanded ? 1 : 0 }}
                transition={{
                  duration: expanded ? 0.28 : 0.14,
                  delay: expanded ? Math.min(0.12 + idx * 0.02, 0.26) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full truncate text-[0.7rem] leading-tight font-semibold text-[var(--text-primary)]"
              >
                {story.name}
              </motion.span>
            </motion.button>
          );
        })}

        {/* Modern social-app hint beside collapsed stack */}
        <motion.button
          type="button"
          onClick={() => setExpanded(true)}
          initial={false}
          animate={{
            opacity: expanded ? 0 : 1,
            x: expanded ? -12 : 4,
            scale: expanded ? 0.85 : 1,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{
            pointerEvents: expanded ? 'none' : 'auto',
          }}
          className="group flex h-[112px] shrink-0 cursor-pointer items-center justify-start gap-2.5 border-none bg-transparent pl-3 p-0 text-left"
        >
          <span className="flex flex-col items-start">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[0.8rem] font-bold leading-tight text-[var(--text-primary)]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <span>{otherStories.length} new stories</span>
            </span>
            <span className="mt-0.5 text-[0.68rem] text-[var(--text-muted)]">
              From your circle
            </span>
          </span>

          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:border-[var(--primary)]">
            <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
          </span>
        </motion.button>
      </div>

      {/* Always-reachable pinned right-edge collapse button matching collapsed chevron style */}
      <motion.div
        initial={false}
        animate={{
          opacity: expanded ? 1 : 0,
          x: expanded ? 0 : 12,
        }}
        transition={{
          duration: 0.3,
          delay: expanded ? 0.18 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ pointerEvents: expanded ? 'auto' : 'none' }}
        className="absolute top-2 right-0 z-30 flex h-[112px] items-center justify-end bg-gradient-to-l from-[var(--bg-primary)] via-[var(--bg-primary)]/90 to-transparent pr-3 pl-6"
      >
        <button
          type="button"
          onClick={handleCollapse}
          aria-label="Collapse stories"
          className="group inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] transition-all duration-150 hover:-translate-x-0.5 hover:border-[var(--primary)] active:scale-95"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="text-[11px]" />
        </button>
      </motion.div>
    </section>
  );
}
