import { apiClient } from './client'
import type {
  GenerateRequest,
  GeneratedFilesResponse,
  HistoryFileItem,
} from './types'

export async function generateDocuments(
  request: GenerateRequest,
): Promise<GeneratedFilesResponse> {
  const res = await apiClient.post<GeneratedFilesResponse>(
    '/documents/generate',
    request,
  )
  return res.data
}

export async function getHistory(): Promise<{ files: HistoryFileItem[] }> {
  const res = await apiClient.get<{ files: HistoryFileItem[] }>(
    '/documents/history',
  )
  return res.data
}

export function downloadUrl(type: 'resume' | 'cover_letter'): string {
  return `${import.meta.env.VITE_API_BASE_URL}/api/v1/documents/download/${type}`
}

export async function downloadFile(
  type: 'resume' | 'cover_letter',
): Promise<void> {
  const res = await apiClient.get(`/documents/download/${type}`, {
    responseType: 'blob',
  })
  const blob = new Blob([res.data as BlobPart])
  const contentDisposition = res.headers['content-disposition'] as
    | string
    | undefined
  let filename = `${type}.pdf`
  if (contentDisposition) {
    // RFC 5987 encoded: filename*=UTF-8''Mohit_Mishra_Resume.pdf
    const rf5987 = contentDisposition.match(/filename\*=UTF-8''([^;\n\r]+)/i)
    // Plain quoted or unquoted: filename="Mohit_Mishra_Resume.pdf"
    const plain = contentDisposition.match(
      /filename[^;=\n]*=(['"]?)([^'"\n;]+)\1/i,
    )
    if (rf5987) {
      filename = decodeURIComponent(rf5987[1].trim())
    } else if (plain) {
      filename = plain[2].trim()
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function downloadByFilename(filename: string): Promise<void> {
  const res = await apiClient.get(
    `/documents/${encodeURIComponent(filename)}`,
    { responseType: 'blob' },
  )
  const blob = new Blob([res.data as BlobPart])
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
