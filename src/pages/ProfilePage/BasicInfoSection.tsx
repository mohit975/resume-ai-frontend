import type { UseFormRegister, FieldErrors } from 'react-hook-form'
import type { ProfileSchema } from '../../api/types'
import ProfileSectionCard from '../../components/ProfileSectionCard'

interface BasicInfoSectionProps {
  register: UseFormRegister<ProfileSchema>
  errors: FieldErrors<ProfileSchema>
}

export default function BasicInfoSection({
  register,
  errors,
}: BasicInfoSectionProps) {
  return (
    <ProfileSectionCard title="Basic Info">
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            { name: 'name' as const, label: 'Full Name', type: 'text' },
            { name: 'email' as const, label: 'Email', type: 'email' },
            { name: 'phone' as const, label: 'Phone', type: 'tel' },
            { name: 'location' as const, label: 'Location', type: 'text' },
            { name: 'linkedin' as const, label: 'LinkedIn URL', type: 'url' },
          ] as const
        ).map(({ name, label, type }) => (
          <div key={name}>
            <label className="label mb-1 block">{label}</label>
            <input type={type} {...register(name)} className="input-field" />
            {errors[name] && (
              <p className="mt-1 text-xs text-red-500">
                {errors[name]?.message}
              </p>
            )}
          </div>
        ))}

        <div className="sm:col-span-2">
          <label className="label mb-1 block">Professional Summary</label>
          <textarea
            {...register('summary')}
            rows={4}
            className="input-field resize-none"
          />
        </div>
      </div>
    </ProfileSectionCard>
  )
}
