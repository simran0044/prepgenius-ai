export function buildProjectProfile(values) {
  const techStack = (values.techStack || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  return {
    jobTitle: values.jobTitle || values.role || 'Target role',
    description: values.description,
    experienceLevel: values.experienceLevel,
    techStack,
    interviewType: values.interviewType,
    status: 'Draft',
  }
}
