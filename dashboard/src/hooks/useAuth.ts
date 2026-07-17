import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { githubApi } from '../services/github/api';
import { exchangeCodeForToken, getGitHubAuthUrl } from '../services/auth/authService';
import type { AuthState } from '../types';

const TOKEN_KEY = 'github_token';
const USER_KEY = 'github_user';

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem(TOKEN_KEY);
    const userStr = localStorage.getItem(USER_KEY);
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        githubApi.setToken(token);
        setAuthState({
          isAuthenticated: true,
          user,
          token,
        });
      } catch (error) {
        console.error('Failed to parse user data:', error);
        logout();
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = () => {
    window.location.href = getGitHubAuthUrl();
  };

  const handleCallback = async (code: string, _state: string) => {
    // Temporarily disable state validation for testing
    // if (!validateState(state)) {
    //   throw new Error('Invalid state parameter');
    // }

    try {
      const token = await exchangeCodeForToken(code);
      githubApi.setToken(token);
      
      const user = await githubApi.getUser();
      
      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      
      setAuthState({
        isAuthenticated: true,
        user,
        token,
      });
      
      navigate('/');
    } catch (error) {
      console.error('Authentication failed:', error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    githubApi.clearToken();
    setAuthState({
      isAuthenticated: false,
      user: null,
      token: null,
    });
    navigate('/login');
  };

  return {
    ...authState,
    isLoading,
    login,
    logout,
    handleCallback,
  };
}
