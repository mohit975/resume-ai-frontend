import { apiClient } from './client'
import type { JobAnalysisResponse } from './types'

export async function analyzeJob(params: {
  job_description: string
  company_name?: string
  company_location?: string
}): Promise<JobAnalysisResponse> {
  const res = await apiClient.post<JobAnalysisResponse>('/jobs/analyze', params)
  return res.data
}
