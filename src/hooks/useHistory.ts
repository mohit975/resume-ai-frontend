import { useQuery } from '@tanstack/react-query'
import { getHistory } from '../api/documents'

export function useHistory() {
  return useQuery({
    queryKey: ['history'],
    queryFn: getHistory,
  })
}
