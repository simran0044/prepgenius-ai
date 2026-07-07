import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { buildBackendConfig, loadState, saveState } from './db.js'

describe('database store', () => {
  it('prefers postgres when DATABASE_URL is provided', () => {
    const config = buildBackendConfig({ DATABASE_URL: 'postgresql://user:pass@db.example.com:5432/app' })

    expect(config.kind).toBe('postgres')
    expect(config.connectionString).toContain('postgresql://')
  })

  it('persists projects and theme to a database file', async () => {
    const tempDir = mkdtempSync(path.join(tmpdir(), 'ai-interview-db-'))
    const dbPath = path.join(tempDir, 'state.db')

    try {
      await saveState({ projects: [{ id: 1, name: 'Demo project' }], theme: 'dark' }, dbPath)
      const state = await loadState(dbPath)

      expect(state.projects).toHaveLength(1)
      expect(state.projects[0].name).toBe('Demo project')
      expect(state.theme).toBe('dark')
    } finally {
      rmSync(tempDir, { recursive: true, force: true })
    }
  })
})
