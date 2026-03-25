import { useMutation } from '@tanstack/react-query'
import { previewProfile, applyProfile } from '../api/profileImport'
import type { ProfileSchema } from '../api/types'

export function useImport() {
  const previewMutation = useMutation({
    mutationFn: (files: File[]) => previewProfile(files),
  })

  const applyMutation = useMutation({
    mutationFn: ({
      profile,
      mode,
    }: {
      profile: ProfileSchema
      mode: 'merge' | 'replace'
    }) => applyProfile(profile, mode),
  })

  return { previewMutation, applyMutation }
}
