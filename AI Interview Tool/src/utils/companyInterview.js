const companyProfiles = {
  Google: {
    focus: 'System design, ownership, and collaborative problem solving',
    difficulty: 'High',
    tips: [
      'Show structured thinking and tradeoff awareness.',
      'Highlight ownership, impact, and learning from ambiguity.',
    ],
    previousQuestions: [
      'Design a scalable notification system for a global product.',
      'How would you improve search latency for a large-scale app?',
    ],
    threshold: 7.5,
  },
  Amazon: {
    focus: 'Leadership principles, clarity, and customer obsession',
    difficulty: 'Medium',
    tips: [
      'Use the STAR format and emphasize measurable results.',
      'Be explicit about customer impact and operational excellence.',
    ],
    previousQuestions: [
      'Tell me about a time you streamlined a painful workflow.',
      'How would you handle a customer escalations issue?',
    ],
    threshold: 7.2,
  },
  Microsoft: {
    focus: 'Product thinking, collaboration, and execution',
    difficulty: 'Medium',
    tips: [
      'Discuss how you learn quickly and work across boundaries.',
      'Frame decisions around long-term product health.',
    ],
    previousQuestions: [
      'Describe a product improvement you led end-to-end.',
      'How do you handle feedback from multiple stakeholders?',
    ],
    threshold: 7.0,
  },
  Meta: {
    focus: 'Product sense, metrics, and experimentation',
    difficulty: 'High',
    tips: [
      'Ground answers in metrics and user impact.',
      'Show how you turn ambiguity into testable hypotheses.',
    ],
    previousQuestions: [
      'How would you increase engagement for a new feature?',
      'Describe a decision you made using data rather than intuition.',
    ],
    threshold: 7.4,
  },
  Startup: {
    focus: 'Adaptability, ownership, and pace',
    difficulty: 'Medium',
    tips: [
      'Show that you can operate without perfect context.',
      'Highlight resourcefulness and cross-functional execution.',
    ],
    previousQuestions: [
      'How would you build the first version of a new product?',
      'Tell me about a time you wore many hats to move a team forward.',
    ],
    threshold: 6.8,
  },
}

export function buildCompanyInterviewPlan(profile, company) {
  const profileData = companyProfiles[company] || companyProfiles.Google
  const questions = [
    {
      id: `${company}-q1`,
      category: 'Technical',
      priority: 'High',
      text: `${company} style: ${profile?.jobTitle || 'target role'} — ${profileData.focus}`,
    },
    {
      id: `${company}-q2`,
      category: 'Behavioral',
      priority: 'Medium',
      text: `Describe a time you demonstrated ownership in a fast-moving ${company} environment.`,
    },
  ]

  return {
    company,
    difficulty: profileData.difficulty,
    focus: profileData.focus,
    tips: profileData.tips,
    previousQuestions: profileData.previousQuestions,
    questions,
  }
}

export function evaluateCompanyInterview(metrics, company) {
  const profileData = companyProfiles[company] || companyProfiles.Google
  const averageScore = metrics?.averageScore ?? 0
  const status = averageScore >= profileData.threshold ? 'Pass' : 'Needs work'

  return {
    status,
    threshold: profileData.threshold,
    averageScore,
    company,
  }
}
