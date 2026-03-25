import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  message?: string
  size?: number
}

export default function LoadingSpinner({
  message,
  size = 24,
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <Loader2 size={size} className="animate-spin text-brand-600" />
      {message && <p className="text-sm text-gray-500">{message}</p>}
    </div>
  )
}
