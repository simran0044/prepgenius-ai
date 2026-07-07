export function analyzeResume(resumeText, profile) {
  const text = (resumeText || '').toLowerCase()
  const detectedSkills = []

  if (text.includes('react')) detectedSkills.push('React')
  if (text.includes('node')) detectedSkills.push('Node.js')
  if (text.includes('typescript')) detectedSkills.push('TypeScript')
  if (text.includes('leadership')) detectedSkills.push('Leadership')

  const requiredSkills = profile?.techStack || ['Communication', 'Leadership']
  const missingSkills = requiredSkills.filter((skill) => !detectedSkills.includes(skill))

  const matchScore = Math.min(100, Math.max(40, 60 + detectedSkills.length * 8 - missingSkills.length * 4))

  return {
    detectedSkills,
    requiredSkills,
    missingSkills,
    matchScore,
    summary: `Your resume aligns well with ${profile?.jobTitle || 'the target role'} and is ready for a focused review.`,
    suggestions: [
      'Add measurable outcomes to each bullet point',
      'Highlight the most relevant tools and projects first',
      'Quantify achievements and leadership impact',
    ],
  }
}
