import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function CallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { handleCallback } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('Iniciando...');
  const hasCalled = useRef(false);

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const errorParam = searchParams.get('error');

    console.log('Callback params:', { code: !!code, state: !!state, error: errorParam });

    if (errorParam) {
      setError(`GitHub error: ${errorParam}`);
      setStatus('Error en autorización');
      return;
    }

    if (!code || !state) {
      setError('Missing code or state parameter');
      setStatus('Parámetros faltantes');
      setTimeout(() => navigate('/login', { replace: true }), 3000);
      return;
    }

    if (hasCalled.current) return;
    hasCalled.current = true;

    setStatus('Intercambiando código por token...');
    
    handleCallback(code, state)
      .then(() => {
        setStatus('Autenticación exitosa, redirigiendo...');
        setTimeout(() => navigate('/'), 500);
      })
      .catch((error) => {
        console.error('Authentication failed:', error);
        setError(error instanceof Error ? error.message : 'Unknown error');
        setStatus('Error en autenticación');
        setTimeout(() => navigate('/login', { replace: true }), 5000);
      });
  }, [searchParams, handleCallback, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md">
        {!error ? (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">{status}</p>
          </>
        ) : (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error de autenticación</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <p className="text-sm text-gray-600">Serás redirigido al login en unos segundos...</p>
          </div>
        )}
      </div>
    </div>
  );
}
