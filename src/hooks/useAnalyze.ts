import { useMutation } from '@tanstack/react-query'
import { analyzeJob } from '../api/jobs'

export function useAnalyze() {
  return useMutation({
    mutationFn: analyzeJob,
  })
}
