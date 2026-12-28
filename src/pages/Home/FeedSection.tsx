import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faComment as faCommentRegular,
  faEye,
  faStar as faStarRegular,
} from '@fortawesome/free-regular-svg-icons';
import {
  faChevronLeft,
  faChevronRight,
  faEllipsisVertical,
  faRetweet,
  faStar as faStarSolid,
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/utils/cn';
import { formatCount } from './data';
import type { FeedPost } from './types';

interface FeedSectionProps {
  posts: FeedPost[];
  likedIds: Record<string, boolean>;
  repostedIds: Record<string, boolean>;
  onToggleLike: (postId: string) => void;
  onToggleRepost: (postId: string) => void;
}

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0.72,
    scale: 1.03,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 0.72,
    scale: 0.97,
  }),
};

function PostMediaCarousel({
  images,
  caption,
}: {
  images: string[];
  caption: string;
}) {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const total = images.length;
  const hasMultiple = total > 1;
  const activeSrc = images[activeIndex];
  const activeRatio = ratios[activeSrc] ?? 4 / 3.4;

  const recordRatio = (src: string, img: HTMLImageElement) => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    const nextRatio = img.naturalWidth / img.naturalHeight;
    setRatios((prev) =>
      prev[src] === nextRatio ? prev : { ...prev, [src]: nextRatio },
    );
  };

  const goTo = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(total - 1, nextIndex));
    if (clamped === activeIndex) return;
    setSlide([clamped, clamped > activeIndex ? 1 : -1]);
  };

  if (!hasMultiple) {
    return (
      <div
        className="mt-3 overflow-hidden rounded-[22px] bg-[var(--bg-secondary)]"
        style={{
          aspectRatio: String(activeRatio),
          transition: 'aspect-ratio 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src={images[0]}
          alt={caption}
          onLoad={(e) => recordRatio(images[0], e.currentTarget)}
          className="block h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className="group relative mt-3 overflow-hidden rounded-[22px] bg-[var(--bg-secondary)] select-none"
      style={{
        aspectRatio: String(activeRatio),
        transition: 'aspect-ratio 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <motion.div
        className="relative h-full w-full cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.14}
        onDragEnd={(_, info) => {
          if (info.offset.x < -40 || info.velocity.x < -260) {
            goTo(activeIndex + 1);
          } else if (info.offset.x > 40 || info.velocity.x > 260) {
            goTo(activeIndex - 1);
          }
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={activeSrc}
            src={activeSrc}
            alt={`${caption} (${activeIndex + 1} of ${total})`}
            custom={direction}
            variants={SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.32, ease: 'easeOut' },
              scale: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
            }}
            onLoad={(e) => recordRatio(activeSrc, e.currentTarget)}
            draggable={false}
            className="absolute inset-0 block h-full w-full object-cover"
            style={{ willChange: 'transform, opacity' }}
          />
        </AnimatePresence>
      </motion.div>

      <span
        className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-xl border border-white/60 bg-white/78 px-2.5 py-1 text-[0.72rem] font-bold leading-none tabular-nums text-[var(--text-primary)]"
        style={{
          backdropFilter: 'blur(12px) saturate(160%)',
          WebkitBackdropFilter: 'blur(12px) saturate(160%)',
          boxShadow:
            'inset 0 1px 0 rgba(255,255,255,0.85), 0 2px 8px rgba(15,23,42,0.12)',
        }}
      >
        <span className="relative inline-flex h-[13px] w-[15px] items-center justify-center overflow-hidden text-[var(--primary)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={activeIndex}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {String(activeIndex + 1).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="text-[var(--text-muted)]">/</span>
        <span className="font-semibold text-[var(--text-secondary)]">
          {String(total).padStart(2, '0')}
        </span>
      </span>

      <AnimatePresence>
        {activeIndex > 0 && (
          <motion.button
            key="prev"
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Previous image"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 left-2.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 active:scale-95"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="text-[12px]" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeIndex < total - 1 && (
          <motion.button
            key="next"
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Next image"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 right-2.5 z-10 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-none bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65 active:scale-95"
          >
            <FontAwesomeIcon icon={faChevronRight} className="text-[12px]" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(idx)}
            aria-label={`View image ${idx + 1} of ${total}`}
            className={cn(
              'h-1.5 cursor-pointer rounded-full border-none p-0 transition-all duration-300 ease-out',
              idx === activeIndex
                ? 'w-5 bg-white'
                : 'w-1.5 bg-white/55 hover:bg-white/80',
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function FeedSection({
  posts,
  likedIds,
  repostedIds,
  onToggleLike,
  onToggleRepost,
}: FeedSectionProps) {
  return (
    <section className="flex flex-col" aria-label="Feed">
      {posts.map((post, index) => {
        const isLiked = Boolean(likedIds[post.id]);
        const isReposted = Boolean(repostedIds[post.id]);
        const likeDelta = (isLiked ? 1 : 0) - (post.liked ? 1 : 0);
        const likeCount = post.likes + likeDelta;
        const repostCount = post.reposts + (isReposted ? 1 : 0);

        return (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.4,
              delay: index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              'px-4 pb-4 md:py-4',
              index === 0 ? 'pt-2' : 'border-t border-[var(--border)] pt-3.5',
            )}
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={post.avatar}
                  alt={post.authorName}
                  className="h-10 w-10 shrink-0 rounded-full bg-[var(--bg-tertiary)] object-cover"
                />
                <div className="flex min-w-0 flex-col">
                  <div className="flex min-w-0 flex-nowrap items-baseline gap-1.5">
                    <span className="truncate text-[0.92rem] font-bold text-[var(--text-primary)]">
                      {post.authorName}
                    </span>
                    <span className="shrink-0 whitespace-nowrap text-[0.74rem] text-[var(--text-muted)]">
                      {post.timeAgo}
                    </span>
                  </div>
                  <span className="truncate text-[0.78rem] text-[var(--text-secondary)]">
                    {post.handle}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label={`More options for ${post.authorName}'s post`}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
              >
                <FontAwesomeIcon icon={faEllipsisVertical} className="text-[16px]" />
              </button>
            </div>

            <p className="mt-2.5 text-[0.92rem] leading-[1.45] text-[var(--text-primary)]">
              {post.caption}
            </p>

            <PostMediaCarousel images={post.images} caption={post.caption} />

            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-[18px]">
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-pressed={isLiked}
                  aria-label={`Star post (${formatCount(likeCount)})`}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-none bg-transparent px-0.5 py-1 text-[0.8rem] font-medium transition-all hover:text-[var(--text-primary)] active:scale-92',
                    isLiked
                      ? 'text-[var(--eq-gold)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  <FontAwesomeIcon
                    icon={isLiked ? faStarSolid : faStarRegular}
                    className="text-[18px]"
                  />
                  <span>{formatCount(likeCount)}</span>
                </button>

                <button
                  type="button"
                  aria-label={`Comment (${post.comments})`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-none bg-transparent px-0.5 py-1 text-[0.8rem] font-medium text-[var(--text-secondary)] transition-all hover:text-[var(--text-primary)] active:scale-92"
                >
                  <FontAwesomeIcon icon={faCommentRegular} className="text-[17px]" />
                  <span>{post.comments}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleRepost(post.id)}
                  aria-pressed={isReposted}
                  aria-label={`Repost (${formatCount(repostCount)})`}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-none bg-transparent px-0.5 py-1 text-[0.8rem] font-medium transition-all hover:text-[var(--text-primary)] active:scale-92',
                    isReposted
                      ? 'text-[var(--primary)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  <FontAwesomeIcon icon={faRetweet} className="text-[17px]" />
                  <span>{formatCount(repostCount)}</span>
                </button>
              </div>

              <span
                className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-[var(--text-muted)]"
                aria-label={`${post.views} views`}
              >
                <FontAwesomeIcon icon={faEye} className="text-[16px]" />
                <span>{post.views}</span>
              </span>
            </div>

            {post.previewComments.length > 0 && (
              <>
                <div className="mt-3 flex flex-col gap-2">
                  {post.previewComments.slice(0, 2).map((comment) => (
                    <div key={comment.id} className="flex items-start gap-2">
                      <img
                        src={comment.avatar}
                        alt={comment.authorName}
                        className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[var(--bg-tertiary)] object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1 rounded-xl rounded-tl-sm bg-[var(--bg-secondary)] px-2.5 py-1.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-[0.76rem] font-semibold text-[var(--text-primary)]">
                            {comment.authorName}
                          </span>
                          <span className="shrink-0 text-[0.68rem] text-[var(--text-muted)]">
                            {comment.timeAgo}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[0.8rem] leading-[1.35] text-[var(--text-secondary)]">
                          {comment.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label={`See all ${post.comments} comments`}
                  className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-xl border-none bg-transparent px-1 py-1 text-[0.76rem] font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--bg-secondary)]"
                >
                  <span>See all {post.comments} comments</span>
                  <FontAwesomeIcon icon={faChevronRight} className="text-[11px]" />
                </button>
              </>
            )}
          </motion.article>
        );
      })}
    </section>
  );
}
