import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown,
  ChevronUp,
  Download,
  Loader2,
  Wand2,
  FileText,
  FileCheck,
  Clock,
  Timer,
  Search,
  Tag,
  Printer,
  type LucideIcon,
} from 'lucide-react'
import { useGenerate } from '../../hooks/useGenerate'
import { downloadFile } from '../../api/documents'
import ErrorBanner from '../../components/ErrorBanner'
import type { GeneratedFilesResponse } from '../../api/types'

/** Formats seconds as "0:05", "1:23", etc. */
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

interface GeneratePanelProps {
  jobDescription: string
  companyName?: string
  companyLocation?: string
}

export default function GeneratePanel({
  jobDescription,
  companyName,
  companyLocation,
}: GeneratePanelProps) {
  const [generateResume, setGenerateResume] = useState(true)
  const [generateCoverLetter, setGenerateCoverLetter] = useState(false)
  const [additionalQuestions, setAdditionalQuestions] = useState('')
  const [showQuestions, setShowQuestions] = useState(false)
  const [result, setResult] = useState<GeneratedFilesResponse | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  // Progress tracking
  const [elapsedSec, setElapsedSec] = useState(0)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Estimated total seconds based on what's being generated
  const estimatedSec =
    generateResume && generateCoverLetter ? 55 : generateCoverLetter ? 30 : 40

  const progress = Math.min((elapsedSec / estimatedSec) * 100, 96)
  const remainingSec = Math.max(estimatedSec - elapsedSec, 0)

  // Generation stages — dynamically built from what's selected
  const stages: { label: string; icon: LucideIcon; until: number }[] = [
    { label: 'Analysing job description', icon: Search, until: 8 },
    { label: 'Extracting ATS keywords', icon: Tag, until: 16 },
    ...(generateResume
      ? [
          {
            label: 'Generating tailored resume',
            icon: FileText,
            until: generateCoverLetter ? 36 : 42,
          },
        ]
      : []),
    ...(generateCoverLetter
      ? [{ label: 'Writing cover letter', icon: FileCheck, until: 50 }]
      : []),
    { label: 'Rendering PDF documents', icon: Printer, until: Infinity },
  ]
  const currentStageIdx = stages.findIndex((s) => elapsedSec < s.until)

  const mutation = useGenerate()

  // Start/stop timer based on pending state
  useEffect(() => {
    if (mutation.isPending) {
      setElapsedSec(0)
      timerRef.current = setInterval(() => {
        setElapsedSec((s) => s + 1)
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [mutation.isPending])

  const handleGenerate = () => {
    setResult(null)
    setDownloadError(null)
    mutation.mutate(
      {
        job_description: jobDescription,
        company_name: companyName || undefined,
        company_location: companyLocation || undefined,
        additional_questions: additionalQuestions || undefined,
        generate_resume: generateResume,
        generate_cover_letter: generateCoverLetter,
      },
      {
        onSuccess: (data) => setResult(data),
      },
    )
  }

  const handleDownload = async (type: 'resume' | 'cover_letter') => {
    try {
      setDownloadError(null)
      await downloadFile(type)
    } catch (err) {
      setDownloadError(err instanceof Error ? err.message : 'Download failed')
    }
  }

  return (
    <div className="card p-5 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 dark:bg-brand-600/10">
          <Wand2 size={18} className="text-brand-600 dark:text-brand-400" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            Generate Documents
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            AI-tailored resume and cover letter for this role
          </p>
        </div>
      </div>

      {/* Checkboxes */}
      <div className="flex flex-wrap gap-4">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 px-4 py-2.5 transition-colors hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:hover:border-brand-500 dark:hover:bg-brand-600/10">
          <input
            type="checkbox"
            checked={generateResume}
            onChange={(e) => setGenerateResume(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
          />
          <FileText size={15} className="text-gray-500 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Tailored Resume
          </span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-gray-200 px-4 py-2.5 transition-colors hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:hover:border-brand-500 dark:hover:bg-brand-600/10">
          <input
            type="checkbox"
            checked={generateCoverLetter}
            onChange={(e) => setGenerateCoverLetter(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
          />
          <FileCheck size={15} className="text-gray-500 dark:text-gray-400" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Cover Letter
          </span>
        </label>
      </div>

      {/* Additional questions */}
      <div>
        <button
          type="button"
          onClick={() => setShowQuestions((s) => !s)}
          className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          {showQuestions ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          Application Questions (optional)
        </button>
        <AnimatePresence>
          {showQuestions && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <textarea
                value={additionalQuestions}
                onChange={(e) => setAdditionalQuestions(e.target.value)}
                placeholder="Paste any additional application questions here (optional)…"
                rows={4}
                className="input-field mt-2 resize-none"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {mutation.isError && (
        <ErrorBanner message={mutation.error?.message ?? 'Generation failed'} />
      )}
      {downloadError && <ErrorBanner message={downloadError} />}

      <button
        onClick={handleGenerate}
        disabled={
          mutation.isPending || (!generateResume && !generateCoverLetter)
        }
        className="btn-primary flex items-center gap-2"
      >
        {mutation.isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Generating your tailored documents…
          </>
        ) : (
          <>
            <Wand2 size={16} />
            Generate Documents
          </>
        )}
      </button>

      {/* Progress section — shown while generating */}
      <AnimatePresence>
        {mutation.isPending && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-brand-100 bg-brand-50/60 p-4 space-y-3 dark:border-brand-600/20 dark:bg-brand-600/5"
          >
            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-medium text-brand-700 dark:text-brand-400">
                <span>Generating…</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-brand-100 dark:bg-brand-600/20">
                <motion.div
                  className="h-full rounded-full bg-brand-600 dark:bg-brand-500"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Time stats */}
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-100 dark:bg-brand-600/20">
                  <Clock
                    size={14}
                    className="text-brand-600 dark:text-brand-400"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wide text-brand-500 dark:text-brand-400">
                    Time Taken
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-brand-800 dark:text-brand-300">
                    {formatTime(elapsedSec)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-100 dark:bg-brand-600/20">
                  <Timer
                    size={14}
                    className="text-brand-600 dark:text-brand-400"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-wide text-brand-500 dark:text-brand-400">
                    Est. Remaining
                  </p>
                  <p className="text-sm font-semibold tabular-nums text-brand-800 dark:text-brand-300">
                    {elapsedSec >= estimatedSec
                      ? 'almost done…'
                      : formatTime(remainingSec)}
                  </p>
                </div>
              </div>
            </div>

            {/* Generation stages */}
            <div className="space-y-1">
              {stages.map((stage, idx) => {
                const isCurrent = idx === currentStageIdx
                const isDone =
                  currentStageIdx >= 0 ? idx < currentStageIdx : true
                const StageIcon = stage.icon
                return (
                  <div
                    key={stage.label}
                    className={[
                      'flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors',
                      isCurrent
                        ? 'bg-brand-100 font-semibold text-brand-800 dark:bg-brand-600/15 dark:text-brand-300'
                        : isDone
                          ? 'text-brand-500/70 dark:text-brand-500/60 line-through'
                          : 'text-brand-400/50 dark:text-brand-600/50',
                    ].join(' ')}
                  >
                    <StageIcon size={12} />
                    {stage.label}
                    {isCurrent && (
                      <span className="ml-auto animate-pulse text-[10px] text-brand-500 dark:text-brand-400">
                        ●
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-4"
          >
            <p className="text-sm font-semibold text-emerald-800">
              ✓ Documents generated successfully!
            </p>
            <div className="flex flex-wrap gap-2">
              {result.resume_file && (
                <button
                  onClick={() => handleDownload('resume')}
                  className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                >
                  <Download size={15} />
                  Download Resume PDF
                </button>
              )}
              {result.cover_letter_file && (
                <button
                  onClick={() => handleDownload('cover_letter')}
                  className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-700"
                >
                  <Download size={15} />
                  Download Cover Letter PDF
                </button>
              )}
            </div>
            {result.question_answers && (
              <div>
                <p className="mb-1.5 text-xs font-semibold text-emerald-700">
                  Application Q&amp;A Answers:
                </p>
                <textarea
                  readOnly
                  value={result.question_answers}
                  rows={6}
                  className="w-full rounded-lg border border-emerald-200 bg-white px-3 py-2 text-sm text-gray-800"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
