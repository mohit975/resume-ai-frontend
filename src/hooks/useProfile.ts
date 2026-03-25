import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProfile, putProfile } from '../api/profile'
import type { ProfileSchema } from '../api/types'

export function useProfile() {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  const mutation = useMutation({
    mutationFn: (profile: ProfileSchema) => putProfile(profile),
    onSuccess: (data) => {
      queryClient.setQueryData(['profile'], data)
    },
  })

  return { query, mutation }
}
