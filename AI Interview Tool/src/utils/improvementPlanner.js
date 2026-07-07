export function buildImprovementPlan(analytics, profile) {
  const weakAreas = [
    'Communication clarity',
    'Technical depth',
    'Structured storytelling',
  ]

  const roadmap = [
    {
      week: 'Week 1',
      focus: 'Foundation',
      tasks: ['Review core concepts', 'Practice 5 short answers', 'Record one mock response'],
      resources: ['Interview prep notes', 'Role-specific cheatsheet'],
    },
    {
      week: 'Week 2',
      focus: 'Depth',
      tasks: ['Add examples to each answer', 'Practice STAR stories', 'Prepare 3 strong case examples'],
      resources: ['Case-study workbook', 'Mock interview prompts'],
    },
    {
      week: 'Week 3',
      focus: 'Confidence',
      tasks: ['Run a timed mock session', 'Refine delivery', 'Review weak answers'],
      resources: ['Speaking drill checklist', 'Peer feedback template'],
    },
  ]

  return {
    weakAreas: weakAreas.slice(0, 3),
    roadmap,
    summary: `For ${profile?.jobTitle || 'your target role'}, focus on clarifying your examples, strengthening technical depth, and turning feedback into repeated practice.`,
    analytics,
  }
}
