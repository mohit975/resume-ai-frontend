import { useState } from 'react'
import { useFieldArray, type Control } from 'react-hook-form'
import { Plus, Trash2 } from 'lucide-react'
import ProfileSectionCard from '../../components/ProfileSectionCard'
import type { ProfileSchema } from '../../api/types'

interface CertificationsSectionProps {
  control: Control<ProfileSchema>
}

export default function CertificationsSection({
  control,
}: CertificationsSectionProps) {
  const { fields, append, remove, update } = useFieldArray({
    control,
    name: 'certifications' as unknown as never,
  })
  const [input, setInput] = useState('')

  const addCert = () => {
    const trimmed = input.trim()
    if (trimmed) {
      append(trimmed as unknown as never)
      setInput('')
    }
  }

  return (
    <ProfileSectionCard title="Certifications">
      <div className="space-y-3">
        {fields.map((field, index) => (
          <div key={field.id} className="flex items-center gap-2">
            <input
              type="text"
              defaultValue={String(
                (field as unknown as { value?: string }).value ?? '',
              )}
              onChange={(e) =>
                update(index, e.target.value as unknown as never)
              }
              className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
            />
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-red-400 hover:text-red-600"
              aria-label="Remove certification"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addCert()
              }
            }}
            placeholder="AWS Certified Solutions Architect…"
            className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
          />
          <button
            type="button"
            onClick={addCert}
            className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white hover:bg-indigo-700 dark:bg-indigo-500"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>
    </ProfileSectionCard>
  )
}
