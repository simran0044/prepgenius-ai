import { Link, useLocation } from 'react-router-dom'

function AppNav({ user, onLogout, compact = false, children }) {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <header className={`topbar ${compact ? 'compact' : ''}`}>
      <Link className="brand-block" to={user ? '/dashboard' : '/'}>
        <span className="brand-mark">AI</span>
        <div>
          <p className="eyebrow">Interview prep platform</p>
          <h1>PrepGenius AI</h1>
        </div>
      </Link>

      <nav className="nav-links">
        {user ? (
          <>
            <Link className={`nav-link ${isActive('/mock-interview') ? 'active' : ''}`} to="/mock-interview">
              Mock test
            </Link>
            <Link className={`nav-link ${isActive('/resume-analyzer') ? 'active' : ''}`} to="/resume-analyzer">
              Resume analyzer
            </Link>
            <Link className={`nav-link ${isActive('/code-interview') ? 'active' : ''}`} to="/code-interview">
              Code interview
            </Link>
            <Link className={`nav-link ${isActive('/live-interview') ? 'active' : ''}`} to="/live-interview">
              Live interview
            </Link>
            {children}
            <button className="button button-ghost" type="button" onClick={onLogout}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link className={`nav-link ${isActive('/') ? 'active' : ''}`} to="/">
              Home
            </Link>
            <Link className="button button-primary" to="/auth">
              Get started
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default AppNav
