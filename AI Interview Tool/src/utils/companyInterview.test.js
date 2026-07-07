import { describe, expect, it } from 'vitest'
import { buildCompanyInterviewPlan, evaluateCompanyInterview } from './companyInterview'

describe('company interview helpers', () => {
  it('builds a company-specific plan with tailored tips and questions', () => {
    const plan = buildCompanyInterviewPlan({ jobTitle: 'Software Engineer' }, 'Google')

    expect(plan.company).toBe('Google')
    expect(plan.tips.length).toBeGreaterThan(0)
    expect(plan.previousQuestions.length).toBeGreaterThan(0)
    expect(plan.questions[0].text).toContain('Google')
  })

  it('evaluates interviews against company thresholds', () => {
    const outcome = evaluateCompanyInterview({ averageScore: 8.6 }, 'Amazon')

    expect(outcome.status).toBe('Pass')
    expect(outcome.threshold).toBeGreaterThan(0)
  })
})
