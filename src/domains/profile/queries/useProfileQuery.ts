import { useQuery } from '@tanstack/react-query'
import { fetchProfile } from '@/domains/profile/services/profileService'
import type { Profile } from '@/domains/profile/types/profile.types'

export function useProfileQuery() {
  return useQuery<Profile>({
    queryKey: ['profile'],
    queryFn: fetchProfile,
    staleTime: Infinity,
  })
}
