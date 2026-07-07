import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import AuthPage from './pages/AuthPage'
import CodeInterviewPage from './pages/CodeInterviewPage'
import DashboardPage from './pages/DashboardPage'
import LandingPage from './pages/LandingPage'
import LiveInterviewPage from './pages/LiveInterviewPage'
import MockInterviewPage from './pages/MockInterviewPage'
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage'
import { clearStoredUser, getStoredUser, saveUser } from './utils/auth'

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/state`
const API_HEADERS = {
  'Content-Type': 'application/json',
  ...(import.meta.env.VITE_API_KEY ? { 'x-api-key': import.meta.env.VITE_API_KEY } : {}),
}

function App() {
  const [user, setUser] = useState(() => getStoredUser())
  const [projects, setProjects] = useState([])
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    if (user) {
      saveUser(user)
    } else {
      clearStoredUser()
    }
  }, [user])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const loadState = async () => {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          return
        }

        const state = await response.json()
        setProjects(state.projects || [])
        setTheme(state.theme || 'light')
      } catch {
        // Fallback to the browser storage if the server is unavailable.
      }
    }

    loadState()
  }, [])

  useEffect(() => {
    const saveState = async () => {
      try {
        await fetch(API_URL, {
          method: 'PUT',
          headers: API_HEADERS,
          body: JSON.stringify({ projects, theme }),
        })
      } catch {
        // Ignore save failures until the API is running.
      }
    }

    saveState()
  }, [projects, theme])

  const handleAuth = (nextUser) => {
    setUser(nextUser)
  }

  const handleLogout = () => {
    setUser(null)
  }

  const handleCreateProject = (project) => {
    setProjects((current) => [
      {
        id: Date.now(),
        name: project.name,
        role: project.role,
        focus: project.focus,
        status: project.status,
        lastUpdated: 'Just now',
      },
      ...current,
    ])
  }

  const authenticated = useMemo(() => Boolean(user), [user])

  return (
    <BrowserRouter>
      <div className="theme-switcher">
        <button className="button button-ghost small" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          {theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}
        </button>
      </div>
      <Routes>
        <Route path="/" element={<LandingPage user={user} />} />
        <Route
          path="/auth"
          element={authenticated ? <Navigate to="/dashboard" replace /> : <AuthPage onAuth={handleAuth} />}
        />
        <Route
          path="/dashboard"
          element={
            authenticated ? (
              <DashboardPage user={user} projects={projects} onCreateProject={handleCreateProject} onLogout={handleLogout} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/mock-interview"
          element={
            authenticated ? (
              <MockInterviewPage user={user} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/resume-analyzer"
          element={
            authenticated ? (
              <ResumeAnalyzerPage user={user} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/code-interview"
          element={
            authenticated ? (
              <CodeInterviewPage user={user} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/live-interview"
          element={
            authenticated ? (
              <LiveInterviewPage />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
