export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  name: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  owner: GitHubUser;
  default_branch: string;
}

export interface GitHubContent {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size: number;
  url: string;
  sha: string;
  download_url?: string;
}

export interface GitHubFileContent extends GitHubContent {
  type: 'file';
  download_url: string;
}

export interface GitHubDirContent extends GitHubContent {
  type: 'dir';
}

export interface Company {
  name: string;
  imageCount: number;
}

export interface Image {
  name: string;
  size: number;
  url: string;
  publicUrl: string;
  sha: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: GitHubUser | null;
  token: string | null;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'pending' | 'uploading' | 'success' | 'error';
}
