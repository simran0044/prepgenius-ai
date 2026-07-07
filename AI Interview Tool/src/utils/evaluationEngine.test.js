import { describe, expect, it } from 'vitest'
import { buildAnalytics, evaluateAnswer } from './evaluationEngine'

describe('evaluation engine', () => {
  it('returns a scored evaluation with dimensions and feedback', () => {
    const evaluation = evaluateAnswer({ category: 'Technical' }, 'I used an example because it mattered.')

    expect(evaluation.score).toBeGreaterThan(0)
    expect(evaluation.dimensions).toHaveProperty('accuracy')
    expect(evaluation.feedback.strengths.length).toBeGreaterThan(0)
  })

  it('builds analytics from a set of results', () => {
    const analytics = buildAnalytics([
      { score: 7 },
      { score: 8 },
      { score: 6 },
    ])

    expect(analytics.averageScore).toBe(7)
    expect(analytics.radar.length).toBe(5)
    expect(analytics.heatmap.length).toBe(4)
  })
})
