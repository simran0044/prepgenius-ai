import { useState } from 'react'
import AppNav from '../components/AppNav'
import { analyzeResume } from '../utils/resumeAnalyzer'

function ResumeAnalyzerPage({ user }) {
  const [resumeText, setResumeText] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [profile, setProfile] = useState({
    jobTitle: 'Product Designer',
    techStack: ['React', 'Design Systems'],
  })

  const handleAnalyze = (event) => {
    event.preventDefault()
    setAnalysis(analyzeResume(resumeText, profile))
  }

  return (
    <div className="app-shell dashboard-page">
      <AppNav user={user} onLogout={() => undefined} compact />

      <main className="practice-shell">
        <section className="panel wide-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Dedicated resume analyzer</p>
              <h2>Match your resume to the role you want.</h2>
            </div>
            <span className="chip">{user?.name ? `Hi ${user.name}` : 'Guest mode'}</span>
          </div>
          <p className="lead">
            Review your resume in a focused space and get actionable suggestions that help you improve fit for your target role.
          </p>

          <form className="project-form practice-form" onSubmit={handleAnalyze}>
            <label className="field">
              <span>Target role</span>
              <input
                value={profile.jobTitle}
                onChange={(event) => setProfile({ ...profile, jobTitle: event.target.value })}
                placeholder="Product Designer"
              />
            </label>
            <label className="field">
              <span>Resume content</span>
              <textarea
                value={resumeText}
                onChange={(event) => setResumeText(event.target.value)}
                rows="8"
                placeholder="Paste your resume details here"
                required
              />
            </label>
            <button className="button button-primary" type="submit">
              Analyze resume
            </button>
          </form>
        </section>

        {analysis && (
          <section className="panel wide-panel">
            <div className="panel-header">
              <h3>Analysis summary</h3>
              <span className="chip">{analysis.matchScore}% match</span>
            </div>
            <div className="analytics-grid">
              <div className="analytics-card">
                <h4>Match score</h4>
                <p className="score-big">{analysis.matchScore}%</p>
                <p>{analysis.summary}</p>
              </div>
              <div className="analytics-card">
                <h4>Detected skills</h4>
                <div className="resource-list">
                  {analysis.detectedSkills.map((skill) => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="analytics-card wide-card">
                <h4>Suggested improvements</h4>
                <ul className="resume-suggestions">
                  {analysis.suggestions.map((suggestion) => (
                    <li key={suggestion}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default ResumeAnalyzerPage
