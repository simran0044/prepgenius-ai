export function createPeerRoom({ roomId, role, participantName }) {
  return {
    roomId: roomId || `room-${Math.random().toString(36).slice(2, 8)}`,
    role,
    participantName,
    createdAt: new Date().toISOString(),
    messages: [],
    status: 'Waiting for partner',
  }
}

export function buildPeerTranscript(messages = []) {
  return messages.map((message) => `${message.author}: ${message.text}`).join('\n')
}

export function buildPeerSummary(room) {
  const totalMessages = room?.messages?.length || 0
  return {
    roomId: room?.roomId || 'unknown',
    status: room?.status || 'Waiting for partner',
    totalMessages,
    summary: totalMessages > 0
      ? 'A live peer interview session was completed with structured back-and-forth feedback.'
      : 'The room was created but no messages were exchanged yet.',
  }
}
