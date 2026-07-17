import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { GitHubUser, GitHubRepository, GitHubContent, GitHubFileContent } from '../../types';

const GITHUB_API_BASE = 'https://api.github.com';
const REPO_OWNER = 'jsdnlb';
const REPO_NAME = 'content-library';

class GitHubApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: GITHUB_API_BASE,
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });
  }

  setToken(token: string) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  clearToken() {
    delete this.client.defaults.headers.common['Authorization'];
  }

  async getUser(): Promise<GitHubUser> {
    const response = await this.client.get('/user');
    return response.data;
  }

  async getRepository(): Promise<GitHubRepository> {
    const response = await this.client.get(`/repos/${REPO_OWNER}/${REPO_NAME}`);
    return response.data;
  }

  async getStorageBranchContents(path: string = ''): Promise<GitHubContent[]> {
    const response = await this.client.get(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contents/storage/${path}?ref=storage`
    );
    return response.data;
  }

  async createFolder(folderName: string): Promise<void> {
    const response = await this.client.put(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contents/storage/${folderName}/.gitkeep`,
      {
        message: `Create folder: ${folderName}`,
        content: btoa(''),
        branch: 'storage',
      }
    );
    return response.data;
  }

  async uploadFile(
    path: string,
    content: string,
    message: string
  ): Promise<void> {
    const response = await this.client.put(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contents/storage/${path}`,
      {
        message,
        content,
        branch: 'storage',
      }
    );
    return response.data;
  }

  async deleteFile(path: string, sha: string, message: string): Promise<void> {
    const response = await this.client.delete(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contents/storage/${path}`,
      {
        data: {
          message,
          sha,
          branch: 'storage',
        },
      }
    );
    return response.data;
  }

  async getFileContent(path: string): Promise<GitHubFileContent> {
    const response = await this.client.get(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contents/storage/${path}?ref=storage`
    );
    return response.data;
  }

  getPublicUrl(company: string, filename: string): string {
    return `https://${REPO_OWNER}.github.io/${REPO_NAME}/${company}/${filename}`;
  }
}

export const githubApi = new GitHubApiService();
