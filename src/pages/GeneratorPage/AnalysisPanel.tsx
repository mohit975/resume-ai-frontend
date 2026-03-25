import { motion } from 'framer-motion'
import ScoreRing from '../../components/ScoreRing'
import SkillBadge from '../../components/SkillBadge'
import ErrorBanner from '../../components/ErrorBanner'
import type { JobAnalysisResponse } from '../../api/types'

interface AnalysisPanelProps {
  analysis: JobAnalysisResponse
}

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function AnalysisPanel({ analysis }: AnalysisPanelProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="space-y-4"
    >
      {analysis.status === 'manual_review' && (
        <ErrorBanner message="The AI could not produce a structured analysis. These results may be incomplete — please review manually." />
      )}

      {/* Score + summary */}
      <motion.div
        variants={fadeUp}
        className="card p-5 flex flex-col items-center gap-5 md:flex-row md:items-start"
      >
        <div className="shrink-0">
          <ScoreRing score={analysis.matching_score} size={110} />
        </div>
        <div className="flex-1 space-y-1.5">
          {analysis.company_name && (
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              {analysis.company_name}
              {analysis.company_location && (
                <span className="font-normal text-gray-500 dark:text-gray-400">
                  {' '}
                  · {analysis.company_location}
                </span>
              )}
            </p>
          )}
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Match Summary
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {analysis.summary}
          </p>
        </div>
      </motion.div>

      {/* Skills breakdown */}
      <div className="grid gap-4 sm:grid-cols-2">
        <motion.div variants={fadeUp} className="card p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
              ✓
            </span>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              Matched Skills
              <span className="ml-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
                {analysis.matched_skills.length}
              </span>
            </h3>
          </div>
          {analysis.matched_skills.length === 0 ? (
            <p className="text-xs text-gray-400">None detected</p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {analysis.matched_skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} variant="green" />
              ))}
            </div>
          )}
        </motion.div>

        <motion.div variants={fadeUp} className="card p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-xs text-red-600 dark:bg-red-900/40 dark:text-red-400">
              ✗
            </span>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              Missing Skills
              <span className="ml-1.5 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600 dark:bg-red-900/30 dark:text-red-400">
                {analysis.missing_skills.length}
              </span>
            </h3>
          </div>
          {analysis.missing_skills.length === 0 ? (
            <p className="text-xs text-emerald-600 font-medium">
              None — great fit!
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {analysis.missing_skills.map((skill) => (
                <SkillBadge key={skill} skill={skill} variant="red" />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
