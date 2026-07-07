export function buildQuestionBank(profile) {
  const role = (profile?.jobTitle || 'target role').toLowerCase()
  const roleQuestionSets = {
    'product manager': [
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'How would you decide which customer problem to solve first when the roadmap has competing requests?',
      },
      {
        category: 'Behavioral',
        priority: 'Easy',
        text: 'Tell me about a time you had to balance customer needs with business goals.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'How would you respond if a key stakeholder pushed for a feature that your data did not support?',
      },
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'Describe how you would evaluate whether a new product initiative is worth pursuing.',
      },
      {
        category: 'Behavioral',
        priority: 'Medium',
        text: 'Share an example of when you had to influence a team without direct authority.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'If your launch plan changed last minute, how would you communicate the risk to leadership?',
      },
    ],
    'software engineer': [
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'How would you approach designing a scalable backend service for a fast-growing product?',
      },
      {
        category: 'Coding',
        priority: 'Hard',
        text: 'Write a function to reverse a string without using built-in reverse methods. Explain your approach.',
      },
      {
        category: 'Behavioral',
        priority: 'Easy',
        text: 'Tell me about a time you improved code quality in a messy legacy project.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'How would you handle a production incident while also protecting your team’s roadmap?',
      },
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'Walk me through how you would debug a performance issue in a distributed system.',
      },
      {
        category: 'Coding',
        priority: 'Hard',
        text: 'Given an array of integers, explain and implement a solution to find the two numbers that sum to a target.',
      },
      {
        category: 'Behavioral',
        priority: 'Medium',
        text: 'Describe a time you had to give or receive difficult technical feedback.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'If requirements changed midway through delivery, how would you adjust your implementation plan?',
      },
      {
        category: 'Coding',
        priority: 'Medium',
        text: 'How would you detect whether a linked list has a cycle, and how would you explain your solution clearly?',
      },
    ],
    'data scientist': [
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'How would you evaluate whether a model is truly improving the product experience?',
      },
      {
        category: 'Behavioral',
        priority: 'Easy',
        text: 'Tell me about a time your analysis changed a team’s decision.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'How would you respond if the data quality was poor but leadership wanted a quick answer?',
      },
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'Describe how you would explain a complex model to non-technical stakeholders.',
      },
      {
        category: 'Behavioral',
        priority: 'Medium',
        text: 'Share an example of when you had to defend your recommendation against strong opinions.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'If the metrics contradicted your intuition, how would you investigate the mismatch?',
      },
    ],
    designer: [
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'How would you approach a redesign when user feedback and business goals are pulling in different directions?',
      },
      {
        category: 'Behavioral',
        priority: 'Easy',
        text: 'Tell me about a time you used research to influence a design decision.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'How would you respond if stakeholders wanted a polished visual solution without enough research?',
      },
      {
        category: 'Technical',
        priority: 'Medium',
        text: 'Describe how you would build a system for consistent design decisions across a product.',
      },
      {
        category: 'Behavioral',
        priority: 'Medium',
        text: 'Share an example of when you had to iterate quickly after receiving critical feedback.',
      },
      {
        category: 'Situational',
        priority: 'Hard',
        text: 'If a launch was delayed because of design issues, how would you communicate the tradeoffs?',
      },
    ],
  }

  const questions = roleQuestionSets[role] || [
    {
      category: 'Technical',
      priority: 'Medium',
      text: `Explain how you would approach a challenging ${profile?.jobTitle || 'role'} implementation.`,
    },
    {
      category: 'Behavioral',
      priority: 'Easy',
      text: 'Tell me about a time you collaborated with a cross-functional team to achieve a goal.',
    },
    {
      category: 'Situational',
      priority: 'Hard',
      text: 'How would you respond if priorities changed unexpectedly during delivery?',
    },
    {
      category: 'Technical',
      priority: 'Hard',
      text: `Walk me through how you would debug a production issue in a ${profile?.jobTitle || 'role'} workflow.`,
    },
    {
      category: 'Behavioral',
      priority: 'Medium',
      text: 'Describe a time you received difficult feedback and how you handled it.',
    },
    {
      category: 'Situational',
      priority: 'Hard',
      text: 'If you had to start over on a project with incomplete requirements, how would you proceed?',
    },
  ]

  return questions.map((question, index) => ({
    ...question,
    id: `${question.category}-${index + 1}`,
  }))
}

export function getFeedbackForAnswer(question, answer) {
  if (!answer?.trim()) {
    return 'Share a concrete example or approach so the feedback can be more useful.'
  }

  if (question.category === 'Technical') {
    return 'Your answer is on the right track. Try adding an example, constraint, or tradeoff to make it stronger.'
  }

  if (question.category === 'Coding') {
    return 'Good start. Include the algorithm, time complexity, and a quick explanation of why your approach works.'
  }

  if (question.category === 'Behavioral') {
    return 'Good structure. Consider highlighting your role, the action you took, and the outcome.'
  }

  return 'Nice response. Frame it around the decision you made and the result it created.'
}
