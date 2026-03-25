import { Download, FileText, Mail, HelpCircle, File } from 'lucide-react'
import type { HistoryFileItem } from '../api/types'

interface FileCardProps {
  file: HistoryFileItem
}

const typeIcons = {
  resume: FileText,
  cover_letter: Mail,
  question_answers: HelpCircle,
  unknown: File,
}

const typeLabels = {
  resume: 'Resume',
  cover_letter: 'Cover Letter',
  question_answers: 'Q&A',
  unknown: 'File',
}

const extensionClasses = {
  pdf: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  html: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  txt: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
}

function formatTimestamp(ts: string): string {
  try {
    return new Date(ts).toLocaleString()
  } catch {
    return ts
  }
}

export default function FileCard({ file }: FileCardProps) {
  const Icon = typeIcons[file.file_type] ?? File
  const label = typeLabels[file.file_type] ?? 'File'
  const extClass = extensionClasses[file.extension] ?? extensionClasses.txt

  const handleDownload = () => {
    const base = import.meta.env.VITE_API_BASE_URL
    window.open(base + file.download_url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="card card-hover flex items-center gap-4 px-4 py-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-600/10">
        <Icon size={20} className="text-brand-600 dark:text-brand-400" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
          {file.filename}
        </p>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {label}
          </span>
          <span className="text-xs text-gray-300 dark:text-gray-600">•</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {formatTimestamp(file.timestamp)}
          </span>
        </div>
      </div>

      <span
        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium uppercase ${extClass}`}
      >
        {file.extension}
      </span>

      <button
        onClick={handleDownload}
        className="shrink-0 flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-700"
      >
        <Download size={14} />
        Download
      </button>
    </div>
  )
}
