import { useState } from 'react'
import AppNav from '../components/AppNav'

function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    onAuth({
      name: form.name || form.email.split('@')[0],
      email: form.email,
      createdAt: new Date().toISOString(),
    })
  }

  return (
    <div className="app-shell auth-page">
      <AppNav user={null} onLogout={() => undefined} compact />

      <main className="auth-card">
        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'tab active' : 'tab'}
            type="button"
            onClick={() => setMode('login')}
          >
            Sign in
          </button>
          <button
            className={mode === 'register' ? 'tab active' : 'tab'}
            type="button"
            onClick={() => setMode('register')}
          >
            Create account
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="field">
              <span>Full name</span>
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Alex Morgan"
                required
              />
            </label>
          )}

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="alex@example.com"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Create a secure password"
              required
            />
          </label>

          <button className="button button-primary full-width" type="submit">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>
      </main>
    </div>
  )
}

export default AuthPage
