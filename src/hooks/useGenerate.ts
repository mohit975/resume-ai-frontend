import { useMutation } from '@tanstack/react-query'
import { generateDocuments } from '../api/documents'

export function useGenerate() {
  return useMutation({
    mutationFn: generateDocuments,
  })
}
