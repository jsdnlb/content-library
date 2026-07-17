import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { githubApi } from '../services/github/api';
import { convertToWebP, fileToBase64, validateImageFile } from '../utils/imageConverter';
import type { Image } from '../types';

export function useImages(company: string) {
  const queryClient = useQueryClient();

  const { data: images = [], isLoading, error } = useQuery({
    queryKey: ['images', company],
    queryFn: async (): Promise<Image[]> => {
      try {
        const contents = await githubApi.getStorageBranchContents(company);
        
        const images = contents
          .filter((item) => item.type === 'file')
          .map((file) => ({
            name: file.name,
            size: file.size,
            url: file.download_url || '',
            publicUrl: githubApi.getPublicUrl(company, file.name),
            sha: file.sha,
          }));
        
        return images;
      } catch (err) {
        console.error('Failed to fetch images:', err);
        return [];
      }
    },
    enabled: !!company,
  });

  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      // Validate file
      const validation = validateImageFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Convert to WebP if needed
      let processedFile = file;
      if (file.type !== 'image/webp') {
        const webpBlob = await convertToWebP(file);
        processedFile = new File([webpBlob], file.name.replace(/\.[^.]+$/, '.webp'), {
          type: 'image/webp',
        });
      }

      // Convert to base64
      const base64 = await fileToBase64(processedFile);

      // Upload to GitHub
      const path = `${company}/${processedFile.name}`;
      await githubApi.uploadFile(path, base64, `Upload image: ${processedFile.name}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['images', company] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: async (image: Image) => {
      await githubApi.deleteFile(
        `${company}/${image.name}`,
        image.sha,
        `Delete image: ${image.name}`
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['images', company] });
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });

  return {
    images,
    isLoading,
    error,
    uploadImage: uploadImageMutation.mutateAsync,
    isUploading: uploadImageMutation.isPending,
    deleteImage: deleteImageMutation.mutateAsync,
    isDeleting: deleteImageMutation.isPending,
  };
}
