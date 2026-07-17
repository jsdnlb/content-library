import { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useImages } from '../hooks/useImages';
import { useAuth } from '../hooks/useAuth';
import { ImageTable } from '../components/images/ImageTable';
import { Button } from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { validateImageFile } from '../utils/imageConverter';

export function CompanyPage() {
  const { company } = useParams<{ company: string }>();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { images, isLoading, uploadImage, isUploading, deleteImage, isDeleting } = useImages(company || '');
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      showToast(validation.error || 'Error de validación', 'error');
      return;
    }

    try {
      await uploadImage(file);
      showToast('Imagen subida correctamente', 'success');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      showToast('Error al subir la imagen', 'error');
      console.error('Error uploading image:', error);
    }
  };

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      showToast('URL copiada correctamente', 'success');
    } catch (error) {
      showToast('Error al copiar la URL', 'error');
    }
  };

  const handleDeleteImage = async (image: any) => {
    if (!confirm(`¿Estás seguro de que deseas eliminar ${image.name}?`)) {
      return;
    }

    try {
      await deleteImage(image);
      showToast('Imagen eliminada', 'success');
    } catch (error) {
      showToast('Error al eliminar la imagen', 'error');
      console.error('Error deleting image:', error);
    }
  };

  if (!company) {
    return <div>Company not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 capitalize">{company}</h1>
                <p className="text-sm text-gray-500">{images.length} imágenes</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img
                  src={user?.avatar_url}
                  alt={user?.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm text-gray-700">{user?.name}</span>
              </div>
              <button
                onClick={logout}
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Button */}
        <div className="mb-6">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleFileSelect}
            className="hidden"
            disabled={isUploading}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            isLoading={isUploading}
          >
            Subir imagen
          </Button>
        </div>

        {/* Images Table */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <ImageTable
            images={images}
            onCopyUrl={handleCopyUrl}
            onDelete={handleDeleteImage}
            isDeleting={isDeleting}
          />
        )}
      </main>
    </div>
  );
}
