export function evaluateAnswer(question, answer) {
  const normalized = (answer || '').trim().toLowerCase()
  const score = Math.min(10, Math.max(3, Math.round((normalized.length > 40 ? 7 : 5) + (normalized.includes('because') ? 1 : 0) + (normalized.includes('example') ? 1 : 0) + (question.category === 'Technical' ? 1 : 0))))

  const strengths = []
  const gaps = []

  if (normalized.includes('because') || normalized.includes('example')) {
    strengths.push('Used concrete reasoning or examples')
  } else {
    gaps.push('Add a concrete example or supporting detail')
  }

  if (question.category === 'Technical') {
    strengths.push('Showed structured technical thinking')
  } else {
    strengths.push('Communicated clearly and with purpose')
  }

  if (normalized.length < 25) {
    gaps.push('Expand your answer with more depth')
  }

  return {
    score,
    dimensions: {
      accuracy: Math.min(10, score - 1),
      depth: Math.min(10, score + 1),
      communication: Math.min(10, score),
      relevance: Math.min(10, score - 0),
    },
    feedback: {
      strengths,
      gaps,
      improvements: [
        'Add a direct example from a real project or scenario',
        'Mention the decision you made and the result it created',
        'Tie your answer back to the role requirements',
      ],
    },
    idealAnswer: `A strong response would outline the situation, the action taken, and the result achieved in a concise but specific way.`,
  }
}

export function buildAnalytics(results) {
  const dimensions = ['Technical', 'Communication', 'Problem Solving', 'Confidence', 'Depth']
  const averageScore = results.reduce((sum, result) => sum + result.score, 0) / (results.length || 1)

  const radar = dimensions.map((dimension, index) => ({
    label: dimension,
    value: Math.round(Math.min(10, averageScore + index * 0.2)),
  }))

  const questionScores = results.map((result, index) => ({
    label: `Q${index + 1}`,
    value: result.score,
  }))

  const heatmap = [
    { topic: 'System design', strength: 'strong' },
    { topic: 'Behavioral stories', strength: 'medium' },
    { topic: 'Communication', strength: 'strong' },
    { topic: 'Leadership', strength: 'weak' },
  ]

  return {
    averageScore: Number(averageScore.toFixed(1)),
    percentile: Math.max(1, Math.min(99, Math.round(averageScore * 8.5))),
    radar,
    questionScores,
    heatmap,
    trend: [6.4, 7.1, 7.8, averageScore],
  }
}
