import { describe, expect, it } from 'vitest'
import { analyzeResume } from './resumeAnalyzer'

describe('resume analyzer', () => {
  it('extracts skills and computes a match score', () => {
    const analysis = analyzeResume('React TypeScript leadership', { jobTitle: 'Frontend Engineer', techStack: ['React', 'TypeScript'] })

    expect(analysis.detectedSkills).toContain('React')
    expect(analysis.matchScore).toBeGreaterThan(0)
    expect(analysis.missingSkills.length).toBeGreaterThanOrEqual(0)
  })
})
