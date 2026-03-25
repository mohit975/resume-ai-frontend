interface SkillBadgeProps {
  skill: string
  variant?: 'default' | 'green' | 'red' | 'amber'
}

const variantClasses = {
  default: 'bg-brand-50 text-brand-700',
  green: 'bg-emerald-50 text-emerald-700',
  red: 'bg-red-50 text-red-700',
  amber: 'bg-amber-50 text-amber-700',
}

export default function SkillBadge({
  skill,
  variant = 'default',
}: SkillBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {skill}
    </span>
  )
}
