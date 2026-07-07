export function getStoredUser(storage = globalThis.localStorage) {
  if (!storage) {
    return null
  }

  try {
    const rawUser = storage.getItem('aiInterviewUser')
    return rawUser ? JSON.parse(rawUser) : null
  } catch {
    return null
  }
}

export function saveUser(user, storage = globalThis.localStorage) {
  if (!storage) {
    return
  }

  if (!user) {
    storage.removeItem('aiInterviewUser')
    return
  }

  storage.setItem('aiInterviewUser', JSON.stringify(user))
}

export function clearStoredUser(storage = globalThis.localStorage) {
  if (!storage) {
    return
  }

  storage.removeItem('aiInterviewUser')
}
