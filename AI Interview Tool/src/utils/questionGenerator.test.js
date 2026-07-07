import { describe, expect, it } from 'vitest'
import { buildQuestionBank, getFeedbackForAnswer } from './questionGenerator'

describe('question generator helpers', () => {
  it('builds a mixed question bank from a profile', () => {
    const questions = buildQuestionBank({ jobTitle: 'Product Designer' })

    expect(questions.length).toBe(6)
    expect(questions[0].category).toBe('Technical')
    expect(questions[0].priority).toBe('Medium')
  })

  it('returns tailored feedback based on answer quality', () => {
    const question = { category: 'Behavioral', text: 'Tell me about a time you led a project.' }
    expect(getFeedbackForAnswer(question, 'I led a team and launched it.')).toContain('role')
  })

  it('creates role-specific prompts for product roles', () => {
    const questions = buildQuestionBank({ jobTitle: 'Product Manager' })
    const promptText = questions.map((question) => question.text).join(' ')

    expect(promptText).toMatch(/customer|roadmap|priorit/i)
  })
})
