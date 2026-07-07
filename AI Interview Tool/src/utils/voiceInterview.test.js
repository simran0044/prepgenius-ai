import { describe, expect, it } from 'vitest'
import { speakText } from './voiceInterview'

describe('voice interview helpers', () => {
  it('returns null when speech synthesis is unavailable', () => {
    expect(speakText('Hello')).toBeNull()
  })
})
