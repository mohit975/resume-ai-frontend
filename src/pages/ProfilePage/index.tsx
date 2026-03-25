import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Save, RotateCcw } from 'lucide-react'
import { useProfile } from '../../hooks/useProfile'
import { useToast } from '../../components/ToastProvider'
import LoadingSpinner from '../../components/LoadingSpinner'
import ErrorBanner from '../../components/ErrorBanner'
import BasicInfoSection from './BasicInfoSection'
import SkillsSection from './SkillsSection'
import ExperienceSection from './ExperienceSection'
import ProjectsSection from './ProjectsSection'
import CertificationsSection from './CertificationsSection'
import EducationSection from './EducationSection'
import type { ProfileSchema } from '../../api/types'

const defaultProfile: ProfileSchema = {
  name: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  summary: '',
  skills: [],
  experience: [],
  certifications: [],
  projects: [],
  education: [],
}

export default function ProfilePage() {
  const { query, mutation } = useProfile()
  const showToast = useToast()

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileSchema>({
    defaultValues: defaultProfile,
  })

  // Populate form when profile data loads
  useEffect(() => {
    if (query.data) {
      reset(query.data)
    }
  }, [query.data, reset])

  const onSubmit = (data: ProfileSchema) => {
    mutation.mutate(data, {
      onSuccess: () => {
        showToast('Profile saved successfully!', 'success')
        reset(data)
      },
      onError: (err) => {
        showToast(err?.message ?? 'Failed to save profile', 'error')
      },
    })
  }

  const handleDiscard = () => {
    if (query.data) reset(query.data)
  }

  if (query.isLoading) return <LoadingSpinner message="Loading profile…" />

  if (query.isError) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <ErrorBanner
          message={query.error?.message ?? 'Failed to load profile'}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-24">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
          <Save size={20} className="text-brand-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            My Profile
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Keep your profile up to date for better AI-tailored results
          </p>
        </div>
      </div>

      {mutation.isError && (
        <ErrorBanner message={mutation.error?.message ?? 'Failed to save'} />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <BasicInfoSection register={register} errors={errors} />

        <Controller
          control={control}
          name="skills"
          render={({ field }) => (
            <SkillsSection skills={field.value} onChange={field.onChange} />
          )}
        />

        <ExperienceSection control={control} register={register} />
        <ProjectsSection control={control} register={register} />
        <CertificationsSection control={control} />
        <EducationSection control={control} register={register} />
      </form>

      {/* Sticky save bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-100 bg-white/95 backdrop-blur px-4 py-3 shadow-premium dark:border-gray-800 dark:bg-gray-950/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <p
            className={`text-sm ${isDirty ? 'font-medium text-amber-600' : 'text-gray-400'}`}
          >
            {isDirty ? 'You have unsaved changes' : 'All changes saved'}
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleDiscard}
              disabled={!isDirty}
              className="btn-secondary flex items-center gap-2"
            >
              <RotateCcw size={15} />
              Discard
            </button>
            <button
              type="submit"
              form=""
              onClick={handleSubmit(onSubmit)}
              disabled={mutation.isPending}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={15} />
              {mutation.isPending ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
