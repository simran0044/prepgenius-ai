import { describe, expect, it } from 'vitest'
import { buildLiveBehaviorMetrics, formatLiveClock } from './liveInterview'

describe('live interview helpers', () => {
  it('builds a sensible confidence profile from live-session signals', () => {
    const metrics = buildLiveBehaviorMetrics({
      videoReady: true,
      isSpeaking: true,
      answerLength: 140,
      speechDuration: 24,
      transcriptLength: 100,
    })

    expect(metrics.confidenceScore).toBeGreaterThan(7)
    expect(metrics.eyeContactScore).toBeGreaterThan(0)
    expect(metrics.postureScore).toBeGreaterThan(0)
    expect(metrics.engagementScore).toBeGreaterThan(6)
  })

  it('formats durations for the live session timer', () => {
    expect(formatLiveClock(65)).toBe('01:05')
  })
})
