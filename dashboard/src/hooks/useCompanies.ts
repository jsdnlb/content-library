import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { githubApi } from '../services/github/api';
import type { Company } from '../types';

export function useCompanies() {
  const queryClient = useQueryClient();

  const { data: companies = [], isLoading, error } = useQuery({
    queryKey: ['companies'],
    queryFn: async (): Promise<Company[]> => {
      try {
        const contents = await githubApi.getStorageBranchContents();
        
        const companies = contents
          .filter((item) => item.type === 'dir')
          .map(async (dir) => {
            const dirContents = await githubApi.getStorageBranchContents(dir.name);
            const images = dirContents.filter((item) => item.type === 'file');
            return {
              name: dir.name,
              imageCount: images.length,
            };
          });
        
        return Promise.all(companies);
      } catch (err) {
        console.error('Failed to fetch companies:', err);
        return [];
      }
    },
  });

  const createCompanyMutation = useMutation({
    mutationFn: async (name: string) => {
      await githubApi.createFolder(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });

  return {
    companies,
    isLoading,
    error,
    createCompany: createCompanyMutation.mutateAsync,
    isCreating: createCompanyMutation.isPending,
  };
}
