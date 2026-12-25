import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faComment as faCommentRegular,
  faHeart as faHeartRegular,
} from '@fortawesome/free-regular-svg-icons';
import {
  faEllipsisVertical,
  faGhost,
  faHeart as faHeartSolid,
  faRetweet,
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

            <div className="mt-3 aspect-[4/3.4] overflow-hidden rounded-[22px] bg-[var(--bg-secondary)]">
              <img
                src={post.image}
                alt={post.caption}
                className="block h-full w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-[18px]">
                <button
                  type="button"
                  onClick={() => onToggleLike(post.id)}
                  aria-pressed={isLiked}
                  aria-label={`Like post (${formatCount(likeCount)})`}
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-none bg-transparent px-0.5 py-1 text-[0.8rem] font-medium transition-all hover:text-[var(--text-primary)] active:scale-92',
                    isLiked
                      ? 'text-[var(--eq-orange)]'
                      : 'text-[var(--text-secondary)]',
                  )}
                >
                  <FontAwesomeIcon
                    icon={isLiked ? faHeartSolid : faHeartRegular}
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
                <FontAwesomeIcon icon={faGhost} className="text-[16px]" />
                <span>{post.views}</span>
              </span>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
