import { describe, expect, it } from 'vitest'
import { getCommunityQuestions, getLeaderboard, voteOnQuestion } from './communityLeaderboard'

describe('community leaderboard helpers', () => {
  it('returns a leaderboard with seeded entries', () => {
    const leaderboard = getLeaderboard()

    expect(leaderboard.length).toBeGreaterThan(0)
    expect(leaderboard[0].company).toBeDefined()
  })

  it('updates question votes', () => {
    const updated = voteOnQuestion(1, 1)

    expect(updated.find((question) => question.id === 1).votes).toBeGreaterThan(0)
    expect(getCommunityQuestions().length).toBeGreaterThan(0)
  })
})
