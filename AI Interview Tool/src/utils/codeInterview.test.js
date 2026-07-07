import { describe, expect, it } from 'vitest'
import { buildCodingChallenge, evaluateCodingSubmission } from './codeInterview'

describe('code interview helpers', () => {
  it('builds a coding challenge for the selected language', () => {
    const challenge = buildCodingChallenge('DSA', 'Python')

    expect(challenge.language).toBe('Python')
    expect(challenge.problemType).toBe('DSA')
    expect(challenge.starterCode).toContain('def')
  })

  it('returns a challenge with a distinct coding prompt when DSA is selected', () => {
    const challenge = buildCodingChallenge('DSA', 'JavaScript')

    expect(challenge.prompt).toBeTruthy()
    expect(challenge.title).toBeTruthy()
  })

  it('evaluates a submission with correctness, complexity, and quality feedback', () => {
    const challenge = buildCodingChallenge('Debugging', 'JavaScript')
    const evaluation = evaluateCodingSubmission(
      `function sum(a, b) { return a + b }`,
      challenge,
    )

    expect(evaluation.correctness).toBeGreaterThan(0)
    expect(evaluation.complexity).toBeDefined()
    expect(evaluation.feedback).toContain('quality')
  })
})
