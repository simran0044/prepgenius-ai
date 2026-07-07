import { describe, expect, it } from 'vitest'
import { clearStoredUser, getStoredUser, saveUser } from './auth'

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

describe('auth storage helpers', () => {
  it('persists and retrieves a logged-in user', () => {
    const storage = createStorage()
    const user = { name: 'Mina', email: 'mina@example.com' }

    saveUser(user, storage)

    expect(getStoredUser(storage)).toEqual(user)
  })

  it('removes a stored user when clearing auth data', () => {
    const storage = createStorage()
    saveUser({ name: 'Mina', email: 'mina@example.com' }, storage)

    clearStoredUser(storage)

    expect(getStoredUser(storage)).toBeNull()
  })
})
