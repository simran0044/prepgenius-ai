import { useMemo, useState } from 'react'
import AppNav from '../components/AppNav'
import { buildCodingChallenge, evaluateCodingSubmission } from '../utils/codeInterview'

function CodeInterviewPage({ user }) {
  const [problemType, setProblemType] = useState('DSA')
  const [language, setLanguage] = useState('JavaScript')
  const [challenge, setChallenge] = useState(() => buildCodingChallenge('DSA', 'JavaScript'))
  const [code, setCode] = useState('')
  const [result, setResult] = useState(null)

  const summary = useMemo(() => {
    if (!result) {
      return 'Start a coding round to see your feedback and scoring.'
    }

    return `${result.feedback}`
  }, [result])

  const handleGenerate = () => {
    const nextChallenge = buildCodingChallenge(problemType, language)
    setChallenge(nextChallenge)
    setCode(nextChallenge.starterCode)
    setResult(null)
  }

  const handleSubmit = () => {
    setResult(evaluateCodingSubmission(code, challenge))
  }

  return (
    <div className="app-shell dashboard-page">
      <AppNav user={user} onLogout={() => undefined} compact />

      <main className="practice-shell">
        <section className="panel wide-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Dedicated code interview</p>
              <h2>Practice technical rounds in a separate workspace.</h2>
            </div>
            <span className="chip">{user?.name ? `Hi ${user.name}` : 'Guest mode'}</span>
          </div>
          <p className="lead">
            Choose a problem type and language, then use the Next question button to move through fresh coding challenges with instant feedback.
          </p>

          <div className="peer-room-grid">
            <label className="field">
              <span>Problem type</span>
              <select value={problemType} onChange={(event) => setProblemType(event.target.value)}>
                <option value="DSA">DSA</option>
                <option value="System">System Design</option>
                <option value="Debugging">Debugging</option>
              </select>
            </label>
            <label className="field">
              <span>Language</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="C++">C++</option>
              </select>
            </label>
          </div>
          <div className="button-row">
            <button className="button button-primary" type="button" onClick={handleGenerate}>
              Next question
            </button>
            <button className="button button-ghost" type="button" onClick={handleSubmit}>
              Submit solution
            </button>
          </div>
        </section>

        <section className="panel wide-panel">
          <div className="panel-header">
            <h3>{challenge.title}</h3>
            <span className="chip">{challenge.problemType} • {challenge.language}</span>
          </div>
          <div className="company-plan-card">
            <p>{challenge.prompt}</p>
          </div>
          <textarea
            className="code-editor"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows="12"
          />
          <div className="company-plan-card">
            <h4>Feedback</h4>
            <p>{summary}</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default CodeInterviewPage
