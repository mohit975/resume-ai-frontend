import { useState, type ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface ProfileSectionCardProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

export default function ProfileSectionCard({
  title,
  children,
  defaultOpen = true,
}: ProfileSectionCardProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-5 py-4 text-left hover:bg-gray-50/60 transition-colors dark:hover:bg-gray-700/40"
      >
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        {open ? (
          <ChevronUp size={18} className="text-gray-400 dark:text-gray-500" />
        ) : (
          <ChevronDown size={18} className="text-gray-400 dark:text-gray-500" />
        )}
      </button>
      {open && (
        <div className="border-t border-gray-200 px-5 py-5 dark:border-gray-700">
          {children}
        </div>
      )}
    </div>
  )
}
