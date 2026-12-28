export interface MoodItem {
  id: string;
  name: string;
  avatar: string;
  image?: string;
  emoji?: string;
  isAdd?: boolean;
}

export interface PostComment {
  id: string;
  authorName: string;
  avatar: string;
  text: string;
  timeAgo: string;
}

export interface FeedPost {
  id: string;
  authorName: string;
  handle: string;
  timeAgo: string;
  avatar: string;
  caption: string;
  images: string[];
  likes: number;
  comments: string;
  previewComments: PostComment[];
  reposts: number;
  views: string;
  liked?: boolean;
}

export interface SuggestedUser {
  id: string;
  name: string;
  handle: string;
  avatar: string;
}
