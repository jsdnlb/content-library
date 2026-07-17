const GITHUB_CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID;
const REDIRECT_URI = window.location.origin + '/auth/callback';

export function getGitHubAuthUrl(): string {
  const scope = 'repo';
  const state = Math.random().toString(36).substring(2, 15);
  
  // Store state in sessionStorage for CSRF protection
  sessionStorage.setItem('github_oauth_state', state);
  
  const params = new URLSearchParams({
    client_id: GITHUB_CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    scope,
    state,
    allow_signup: 'true',
  });
  
  return `https://github.com/login/oauth/authorize?${params.toString()}`;
}

export function validateState(state: string): boolean {
  const storedState = sessionStorage.getItem('github_oauth_state');
  sessionStorage.removeItem('github_oauth_state');
  return state === storedState;
}

export async function exchangeCodeForToken(code: string): Promise<string> {
  console.log('Exchanging code for token...');
  console.log('Client ID:', GITHUB_CLIENT_ID);
  console.log('Redirect URI:', REDIRECT_URI);
  
  try {
    const response = await fetch('/api/github/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: GITHUB_CLIENT_ID,
        client_secret: import.meta.env.VITE_GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });
    
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Failed to exchange code for token:', errorText);
      throw new Error(`Failed to exchange code for token: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('Token response:', data);
    
    if (data.error) {
      throw new Error(data.error_description || 'Authentication failed');
    }
    
    return data.access_token;
  } catch (error) {
    console.error('Error during token exchange:', error);
    throw error;
  }
}
