import { env } from '@/config/env';
import type { FeedPost, MoodItem, SuggestedUser } from './types';

export const INITIAL_MOODS: MoodItem[] = [
  {
    id: 'add-mood',
    name: '+ Add Mood',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces',
    isAdd: true,
  },
  {
    id: 'mood-maria',
    name: 'Maria Jones',
    emoji: '😊',
    avatar:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-dave',
    name: 'Dave Hardison',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-san',
    name: 'San Mark',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-nora',
    name: 'Nora Patel',
    emoji: '☕',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-liam',
    name: 'Liam Carter',
    emoji: '🎧',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-elena',
    name: 'Elena Kim',
    emoji: '✨',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-arjun',
    name: 'Arjun Rao',
    emoji: '🏙️',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-chloe',
    name: 'Chloe Brooks',
    emoji: '🌸',
    avatar:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=520&fit=crop',
  },
  {
    id: 'mood-kai',
    name: 'Kai Sato',
    emoji: '🌊',
    avatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&h=120&fit=crop&crop=faces',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=520&fit=crop',
  },
];

export const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    authorName: 'Dave Hardison',
    handle: '@dave_hardison',
    timeAgo: '15min ago',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces',
    caption: `${env.appName} makes connecting with others feel more natural and fun.`,
    images: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1280&h=720&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900&h=900&fit=crop',
    ],
    likes: 34600,
    comments: '2.1k',
    previewComments: [
      {
        id: 'c-1',
        authorName: 'Maria Jones',
        avatar:
          'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=faces',
        text: 'Love the energy in this shot!',
        timeAgo: '10m',
      },
      {
        id: 'c-2',
        authorName: 'Liam Carter',
        avatar:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces',
        text: 'Best weekend crew right here.',
        timeAgo: '6m',
      },
    ],
    reposts: 6300,
    views: '2.1M',
    liked: true,
  },
  {
    id: 'post-2',
    authorName: 'San Mark',
    handle: '@san_mark',
    timeAgo: '2hrs ago',
    avatar:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces',
    caption: 'Golden hour coffee runs hit different when the crew shows up.',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&h=760&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900&h=760&fit=crop',
    ],
    likes: 12400,
    comments: '842',
    previewComments: [
      {
        id: 'c-3',
        authorName: 'Nora Patel',
        avatar:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces',
        text: 'Need to join the next morning run.',
        timeAgo: '1h',
      },
      {
        id: 'c-4',
        authorName: 'Arjun Rao',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces',
        text: 'That spot never misses.',
        timeAgo: '42m',
      },
    ],
    reposts: 1900,
    views: '418k',
  },
];

export const SUGGESTED_USERS: SuggestedUser[] = [
  {
    id: 'sug-1',
    name: 'Maria Jones',
    handle: '@maria_jones',
    avatar:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&h=120&fit=crop&crop=faces',
  },
  {
    id: 'sug-2',
    name: 'Liam Carter',
    handle: '@liam_carter',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces',
  },
  {
    id: 'sug-3',
    name: 'Nora Patel',
    handle: '@nora_patel',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces',
  },
];

export function formatCount(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return String(value);
}
