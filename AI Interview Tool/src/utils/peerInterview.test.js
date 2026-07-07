import { describe, expect, it } from 'vitest'
import { buildPeerSummary, createPeerRoom } from './peerInterview'

describe('peer interview helpers', () => {
  it('creates a room with a shareable identifier', () => {
    const room = createPeerRoom({ roomId: 'abc123', role: 'Interviewer', participantName: 'Alex' })

    expect(room.roomId).toBe('abc123')
    expect(room.role).toBe('Interviewer')
  })

  it('builds a summary from exchanged messages', () => {
    const summary = buildPeerSummary({ roomId: 'abc123', status: 'Live', messages: [{ author: 'Alex', text: 'Let us begin.' }] })

    expect(summary.totalMessages).toBe(1)
    expect(summary.status).toBe('Live')
  })
})
