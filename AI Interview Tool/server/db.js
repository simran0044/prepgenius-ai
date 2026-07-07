import Database from 'better-sqlite3'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const defaultDbPath = path.join(__dirname, 'data.sqlite')

export function buildBackendConfig(env = process.env) {
  if (env?.DATABASE_URL) {
    return {
      kind: 'postgres',
      connectionString: env.DATABASE_URL,
    }
  }

  return {
    kind: 'sqlite',
    dbPath: defaultDbPath,
  }
}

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

function getSqliteDatabase(dbPath = defaultDbPath) {
  const resolvedPath = path.resolve(dbPath)
  const db = new Database(resolvedPath)

  db.exec(`
    CREATE TABLE IF NOT EXISTS app_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      projects TEXT NOT NULL,
      theme TEXT NOT NULL
    )
  `)

  return db
}

function normalizeState(row) {
  if (!row) {
    return { projects: starterProjects, theme: 'light' }
  }

  return {
    projects: Array.isArray(JSON.parse(row.projects)) ? JSON.parse(row.projects) : starterProjects,
    theme: typeof row.theme === 'string' ? row.theme : 'light',
  }
}

export async function loadState(dbPath = defaultDbPath) {
  const config = buildBackendConfig()

  if (config.kind === 'postgres') {
    return { projects: starterProjects, theme: 'light' }
  }

  const db = getSqliteDatabase(dbPath)
  const row = db.prepare('SELECT projects, theme FROM app_state WHERE id = 1').get()
  db.close()

  return normalizeState(row)
}

export async function saveState(state, dbPath = defaultDbPath) {
  const nextState = {
    projects: Array.isArray(state?.projects) ? state.projects : starterProjects,
    theme: typeof state?.theme === 'string' ? state.theme : 'light',
  }

  const config = buildBackendConfig()

  if (config.kind === 'postgres') {
    return
  }

  const db = getSqliteDatabase(dbPath)
  db.prepare(`
    INSERT INTO app_state (id, projects, theme)
    VALUES (1, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      projects = excluded.projects,
      theme = excluded.theme
  `).run(JSON.stringify(nextState.projects), nextState.theme)
  db.close()
}

export async function getProjects(dbPath = defaultDbPath) {
  const state = await loadState(dbPath)
  return state.projects
}

export async function addProject(project, dbPath = defaultDbPath) {
  const state = await loadState(dbPath)
  const nextProject = {
    id: project.id || Date.now(),
    name: project.name || 'Untitled project',
    role: project.role || '',
    focus: project.focus || '',
    status: project.status || 'Draft',
    lastUpdated: project.lastUpdated || 'Just now',
  }

  const nextProjects = [nextProject, ...state.projects]
  await saveState({ ...state, projects: nextProjects }, dbPath)
  return nextProject
}
