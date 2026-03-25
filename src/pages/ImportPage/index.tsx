import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Check, Loader2, Upload } from 'lucide-react'
import { useImport } from '../../hooks/useImport'
import DropZone from './DropZone'
import PreviewPanel from './PreviewPanel'
import ErrorBanner from '../../components/ErrorBanner'
import SuccessBanner from '../../components/SuccessBanner'
import type { ProfileSchema } from '../../api/types'

type Mode = 'merge' | 'replace'

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

export default function ImportPage() {
  const [files, setFiles] = useState<File[]>([])
  const [mode, setMode] = useState<Mode>('merge')
  const [step, setStep] = useState<1 | 2>(1)
  const [extracted, setExtracted] = useState<ProfileSchema | null>(null)
  const [saved, setSaved] = useState(false)
  const [applyError, setApplyError] = useState<string | null>(null)

  const { previewMutation, applyMutation } = useImport()

  const handleExtract = () => {
    if (files.length === 0) return
    previewMutation.mutate(files, {
      onSuccess: (data) => {
        setExtracted(data.extracted)
        setStep(2)
      },
    })
  }

  const handleBack = () => {
    setStep(1)
    setExtracted(null)
    previewMutation.reset()
    setSaved(false)
    setApplyError(null)
  }

  const handleConfirm = () => {
    if (!extracted) return
    setApplyError(null)
    applyMutation.mutate(
      { profile: extracted, mode },
      {
        onSuccess: () => setSaved(true),
        onError: (err) =>
          setApplyError(err?.message ?? 'Failed to save profile'),
      },
    )
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-600/10">
          <Upload size={20} className="text-brand-600 dark:text-brand-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Import Profile
            </h1>
            <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-600/15 dark:text-brand-400">
              Step {step} of 2
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {step === 1
              ? 'Upload your existing resume to auto-fill your profile'
              : 'Review the extracted data before saving'}
          </p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="card space-y-5"
          >
            <DropZone files={files} onChange={setFiles} />

            {/* Mode selection */}
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 space-y-3 dark:border-gray-700 dark:bg-gray-800/50">
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                Import Mode
              </p>
              <div className="flex gap-4">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="radio"
                    name="mode"
                    value="merge"
                    checked={mode === 'merge'}
                    onChange={() => setMode('merge')}
                    className="text-brand-600 focus:ring-brand-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Merge
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Add to existing profile data
                    </p>
                  </div>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="radio"
                    name="mode"
                    value="replace"
                    checked={mode === 'replace'}
                    onChange={() => setMode('replace')}
                    className="text-brand-600 focus:ring-brand-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Replace
                    </span>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Overwrite existing profile
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {previewMutation.isError && (
              <ErrorBanner
                message={previewMutation.error?.message ?? 'Extraction failed'}
              />
            )}

            <button
              onClick={handleExtract}
              disabled={files.length === 0 || previewMutation.isPending}
              className="btn-primary flex items-center gap-2"
            >
              {previewMutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Extracting profile from resume…
                </>
              ) : (
                'Extract Profile'
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.25 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-3">
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <ArrowLeft size={15} />
                Back
              </button>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Review extracted data below, then confirm to save.
              </p>
            </div>

            {extracted && <PreviewPanel profile={extracted} />}

            {applyError && <ErrorBanner message={applyError} />}
            {saved && (
              <SuccessBanner
                message="Profile saved successfully!"
                onDismiss={() => setSaved(false)}
              />
            )}
            {saved && (
              <p className="text-sm text-gray-600">
                View your updated profile on the{' '}
                <Link
                  to="/profile"
                  className="font-medium text-brand-600 underline hover:text-brand-700"
                >
                  Profile page
                </Link>
                .
              </p>
            )}

            {!saved && (
              <button
                onClick={handleConfirm}
                disabled={applyMutation.isPending}
                className="btn-primary flex items-center gap-2"
              >
                {applyMutation.isPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    <Check size={16} />
                    Confirm &amp; Save
                  </>
                )}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
