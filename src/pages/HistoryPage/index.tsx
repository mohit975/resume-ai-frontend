import { motion } from 'framer-motion'
import { History, FileText } from 'lucide-react'
import { useHistory } from '../../hooks/useHistory'
import FileCard from '../../components/FileCard'
import LoadingSpinner from '../../components/LoadingSpinner'
import ErrorBanner from '../../components/ErrorBanner'
import type { HistoryFileItem } from '../../api/types'

function groupByDate(files: HistoryFileItem[]) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  const groups: { label: string; files: HistoryFileItem[] }[] = [
    { label: 'Today', files: [] },
    { label: 'Yesterday', files: [] },
    { label: 'Older', files: [] },
  ]

  for (const file of files) {
    const d = new Date(file.timestamp)
    d.setHours(0, 0, 0, 0)
    if (d >= today) {
      groups[0].files.push(file)
    } else if (d >= yesterday) {
      groups[1].files.push(file)
    } else {
      groups[2].files.push(file)
    }
  }

  return groups.filter((g) => g.files.length > 0)
}

const stagger = {
  visible: { transition: { staggerChildren: 0.06 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function HistoryPage() {
  const { data, isLoading, isError, error, refetch } = useHistory()

  if (isLoading) return <LoadingSpinner message="Loading history…" />

  if (isError) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Document History</h1>
        <ErrorBanner
          message={error?.message ?? 'Failed to load history'}
          onDismiss={() => refetch()}
        />
      </div>
    )
  }

  const files = data?.files ?? []

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-600/10">
          <History size={20} className="text-brand-600 dark:text-brand-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Document History
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {files.length} document{files.length !== 1 ? 's' : ''} generated
          </p>
        </div>
      </motion.div>

      {files.length === 0 ? (
        <motion.div
          variants={fadeUp}
          className="card flex flex-col items-center gap-4 p-10 text-center"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
            <FileText size={26} className="text-gray-400 dark:text-gray-500" />
          </div>
          <div>
            <p className="text-base font-semibold text-gray-700 dark:text-gray-300">
              No documents yet
            </p>
            <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
              Go to the Generator tab to create your first tailored resume.
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {groupByDate(files).map((group) => (
            <motion.section key={group.label} variants={fadeUp}>
              <div className="mb-3 flex items-center gap-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  {group.label}
                </h2>
                <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                  {group.files.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {group.files.map((file) => (
                  <FileCard key={file.filename} file={file} />
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      )}
    </motion.div>
  )
}
