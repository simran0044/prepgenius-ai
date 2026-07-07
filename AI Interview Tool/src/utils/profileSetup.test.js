import { describe, expect, it } from 'vitest'
import { buildProjectProfile } from './profileSetup'

describe('buildProjectProfile', () => {
  it('normalizes the tech stack and sets a default status', () => {
    const profile = buildProjectProfile({
      jobTitle: 'Frontend Engineer',
      description: 'Build polished user experiences.',
      experienceLevel: 'Mid',
      techStack: 'React, Node.js, Tailwind',
      interviewType: 'Mixed',
    })

    expect(profile).toMatchObject({
      jobTitle: 'Frontend Engineer',
      description: 'Build polished user experiences.',
      experienceLevel: 'Mid',
      interviewType: 'Mixed',
      status: 'Draft',
    })
    expect(profile.techStack).toEqual(['React', 'Node.js', 'Tailwind'])
  })
})
