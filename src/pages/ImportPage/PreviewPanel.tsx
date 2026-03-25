import type { ProfileSchema } from '../../api/types'
import ProfileSectionCard from '../../components/ProfileSectionCard'
import SkillBadge from '../../components/SkillBadge'

interface PreviewPanelProps {
  profile: ProfileSchema
}

export default function PreviewPanel({ profile }: PreviewPanelProps) {
  return (
    <div className="space-y-4">
      {/* Basic Info */}
      <ProfileSectionCard title="Basic Info">
        <div className="grid gap-2 text-sm sm:grid-cols-2">
          {[
            ['Name', profile.name],
            ['Email', profile.email],
            ['Phone', profile.phone],
            ['Location', profile.location],
            ['LinkedIn', profile.linkedin],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="font-medium text-gray-600 dark:text-gray-400">
                {label}:{' '}
              </span>
              <span className="text-gray-900 dark:text-gray-100">
                {value || '—'}
              </span>
            </div>
          ))}
          {profile.summary && (
            <div className="sm:col-span-2">
              <span className="font-medium text-gray-600 dark:text-gray-400">
                Summary:{' '}
              </span>
              <span className="text-gray-900 dark:text-gray-100">
                {profile.summary}
              </span>
            </div>
          )}
        </div>
      </ProfileSectionCard>

      {/* Skills */}
      {profile.skills.length > 0 && (
        <ProfileSectionCard title="Skills">
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <SkillBadge key={s} skill={s} />
            ))}
          </div>
        </ProfileSectionCard>
      )}

      {/* Experience */}
      {profile.experience.length > 0 && (
        <ProfileSectionCard title="Experience">
          <div className="space-y-4">
            {profile.experience.map((exp, i) => (
              <div
                key={i}
                className="border-l-2 border-indigo-200 pl-3 dark:border-indigo-800"
              >
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {exp.role}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {exp.company} {exp.years && `· ${exp.years}`}
                </p>
                <ul className="mt-1 space-y-0.5">
                  {(Array.isArray(exp.description)
                    ? exp.description
                    : (exp.description as unknown as string).split('\n')
                  ).map((d, j) => (
                    <li
                      key={j}
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ProfileSectionCard>
      )}

      {/* Projects */}
      {profile.projects.length > 0 && (
        <ProfileSectionCard title="Projects">
          <div className="space-y-4">
            {profile.projects.map((proj, i) => (
              <div key={i}>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {proj.name}
                </p>
                <ul className="mt-1 space-y-0.5">
                  {(Array.isArray(proj.description)
                    ? proj.description
                    : (proj.description as unknown as string).split('\n')
                  ).map((d, j) => (
                    <li
                      key={j}
                      className="text-sm text-gray-700 dark:text-gray-300"
                    >
                      {d}
                    </li>
                  ))}
                </ul>
                {proj.technologies.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {proj.technologies.map((t) => (
                      <SkillBadge key={t} skill={t} variant="amber" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ProfileSectionCard>
      )}

      {/* Certifications */}
      {profile.certifications.length > 0 && (
        <ProfileSectionCard title="Certifications">
          <ul className="space-y-1">
            {profile.certifications.map((c, i) => (
              <li key={i} className="text-sm text-gray-800 dark:text-gray-200">
                • {c}
              </li>
            ))}
          </ul>
        </ProfileSectionCard>
      )}

      {/* Education */}
      {profile.education.length > 0 && (
        <ProfileSectionCard title="Education">
          <div className="space-y-3">
            {profile.education.map((edu, i) => (
              <div key={i}>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {edu.degree}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {edu.institution} {edu.years && `· ${edu.years}`}
                </p>
              </div>
            ))}
          </div>
        </ProfileSectionCard>
      )}
    </div>
  )
}
