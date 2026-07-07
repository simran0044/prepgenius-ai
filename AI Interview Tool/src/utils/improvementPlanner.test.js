import { describe, expect, it } from 'vitest'
import { buildImprovementPlan } from './improvementPlanner'

describe('improvement planner', () => {
  it('creates a roadmap with weak areas and weekly tasks', () => {
    const plan = buildImprovementPlan({ averageScore: 6.8 }, { jobTitle: 'Frontend Engineer' })

    expect(plan.weakAreas.length).toBe(3)
    expect(plan.roadmap.length).toBe(3)
    expect(plan.summary).toContain('Frontend Engineer')
  })
})
