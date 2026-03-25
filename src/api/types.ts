export interface ProfileExperienceItem {
  role: string
  company: string
  years: string
  description: string[]
}

export interface ProfileProjectItem {
  name: string
  description: string[]
  technologies: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  years?: string | null
}

export interface ProfileSchema {
  name: string
  email: string
  phone: string
  location: string
  linkedin: string
  summary: string
  skills: string[]
  experience: ProfileExperienceItem[]
  certifications: string[]
  projects: ProfileProjectItem[]
  education: EducationItem[]
}

export interface GenerateRequest {
  job_description: string
  company_name?: string | null
  company_location?: string | null
  additional_questions?: string | null
  generate_resume: boolean
  generate_cover_letter: boolean
}

export interface GeneratedFilesResponse {
  resume_file: string | null
  cover_letter_file: string | null
  question_answers: string | null
}

export interface JobAnalysisResponse {
  matching_score: number
  matched_skills: string[]
  missing_skills: string[]
  summary: string
  company_name?: string | null
  company_location?: string | null
  status: 'ok' | 'manual_review'
}

export interface HistoryFileItem {
  filename: string
  file_type: 'resume' | 'cover_letter' | 'question_answers' | 'unknown'
  extension: 'pdf' | 'html' | 'txt'
  timestamp: string
  download_url: string
}
