interface ScoreRingProps {
  score: number
  size?: number
  strokeWidth?: number
}

function getColor(score: number) {
  if (score >= 75) return { stroke: '#22c55e', text: 'text-green-500' }
  if (score >= 50) return { stroke: '#f59e0b', text: 'text-amber-500' }
  return { stroke: '#ef4444', text: 'text-red-500' }
}

export default function ScoreRing({
  score,
  size = 120,
  strokeWidth = 10,
}: ScoreRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const { stroke, text } = getColor(score)

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-gray-200 dark:text-gray-700"
        />
        {/* Filled arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      {/* Score label overlaid */}
      <div className="relative" style={{ marginTop: -(size + 4) }}>
        <div
          className={`flex items-center justify-center font-bold ${text}`}
          style={{ width: size, height: size, fontSize: size * 0.24 }}
        >
          {score}%
        </div>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">Match Score</p>
    </div>
  )
}
