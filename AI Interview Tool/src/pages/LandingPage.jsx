import { Link } from 'react-router-dom'
import AppNav from '../components/AppNav'

const features = [
  'Tailored mock interviews for your target role',
  'Instant AI feedback with practical improvement tips',
  'Performance snapshots you can export and review later',
]

const highlights = [
  {
    title: 'Mock interviews',
    description: 'Practice with adaptive questions, voice mode, and role-specific coaching.',
    href: '/mock-interview',
  },
  {
    title: 'Resume analyzer',
    description: 'Review fit against the target role and sharpen your story with tailored feedback.',
    href: '/resume-analyzer',
  },
  {
    title: 'Live interviews',
    description: 'Run a camera-based practice session on its own page with dedicated controls.',
    href: '/live-interview',
  },
]

function LandingPage({ user }) {
  return (
    <div className="app-shell">
      <AppNav user={user} onLogout={() => undefined} />

      <main className="hero-panel">
        <section className="hero-copy">
          <p className="eyebrow">AI interview platform</p>
          <h2>Prepare for the role you want with a calm, intelligent interview workspace.</h2>
          <p className="lead">
            From company-specific practice to voice interviews, coding rounds, and live coaching,
            PrepGenius gives you a premium edge before every big conversation.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to={user ? '/dashboard' : '/auth'}>
              {user ? 'Go to dashboard' : 'Create account'}
            </Link>
            <a className="button button-ghost" href="#features">
              Explore features
            </a>
          </div>
        </section>

        <aside className="hero-card">
          <div className="chip">Live demo ready</div>
          <ul>
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </aside>
      </main>

      <section id="features" className="feature-grid">
        {highlights.map((item) => (
          <article key={item.title} className="feature-card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <Link className="button button-ghost small" to={item.href}>
              Open page
            </Link>
          </article>
        ))}
      </section>
    </div>
  )
}

export default LandingPage
