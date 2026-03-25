import { apiClient } from './client'
import type { ProfileSchema } from './types'

export async function getProfile(): Promise<ProfileSchema> {
  const res = await apiClient.get<ProfileSchema>('/profile')
  return res.data
}

export async function putProfile(
  profile: ProfileSchema,
): Promise<ProfileSchema> {
  const res = await apiClient.put<ProfileSchema>('/profile', profile)
  return res.data
}

export async function patchProfile(
  partial: Partial<ProfileSchema>,
): Promise<ProfileSchema> {
  const res = await apiClient.patch<ProfileSchema>('/profile', partial)
  return res.data
}
