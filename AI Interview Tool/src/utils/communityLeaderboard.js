const initialLeaderboard = [
  { name: 'Mina', role: 'Software Engineer', company: 'Google', score: 94, badge: 'Perfect Score' },
  { name: 'Jules', role: 'Product Designer', company: 'Microsoft', score: 91, badge: '10-streak' },
  { name: 'Ava', role: 'Data Scientist', company: 'Amazon', score: 89, badge: 'First Interview' },
]

const initialQuestions = [
  { id: 1, title: 'Explain trade-offs in caching strategies', votes: 12, author: 'Nina' },
  { id: 2, title: 'How do you drive clarity in ambiguous product work?', votes: 8, author: 'Leo' },
]

export function getLeaderboard() {
  return initialLeaderboard
}

export function getCommunityQuestions() {
  return initialQuestions
}

export function voteOnQuestion(questionId, delta) {
  return initialQuestions.map((question) =>
    question.id === questionId ? { ...question, votes: question.votes + delta } : question,
  )
}
