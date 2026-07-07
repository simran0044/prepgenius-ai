const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export function buildLiveBehaviorMetrics({
  videoReady = false,
  isSpeaking = false,
  answerLength = 0,
  speechDuration = 0,
  transcriptLength = 0,
} = {}) {
  const eyeContactScore = clamp(
    5.3 + (videoReady ? 1.7 : 0) + (isSpeaking ? 0.9 : 0.2) + Math.min(1.2, answerLength / 180),
    0,
    10,
  )
  const postureScore = clamp(
    6.1 + (videoReady ? 1.1 : 0) + (speechDuration > 10 ? 0.8 : 0.2) + (answerLength > 80 ? 0.6 : 0.1),
    0,
    10,
  )
  const engagementScore = clamp(
    6.0 + (transcriptLength > 40 ? 1.4 : 0.3) + (isSpeaking ? 0.8 : 0.2) + (videoReady ? 0.6 : 0),
    0,
    10,
  )
  const confidenceScore = clamp((eyeContactScore + postureScore + engagementScore) / 3, 0, 10)

  return {
    eyeContactScore: Number(eyeContactScore.toFixed(1)),
    postureScore: Number(postureScore.toFixed(1)),
    engagementScore: Number(engagementScore.toFixed(1)),
    confidenceScore: Number(confidenceScore.toFixed(1)),
  }
}

export function formatLiveClock(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds))
  const minutes = String(Math.floor(safeSeconds / 60)).padStart(2, '0')
  const seconds = String(safeSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}

export function getLiveQuestionsForRole(role = 'General') {
  const roleQuestionMaps = {
    General: [
      'Tell me about yourself and one thing you enjoy doing outside work.',
      'What is a small challenge you have handled well recently?',
      'Why are you interested in this opportunity?',
      'What is a strength you bring to a team?',
      'Where do you see yourself in 5 years?',
      'What are your strengths?',
      'Tell me about a time you learned something new quickly.',
    ],
    'Software Engineer': [
      'Tell me about a simple project you built and what you learned from it.',
      'How do you usually approach a bug you have not seen before?',
      'What do you enjoy most about coding?',
      'Describe a time you improved a small part of an existing project.',
      'How do you explain a technical idea to someone new to it?',
    ],
    'Product Manager': [
      'How do you decide what to focus on first in a new project?',
      'Tell me about a time you helped a team stay aligned on a goal.',
      'What makes a product feature useful to users?',
      'How do you handle feedback from different stakeholders?',
      'Describe a simple way you track whether a project is moving forward.',
    ],
    Designer: [
      'Tell me about a design you created that you felt proud of.',
      'How do you begin when you need to solve a design problem?',
      'What do you look for when reviewing your own design work?',
      'Describe a time you changed a design after getting feedback.',
      'How do you keep your designs simple and easy to use?',
    ],
  }

  const selectedQuestions = roleQuestionMaps[role] || roleQuestionMaps.General

  return selectedQuestions.map((text, index) => ({
    id: `live-${role.toLowerCase().replace(/\s+/g, '-')}-${index + 1}`,
    category: 'Live',
    priority: index % 2 === 0 ? 'High' : 'Medium',
    text,
  }))
}
