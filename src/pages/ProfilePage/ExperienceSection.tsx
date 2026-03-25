import {
  useFieldArray,
  type Control,
  type UseFormRegister,
} from 'react-hook-form'
import { Plus, Trash2 } from 'lucide-react'
import ProfileSectionCard from '../../components/ProfileSectionCard'
import type { ProfileSchema } from '../../api/types'

interface ExperienceSectionProps {
  control: Control<ProfileSchema>
  register: UseFormRegister<ProfileSchema>
}

export default function ExperienceSection({
  control,
  register,
}: ExperienceSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'experience',
  })

  return (
    <ProfileSectionCard title="Experience">
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="rounded-lg border border-gray-300 bg-gray-50/50 p-4 dark:border-gray-600 dark:bg-gray-700/30 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Entry {index + 1}
              </span>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-red-400 hover:text-red-600"
                aria-label="Remove entry"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Role
                </label>
                <input
                  {...register(`experience.${index}.role`)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Company
                </label>
                <input
                  {...register(`experience.${index}.company`)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                  Years
                </label>
                <input
                  {...register(`experience.${index}.years`)}
                  placeholder="2020 – Present"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-gray-700 dark:text-gray-300">
                Description (one bullet per line)
              </label>
              <textarea
                {...register(
                  `experience.${index}.description` as unknown as `experience.${number}.description`,
                )}
                rows={4}
                placeholder="• Built a feature…&#10;• Led a team of…"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            append({ role: '', company: '', years: '', description: [] })
          }
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 py-2.5 text-sm text-gray-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-gray-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
        >
          <Plus size={16} />
          Add Experience
        </button>
      </div>
    </ProfileSectionCard>
  )
}
