import { useState } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import { ChevronDown, ChevronUp, Sparkles, Loader2, Wand2 } from 'lucide-react'
import { useAnalyze } from '../../hooks/useAnalyze'
import AnalysisPanel from './AnalysisPanel'
import GeneratePanel from './GeneratePanel'
import ErrorBanner from '../../components/ErrorBanner'
import type { JobAnalysisResponse } from '../../api/types'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const fadeUpDelayed = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay } },
})

export default function GeneratorPage() {
  const [jobDescription, setJobDescription] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [companyLocation, setCompanyLocation] = useState('')
  const [showOptional, setShowOptional] = useState(false)
  const [showGenerate, setShowGenerate] = useState(false)
  const [analysis, setAnalysis] = useState<JobAnalysisResponse | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  const analyzeMutation = useAnalyze()

  const handleAnalyze = () => {
    setValidationError(null)
    if (jobDescription.trim().length < 20) {
      setValidationError('Job description must be at least 20 characters.')
      return
    }
    analyzeMutation.mutate(
      {
        job_description: jobDescription,
        company_name: companyName || undefined,
        company_location: companyLocation || undefined,
      },
      {
        onSuccess: (data) => {
          setAnalysis(data)
          setShowGenerate(true)
        },
      },
    )
  }

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl bg-hero-gradient px-8 py-10 dark:bg-none dark:bg-gray-800/60 dark:border dark:border-gray-700"
      >
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur-sm dark:bg-brand-500/10 dark:text-brand-400">
            <Sparkles size={12} />
            AI-Powered Tailoring
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Tailor Your Resume to Every Job
          </h1>
          <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
            Paste a job description and ResumeAI will score your profile fit,
            flag skill gaps, and generate a custom resume + cover letter in
            seconds.
          </p>
        </div>
        {/* decorative blob */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-100/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 right-24 h-32 w-32 rounded-full bg-indigo-200/40 blur-2xl" />
      </motion.div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left — Job input */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpDelayed(0.1)}
          className="card p-5 space-y-4"
        >
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
              Job Description
            </h2>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
              Paste the full posting to get the best analysis.
            </p>
          </div>

          <div>
            <label className="label">
              Job Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value)
                setValidationError(null)
              }}
              placeholder="Paste the full job description here…"
              rows={9}
              className="input-field mt-1 resize-none"
            />
          </div>

          {/* Optional fields */}
          <div>
            <button
              type="button"
              onClick={() => setShowOptional((s) => !s)}
              className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              {showOptional ? (
                <ChevronUp size={15} />
              ) : (
                <ChevronDown size={15} />
              )}
              Optional details
            </button>

            <AnimatePresence>
              {showOptional && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label">Company Name</label>
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Corp"
                        className="input-field mt-1"
                      />
                    </div>
                    <div>
                      <label className="label">Company Location</label>
                      <input
                        type="text"
                        value={companyLocation}
                        onChange={(e) => setCompanyLocation(e.target.value)}
                        placeholder="New York, NY"
                        className="input-field mt-1"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {validationError && <ErrorBanner message={validationError} />}
          {analyzeMutation.isError && (
            <ErrorBanner
              message={analyzeMutation.error?.message ?? 'Analysis failed'}
            />
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={handleAnalyze}
              disabled={analyzeMutation.isPending}
              className="btn-primary flex items-center gap-2"
            >
              {analyzeMutation.isPending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Analyzing…
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Analyze Fit
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowGenerate((s) => !s)}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Wand2 size={15} />
              {showGenerate ? 'Hide' : 'Show'} generate panel
            </button>
          </div>
        </motion.div>

        {/* Right — Analysis results or placeholder */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpDelayed(0.2)}
        >
          <AnimatePresence mode="wait">
            {analyzeMutation.isPending ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="card flex flex-col items-center justify-center gap-4 py-20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-600/10">
                  <Loader2
                    size={22}
                    className="animate-spin text-brand-600 dark:text-brand-400"
                  />
                </div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  Analyzing job fit…
                </p>
              </motion.div>
            ) : analysis ? (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <AnalysisPanel analysis={analysis} />
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="card flex flex-col items-center justify-center gap-3 p-10 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 dark:bg-brand-600/10">
                  <Sparkles
                    size={22}
                    className="text-brand-500 dark:text-brand-400"
                  />
                </div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                  Your fit analysis will appear here
                </p>
                <p className="max-w-xs text-xs text-gray-400 dark:text-gray-500">
                  Paste a job description on the left and click "Analyze Fit" to
                  see your match score, skill gaps, and a summary.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Generate panel (full width, below the grid) */}
      <AnimatePresence>
        {showGenerate && (
          <motion.div
            key="generate"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <GeneratePanel
              jobDescription={jobDescription}
              companyName={companyName}
              companyLocation={companyLocation}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
