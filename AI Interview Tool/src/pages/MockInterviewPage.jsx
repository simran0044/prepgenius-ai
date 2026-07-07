import { useMemo, useState } from 'react'
import AppNav from '../components/AppNav'
import { buildProjectProfile } from '../utils/profileSetup'
import { buildQuestionBank, getFeedbackForAnswer } from '../utils/questionGenerator'

const defaultProfile = {
  jobTitle: 'Software Engineer',
  description: 'Build polished product features and collaborate with a cross-functional team.',
  experienceLevel: 'Mid',
  techStack: 'React, Node.js',
  interviewType: 'Mixed',
}

function MockInterviewPage({ user }) {
  const [draft, setDraft] = useState(defaultProfile)
  const [questions, setQuestions] = useState(() => buildQuestionBank(buildProjectProfile(defaultProfile)))
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [responseDraft, setResponseDraft] = useState('')
  const [feedback, setFeedback] = useState('Create a profile and start a mock test to receive AI guidance.')
  const [status, setStatus] = useState('Ready to begin')
  const [practiceStarted, setPracticeStarted] = useState(false)

  const progressPercent = useMemo(() => {
    if (!questions.length) {
      return 0
    }

    return ((currentQuestionIndex + 1) / questions.length) * 100
  }, [currentQuestionIndex, questions.length])

  const handleStartPractice = (event) => {
    event.preventDefault()
    const profile = buildProjectProfile(draft)
    const nextQuestions = buildQuestionBank(profile)

    setQuestions(nextQuestions)
    setCurrentQuestionIndex(0)
    setAnswers([])
    setResponseDraft('')
    setFeedback('Answer each question as if you were in the real interview. Your feedback will appear here.')
    setStatus(`Practice started for ${profile.jobTitle}`)
    setPracticeStarted(true)
  }

  const handleSubmitAnswer = (event) => {
    event.preventDefault()

    if (!responseDraft.trim()) {
      setFeedback('Add a response before moving on.')
      return
    }

    const currentQuestion = questions[currentQuestionIndex]
    const nextAnswer = {
      question: currentQuestion.text,
      answer: responseDraft.trim(),
    }

    const nextAnswers = [...answers, nextAnswer]
    setAnswers(nextAnswers)
    setFeedback(getFeedbackForAnswer(currentQuestion, responseDraft.trim()))

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((current) => current + 1)
      setResponseDraft('')
      setStatus('Question saved. Move to the next prompt when you are ready.')
    } else {
      setPracticeStarted(false)
      setStatus('Practice complete. Review your answers and keep pushing forward.')
    }
  }

  const currentQuestion = questions[currentQuestionIndex]

  return (
    <div className="app-shell dashboard-page">
      <AppNav user={user} onLogout={() => undefined} compact />

      <main className="practice-shell">
        <section className="panel wide-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Separate mock test page</p>
              <h2>Practice your interview story in a focused workspace.</h2>
            </div>
            <span className="chip">{user?.name ? `Hi ${user.name}` : 'Guest mode'}</span>
          </div>
          <p className="lead">
            This page keeps the mock round separate from the dashboard so you can open it as its own experience and return whenever you are ready.
          </p>

          <form className="project-form practice-form" onSubmit={handleStartPractice}>
            <div className="practice-grid">
              <label className="field">
                <span>Target role</span>
                <input
                  value={draft.jobTitle}
                  onChange={(event) => setDraft({ ...draft, jobTitle: event.target.value })}
                  placeholder="Product Designer"
                  required
                />
              </label>
              <label className="field">
                <span>Experience level</span>
                <select value={draft.experienceLevel} onChange={(event) => setDraft({ ...draft, experienceLevel: event.target.value })}>
                  <option value="Entry">Entry</option>
                  <option value="Mid">Mid</option>
                  <option value="Senior">Senior</option>
                  <option value="Lead">Lead</option>
                </select>
              </label>
            </div>
            <label className="field">
              <span>Focus area</span>
              <input
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                placeholder="Describe the opportunity and context"
                required
              />
            </label>
            <label className="field">
              <span>Core stack</span>
              <input
                value={draft.techStack}
                onChange={(event) => setDraft({ ...draft, techStack: event.target.value })}
                placeholder="React, Node.js"
                required
              />
            </label>
            <button className="button button-primary" type="submit">
              Start mock test
            </button>
          </form>
        </section>

        {practiceStarted && currentQuestion && (
          <section className="panel wide-panel">
            <div className="panel-header">
              <h3>Question {currentQuestionIndex + 1} of {questions.length}</h3>
              <span className="chip">{status}</span>
            </div>
            <div className="progress-bar" aria-label="Mock test progress">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="practice-card">
              <p className="interview-question">{currentQuestion.text}</p>
              <form className="interview-form" onSubmit={handleSubmitAnswer}>
                <textarea
                  value={responseDraft}
                  onChange={(event) => setResponseDraft(event.target.value)}
                  rows="5"
                  placeholder="Share your answer here"
                  required
                />
                <button className="button button-primary" type="submit">
                  {currentQuestionIndex < questions.length - 1 ? 'Submit and continue' : 'Finish practice'}
                </button>
              </form>
              {feedback && <div className="feedback-card">{feedback}</div>}
            </div>
          </section>
        )}

        {answers.length > 0 && (
          <section className="panel wide-panel">
            <div className="panel-header">
              <h3>Practice summary</h3>
              <span className="chip">{answers.length} answers captured</span>
            </div>
            <div className="history-list">
              {answers.map((entry, index) => (
                <div key={`${entry.question}-${index}`} className="history-item">
                  <strong>{entry.question}</strong>
                  <p>{entry.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default MockInterviewPage
