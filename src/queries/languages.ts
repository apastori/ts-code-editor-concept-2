import { useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchLanguageInfo } from '../api/fetchLanguageInfo'
import type { LanguageRuntimeInfo } from '../types/PistonRuntimeInfo'

/**
 * Fetches and caches language information from Piston.
 *
 * Cache keys:
 *  - ['language_info'] → full API response
 *  - ['language_list'] → string[] of language names
 */

export const useLanguages = () => {
  const queryClient = useQueryClient()

  return useQuery<LanguageRuntimeInfo[]>({
    queryKey: ['language_info'],
    queryFn: fetchLanguageInfo,
    staleTime: Infinity,
    onSuccess: (data: LanguageRuntimeInfo[]) => {
      // Derive and store the language list as a separate cache entry
      queryClient.setQueryData<string[]>(
        ['language_list'],
        data.map((lang: LanguageRuntimeInfo): string => {
          return lang.language
        })
      )
    }
  })
}
