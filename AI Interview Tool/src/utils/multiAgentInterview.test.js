import { describe, expect, it } from 'vitest'
import { runMultiAgentInterview } from './multiAgentInterview'

describe('multi-agent interview helpers', () => {
  it('creates a full one-click interview workflow', () => {
    const flow = runMultiAgentInterview({ jobTitle: 'Software Engineer', techStack: ['React'], interviewType: 'Technical' }, 'Google')

    expect(flow.questions.length).toBeGreaterThan(0)
    expect(flow.evaluations.length).toBeGreaterThan(0)
    expect(flow.reportSummary).toContain('Autonomous')
  })
})
