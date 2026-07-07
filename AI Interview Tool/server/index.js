import express from 'express'
import cors from 'cors'
import { addProject, getProjects, loadState, saveState } from './db.js'

const app = express()
const port = process.env.PORT || 3001
const expectedApiKey = process.env.API_KEY

app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  if (!expectedApiKey) {
    return next()
  }

  if (req.method === 'OPTIONS') {
    return next()
  }

  const providedKey = req.get('x-api-key')
  if (providedKey === expectedApiKey) {
    return next()
  }

  return res.status(401).json({ error: 'Unauthorized' })
})

app.get('/api/state', async (_req, res) => {
  try {
    const state = await loadState()
    res.json(state)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to load state' })
  }
})

app.put('/api/state', async (req, res) => {
  try {
    await saveState(req.body)
    res.json({ ok: true })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to save state' })
  }
})

app.get('/api/projects', async (_req, res) => {
  try {
    const projects = await getProjects()
    res.json(projects)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to load projects' })
  }
})

app.post('/api/projects', async (req, res) => {
  try {
    const project = await addProject(req.body)
    res.status(201).json(project)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to create project' })
  }
})

app.listen(port, () => {
  console.log(`AI Interview API listening on port ${port}`)
})
