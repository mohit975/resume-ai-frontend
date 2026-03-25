import { useState, KeyboardEvent } from 'react'
import {
  useFieldArray,
  type Control,
  type UseFormRegister,
} from 'react-hook-form'
import { Plus, Trash2, X } from 'lucide-react'
import ProfileSectionCard from '../../components/ProfileSectionCard'
import type { ProfileSchema } from '../../api/types'

interface ProjectsSectionProps {
  control: Control<ProfileSchema>
  register: UseFormRegister<ProfileSchema>
}

function TechTagsInput({
  index,
  control,
}: {
  index: number
  control: Control<ProfileSchema>
}) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `projects.${index}.technologies` as unknown as never,
  })
  const [input, setInput] = useState('')

  const add = () => {
    const t = input.trim()
    if (t) {
      append(t as unknown as never)
      setInput('')
    }
  }

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      add()
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {fields.map((f, i) => (
          <span
            key={f.id}
            className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300"
          >
            {String((f as unknown as { value?: string }).value ?? '')}
            <button type="button" onClick={() => remove(i)} aria-label="Remove">
              <X size={11} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Add technology"
          className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
        />
        <button
          type="button"
          onClick={add}
          className="rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs text-white hover:bg-indigo-700 dark:bg-indigo-500"
        >
          Add
        </button>
      </div>
    </div>
  )
}

export default function ProjectsSection({
  control,
  register,
}: ProjectsSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'projects',
  })

  return (
    <ProfileSectionCard title="Projects">
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="rounded-lg border border-gray-300 bg-gray-50/50 p-4 space-y-3 dark:border-gray-600 dark:bg-gray-700/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Project {index + 1}
              </span>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Project Name
              </label>
              <input
                {...register(`projects.${index}.name`)}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Description (one bullet per line)
              </label>
              <textarea
                {...register(
                  `projects.${index}.description` as unknown as `projects.${number}.description`,
                )}
                rows={3}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-600 dark:text-gray-400">
                Technologies
              </label>
              <TechTagsInput index={index} control={control} />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            append({ name: '', description: [], technologies: [] })
          }
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 py-2.5 text-sm text-gray-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-gray-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Plus size={16} />
          Add Project
        </button>
      </div>
    </ProfileSectionCard>
  )
}
