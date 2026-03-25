import { CheckCircle2, X } from 'lucide-react'

interface SuccessBannerProps {
  message: string
  onDismiss?: () => void
}

export default function SuccessBanner({
  message,
  onDismiss,
}: SuccessBannerProps) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-800 dark:bg-green-900/20">
      <CheckCircle2
        className="mt-0.5 shrink-0 text-green-500 dark:text-green-400"
        size={18}
      />
      <p className="flex-1 text-sm text-green-700 dark:text-green-300">
        {message}
      </p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="shrink-0 text-green-400 hover:text-green-600 dark:hover:text-green-300"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}
