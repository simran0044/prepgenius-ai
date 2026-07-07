import { describe, expect, it } from 'vitest'
import { getStoredInterviewCount, getStoredProjects, getStoredTheme, incrementCompletedInterviews, saveProjects, saveTheme } from './database'

function createStorage() {
  const store = new Map()
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null
    },
    setItem(key, value) {
      store.set(key, value)
    },
    removeItem(key) {
      store.delete(key)
    },
  }
}

describe('database helpers', () => {
  it('persists projects in storage', () => {
    const storage = createStorage()
    const projects = [{ id: 1, name: 'Leadership prep' }]

    saveProjects(projects, storage)

    expect(getStoredProjects(storage)).toEqual(projects)
  })

  it('persists the selected theme', () => {
    const storage = createStorage()

    saveTheme('dark', storage)

    expect(getStoredTheme(storage)).toBe('dark')
  })

  it('tracks completed interviews across sessions', () => {
    const storage = createStorage()

    expect(getStoredInterviewCount(storage)).toBe(0)

    incrementCompletedInterviews(storage)
    incrementCompletedInterviews(storage)

    expect(getStoredInterviewCount(storage)).toBe(2)
  })
})
