export interface UserData {
  userId: string;
  username: string;
  profilePic: string;
  email?: string;
  firstName?: string;
  lastName?: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  notifications: boolean;
  language: string;
}

export interface AuthResponse {
  user: UserData;
  token: string;
  expiresIn: number;
}