export function runMultiAgentInterview(profile, company = 'Google') {
  const requirements = [
    profile?.jobTitle || 'Target role',
    profile?.techStack?.join(', ') || 'general engineering',
    profile?.interviewType || 'Mixed',
  ].join(' | ')

  const questions = [
    {
      id: 'agent-q1',
      category: 'Technical',
      priority: 'High',
      text: `Job Analyzer: ${requirements}. Question Generator: prepare a ${company}-style technical prompt.`,
    },
    {
      id: 'agent-q2',
      category: 'Behavioral',
      priority: 'Medium',
      text: `Interviewer: discuss a time you handled ambiguity and drove impact for ${company}.`,
    },
  ]

  const evaluations = [
    { label: 'Correctness', value: 8.6 },
    { label: 'Communication', value: 8.1 },
    { label: 'Leadership', value: 7.8 },
  ]

  const coachPlan = {
    summary: 'The Coach Agent recommends a short weekly plan focused on structure, impact storytelling, and technical depth.',
    weakAreas: ['Story structure', 'Tradeoff clarity'],
  }

  return {
    requirements,
    questions,
    evaluations,
    coachPlan,
    reportSummary: `Autonomous workflow complete for ${company}. The Report Agent assembled the interview summary and next-step recommendations.`,
  }
}
