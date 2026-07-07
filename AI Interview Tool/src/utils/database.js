const PROJECTS_KEY = 'aiInterviewProjects'
const THEME_KEY = 'prepgenius-theme'
const COMPLETED_INTERVIEWS_KEY = 'prepgenius-completed-interviews'

const starterProjects = [
  {
    id: 1,
    name: 'Leadership prep',
    role: 'Product Manager',
    focus: 'Storytelling',
    status: 'Ready',
    lastUpdated: '2h ago',
  },
  {
    id: 2,
    name: 'Frontend deep dive',
    role: 'Frontend Engineer',
    focus: 'System design',
    status: 'Review',
    lastUpdated: 'Today',
  },
]

export function getStoredProjects(storage = globalThis.localStorage) {
  if (!storage) {
    return starterProjects
  }

  try {
    const rawProjects = storage.getItem(PROJECTS_KEY)
    return rawProjects ? JSON.parse(rawProjects) : starterProjects
  } catch {
    return starterProjects
  }
}

export function saveProjects(projects, storage = globalThis.localStorage) {
  if (!storage) {
    return
  }

  storage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export function getStoredTheme(storage = globalThis.localStorage) {
  if (!storage) {
    return 'light'
  }

  try {
    return storage.getItem(THEME_KEY) || 'light'
  } catch {
    return 'light'
  }
}

export function saveTheme(theme, storage = globalThis.localStorage) {
  if (!storage) {
    return
  }

  storage.setItem(THEME_KEY, theme)
}

export function getStoredInterviewCount(storage = globalThis.localStorage) {
  if (!storage) {
    return 0
  }

  try {
    const rawCount = storage.getItem(COMPLETED_INTERVIEWS_KEY)
    const parsedCount = Number(rawCount)
    return Number.isFinite(parsedCount) && parsedCount > 0 ? parsedCount : 0
  } catch {
    return 0
  }
}

export function incrementCompletedInterviews(storage = globalThis.localStorage) {
  if (!storage) {
    return 0
  }

  const nextCount = getStoredInterviewCount(storage) + 1
  storage.setItem(COMPLETED_INTERVIEWS_KEY, String(nextCount))
  return nextCount
}
