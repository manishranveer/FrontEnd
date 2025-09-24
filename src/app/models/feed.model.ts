export interface Feed {
  id: string;
  userId: string;
  username: string;
  userProfilePic: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  likes: number;
  comments: number;
  shares: number;
  createdAt: Date;
  updatedAt?: Date;
  isLiked: boolean;
  isShared: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  username: string;
  userProfilePic: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Like {
  id: string;
  postId: string;
  userId: string;
  username: string;
  userProfilePic: string;
  createdAt: Date;
}