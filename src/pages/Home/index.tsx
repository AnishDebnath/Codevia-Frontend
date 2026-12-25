import { useState } from 'react';
import {
  BottomNavbar,
  SideNavbar,
  type NavTab,
} from '@/components/common/navbar';
import {
  HEADER_AVATARS,
  INITIAL_MOODS,
  INITIAL_POSTS,
  SUGGESTED_USERS,
} from './data';
import { FeedSection } from './FeedSection';
import { HomeHeader } from './HomeHeader';
import { MoodsSection } from './MoodsSection';
import { SuggestedRail } from './SuggestedRail';

export function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({
    'post-1': true,
  });
  const [repostedIds, setRepostedIds] = useState<Record<string, boolean>>({});
  const [followedIds, setFollowedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (postId: string) => {
    setLikedIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleRepost = (postId: string) => {
    setRepostedIds((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleFollow = (userId: string) => {
    setFollowedIds((prev) => ({ ...prev, [userId]: !prev[userId] }));
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <div className="flex w-full flex-1 flex-col md:flex-row md:items-start xl:mx-auto xl:max-w-[1280px]">
        <SideNavbar activeTab={activeTab} onChangeTab={setActiveTab} />

        <div
          id="top"
          className="mx-auto w-full max-w-[600px] pb-[calc(82px+env(safe-area-inset-bottom,0px))] md:max-w-[640px] md:px-3 md:pb-8 lg:max-w-[620px] xl:min-h-dvh xl:max-w-[640px] xl:border-r xl:border-[var(--border)]"
        >
          <HomeHeader avatars={HEADER_AVATARS} />
          <MoodsSection moods={INITIAL_MOODS} />
          <FeedSection
            posts={INITIAL_POSTS}
            likedIds={likedIds}
            repostedIds={repostedIds}
            onToggleLike={toggleLike}
            onToggleRepost={toggleRepost}
          />
        </div>

        <SuggestedRail
          users={SUGGESTED_USERS}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />

        <BottomNavbar activeTab={activeTab} onChangeTab={setActiveTab} />
      </div>
    </div>
  );
}
