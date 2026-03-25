import { apiClient } from './client'
import type { ProfileSchema } from './types'

export async function previewProfile(
  files: File[],
): Promise<{ extracted: ProfileSchema }> {
  const formData = new FormData()
  files.forEach((file) => formData.append('files', file))
  const res = await apiClient.post<{ extracted: ProfileSchema }>(
    '/profile/preview',
    formData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    },
  )
  return res.data
}

export async function applyProfile(
  profile: ProfileSchema,
  mode: 'merge' | 'replace',
): Promise<ProfileSchema> {
  const res = await apiClient.post<ProfileSchema>('/profile/apply', {
    profile,
    mode,
  })
  return res.data
}
