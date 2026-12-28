import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faComment as faCommentRegular,
  faEye,
  faStar as faStarRegular,
} from '@fortawesome/free-regular-svg-icons';
import {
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
