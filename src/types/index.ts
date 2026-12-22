export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
