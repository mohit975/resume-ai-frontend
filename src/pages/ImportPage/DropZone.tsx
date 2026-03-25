import { useCallback, useState, type DragEvent } from 'react'
import { Upload, X, FileText } from 'lucide-react'

interface DropZoneProps {
  files: File[]
  onChange: (files: File[]) => void
}

export default function DropZone({ files, onChange }: DropZoneProps) {
  const [dragging, setDragging] = useState(false)

  const acceptFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    return ext === 'pdf' || ext === 'docx'
  }

  const addFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming) return
      const newFiles = Array.from(incoming).filter(acceptFile)
      // Deduplicate by name
      const existing = new Set(files.map((f) => f.name))
      onChange([...files, ...newFiles.filter((f) => !existing.has(f.name))])
    },
    [files, onChange],
  )

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(true)
  }

  const handleDragLeave = () => setDragging(false)

  const removeFile = (name: string) =>
    onChange(files.filter((f) => f.name !== name))

  return (
    <div className="space-y-3">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-all ${
          dragging
            ? 'border-brand-500 bg-brand-50 scale-[1.01] dark:bg-brand-600/10'
            : 'border-gray-200 bg-gray-50 hover:border-brand-400 hover:bg-brand-50/40 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-brand-500 dark:hover:bg-brand-600/5'
        }`}
      >
        <div
          className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
            dragging
              ? 'bg-brand-100 dark:bg-brand-600/20'
              : 'bg-gray-100 dark:bg-gray-700'
          }`}
        >
          <Upload
            size={22}
            className={dragging ? 'text-brand-600' : 'text-gray-400'}
          />
        </div>
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          Drag &amp; drop PDF or DOCX files here
        </p>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
          or click to browse your files
        </p>

        <input
          type="file"
          accept=".pdf,.docx"
          multiple
          onChange={(e) => addFiles(e.target.files)}
          className="absolute inset-0 cursor-pointer opacity-0"
          aria-label="Upload resume files"
        />
      </div>

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file) => (
            <li
              key={file.name}
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2.5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
            >
              <FileText size={16} className="shrink-0 text-indigo-500" />
              <span className="flex-1 truncate text-sm text-gray-700 dark:text-gray-300">
                {file.name}
              </span>
              <span className="text-xs text-gray-400">
                {(file.size / 1024).toFixed(0)} KB
              </span>
              <button
                type="button"
                onClick={() => removeFile(file.name)}
                className="text-gray-400 hover:text-red-500"
                aria-label={`Remove ${file.name}`}
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
