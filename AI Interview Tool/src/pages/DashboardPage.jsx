import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AppNav from '../components/AppNav'
import { buildProjectProfile } from '../utils/profileSetup'
import { buildQuestionBank, getFeedbackForAnswer } from '../utils/questionGenerator'
import { buildAnalytics, evaluateAnswer } from '../utils/evaluationEngine'
import { buildImprovementPlan } from '../utils/improvementPlanner'
import { analyzeResume } from '../utils/resumeAnalyzer'
import { buildCompanyInterviewPlan, evaluateCompanyInterview } from '../utils/companyInterview'
import { buildCodingChallenge, evaluateCodingSubmission } from '../utils/codeInterview'
import { buildLiveBehaviorMetrics, formatLiveClock } from '../utils/liveInterview'
import { speakText, startVoiceCapture } from '../utils/voiceInterview'
import { getStoredInterviewCount, incrementCompletedInterviews } from '../utils/database'

function Counter({ value, label }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    let frameId = 0
    const duration = 700
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(value * eased))

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        setDisplayValue(value)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [value])

  return (
    <div className="stat-card">
      <span className="stat-number">{displayValue}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

function DashboardPage({ user, projects, onCreateProject, onLogout }) {
  const [step, setStep] = useState(1)
  const [isCreatingProject, setIsCreatingProject] = useState(false)
  const [draft, setDraft] = useState({
    name: '',
    role: '',
    focus: '',
    description: '',
    experienceLevel: 'Mid',
    techStack: '',
    interviewType: 'Mixed',
  })
  const [savedMessage, setSavedMessage] = useState('')
  const [activeProject, setActiveProject] = useState(null)
  const [questions, setQuestions] = useState([])
  const [questionDraft, setQuestionDraft] = useState('')
  const [interviewMode, setInterviewMode] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [responseDraft, setResponseDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const [timer, setTimer] = useState(60)
  const [evaluations, setEvaluations] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [improvementPlan, setImprovementPlan] = useState(null)
  const [resumeText, setResumeText] = useState('')
  const [resumeAnalysis, setResumeAnalysis] = useState(null)
  const [taskState, setTaskState] = useState({})
  const [voiceMode, setVoiceMode] = useState(false)
  const [voiceTranscript, setVoiceTranscript] = useState('')
  const [voiceStatus, setVoiceStatus] = useState('Ready to speak')
  const [voiceRecognition, setVoiceRecognition] = useState(null)
  const [selectedCompany, setSelectedCompany] = useState('Google')
  const [companyPlan, setCompanyPlan] = useState(null)
  const [companyOutcome, setCompanyOutcome] = useState(null)
  const [codingProblemType, setCodingProblemType] = useState('DSA')
  const [codingLanguage, setCodingLanguage] = useState('JavaScript')
  const [codingChallenge, setCodingChallenge] = useState(null)
  const [codingCode, setCodingCode] = useState('')
  const [codingEvaluation, setCodingEvaluation] = useState(null)
  const [liveMode, setLiveMode] = useState(false)
  const [liveStatus, setLiveStatus] = useState('Ready to begin')
  const [liveTimer, setLiveTimer] = useState(0)
  const [liveStreamReady, setLiveStreamReady] = useState(false)
  const [liveTranscript, setLiveTranscript] = useState('')
  const [liveAnswer, setLiveAnswer] = useState('')
  const [liveRecordingUrl, setLiveRecordingUrl] = useState('')
  const [liveBehaviorMetrics, setLiveBehaviorMetrics] = useState(null)
  const [isRecording, setIsRecording] = useState(false)
  const [recordedSegments, setRecordedSegments] = useState([])
  const [completedInterviewCount, setCompletedInterviewCount] = useState(() => getStoredInterviewCount())
  const navigate = useNavigate()
  const liveStreamRef = useRef(null)
  const liveVideoRef = useRef(null)
  const liveMediaRecorderRef = useRef(null)
  const liveStreamTracksRef = useRef([])
  const liveQuestionStartedRef = useRef(false)

  const stats = useMemo(
    () => [
      { label: 'Projects created', value: projects.length },
      { label: 'Interviews conducted', value: completedInterviewCount },
      { label: 'Reports exported', value: 12 },
    ],
    [completedInterviewCount, projects.length],
  )

  const createFallbackCameraStream = () => {
    if (typeof window === 'undefined') {
      return null
    }

    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 480
    const context = canvas.getContext('2d')
    if (!context) {
      return null
    }

    const drawFrame = () => {
      const time = Date.now() / 1000
      context.clearRect(0, 0, canvas.width, canvas.height)
      const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#7c3aed')
      gradient.addColorStop(0.5, '#14b8a6')
      gradient.addColorStop(1, '#0f172a')
      context.fillStyle = gradient
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = 'rgba(255,255,255,0.92)'
      context.font = 'bold 36px sans-serif'
      context.fillText('Live Interview Preview', 70, 140)
      context.font = '24px sans-serif'
      context.fillText('Camera access unavailable', 70, 200)
      context.fillText('Demo preview enabled', 70, 240)
      context.fillText(`Session ${Math.floor(time % 1000)}`, 70, 280)
      context.beginPath()
      context.arc(520, 140, 60, 0, Math.PI * 2)
      context.fillStyle = 'rgba(255,255,255,0.85)'
      context.fill()
      context.beginPath()
      context.arc(520, 140, 34, 0, Math.PI * 2)
      context.fillStyle = '#14b8a6'
      context.fill()
    }

    const stream = canvas.captureStream(15)
    const animationFrame = window.setInterval(drawFrame, 1000 / 15)
    const stop = () => window.clearInterval(animationFrame)

    return { stream, stop }
  }

  const handleNext = () => {
    setStep((current) => Math.min(current + 1, 3))
  }

  const handleBack = () => {
    setStep((current) => Math.max(current - 1, 1))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsCreatingProject(true)

    const profile = buildProjectProfile({
      jobTitle: draft.role,
      description: draft.description,
      experienceLevel: draft.experienceLevel,
      techStack: draft.techStack,
      interviewType: draft.interviewType,
    })

    const createdProject = {
      id: Date.now(),
      name: draft.name,
      role: draft.role,
      focus: draft.focus,
      status: 'Draft',
      profile,
      lastUpdated: 'Just now',
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/projects`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(import.meta.env.VITE_API_KEY ? { 'x-api-key': import.meta.env.VITE_API_KEY } : {}),
        },
        body: JSON.stringify({
          id: createdProject.id,
          name: createdProject.name,
          role: createdProject.role,
          focus: createdProject.focus,
          status: createdProject.status,
          lastUpdated: createdProject.lastUpdated,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to save project')
      }

      onCreateProject(createdProject)
      setActiveProject(createdProject)
      setQuestions(buildQuestionBank(profile))
      setSavedMessage(`Interview profile created for ${draft.role}.`)
      setDraft({
        name: '',
        role: '',
        focus: '',
        description: '',
        experienceLevel: 'Mid',
        techStack: '',
        interviewType: 'Mixed',
      })
      setStep(1)
    } catch (error) {
      console.error(error)
      setSavedMessage('Unable to save the project right now. Please try again.')
    } finally {
      setIsCreatingProject(false)
    }
  }

  useEffect(() => {
    if (!interviewMode) {
      return undefined
    }

    if (timer <= 0) {
      const timeoutId = window.setTimeout(() => {
        setFeedback('Time is up. Share your strongest point and keep it concise.')
      }, 0)
      return () => window.clearTimeout(timeoutId)
    }

    const countdown = window.setTimeout(() => setTimer((current) => current - 1), 1000)
    return () => window.clearTimeout(countdown)
  }, [interviewMode, timer])

  useEffect(() => {
    if (!liveMode) {
      return undefined
    }

    const countdown = window.setInterval(() => setLiveTimer((current) => current + 1), 1000)
    return () => window.clearInterval(countdown)
  }, [liveMode])

  useEffect(() => {
    if (!liveMode || !liveStreamReady) {
      return undefined
    }

    const metrics = buildLiveBehaviorMetrics({
      videoReady: liveStreamReady,
      isSpeaking: Boolean(liveAnswer.trim()),
      answerLength: liveAnswer.length,
      speechDuration: liveTimer,
      transcriptLength: liveTranscript.length,
    })

    const timeoutId = window.setTimeout(() => setLiveBehaviorMetrics(metrics), 0)
    return () => window.clearTimeout(timeoutId)
  }, [liveAnswer, liveMode, liveStreamReady, liveTimer, liveTranscript])

  useEffect(() => {
    if (!liveMode || !liveStreamRef.current || !liveVideoRef.current) {
      return undefined
    }

    const video = liveVideoRef.current
    video.srcObject = liveStreamRef.current
    video.muted = true
    video.playsInline = true

    video.play().catch(() => undefined)
  }, [liveMode, liveStreamReady])

  const handleGenerateQuestions = () => {
    if (!activeProject?.profile) {
      setSavedMessage('Create a profile first so questions can be generated for it.')
      return
    }

    const baseQuestions = buildQuestionBank(activeProject.profile)
    const next = selectedCompany ? baseQuestions.map((question, index) => ({
      ...question,
      text: index === 0
        ? `${question.text} For ${selectedCompany} interviews, emphasize evidence of impact and structured thinking.`
        : question.text,
    })) : baseQuestions

    setQuestions(next)
    const nextPlan = buildCompanyInterviewPlan(activeProject.profile, selectedCompany)
    setCompanyPlan(nextPlan)
    setSavedMessage(`Question bank generated successfully for ${selectedCompany}.`)
  }

  const handleAddQuestion = () => {
    if (!questionDraft.trim()) {
      return
    }

    setQuestions((current) => [
      ...current,
      { id: crypto.randomUUID(), category: 'Custom', priority: 'Medium', text: questionDraft.trim() },
    ])
    setQuestionDraft('')
  }

  const handleEditQuestion = (id, value) => {
    setQuestions((current) => current.map((question) => (question.id === id ? { ...question, text: value } : question)))
  }

  const handleDeleteQuestion = (id) => {
    setQuestions((current) => current.filter((question) => question.id !== id))
  }

  const startInterview = () => {
    if (!questions.length) {
      setSavedMessage('Generate or add questions before starting the mock interview.')
      return
    }

    setInterviewMode(true)
    setCurrentQuestionIndex(0)
    setAnswers([])
    setResponseDraft('')
    setFeedback('')
    setTimer(60)
  }

  const startLiveInterview = async () => {
    if (!questions.length) {
      const fallbackQuestions = [
        {
          id: 'live-fallback-1',
          category: 'Live',
          priority: 'High',
          text: 'Tell me about yourself and your biggest strength.',
        },
        {
          id: 'live-fallback-2',
          category: 'Live',
          priority: 'Medium',
          text: 'Describe a challenge you solved and how you approached it.',
        },
      ]
      setQuestions(fallbackQuestions)
      setSavedMessage('No questions were available, so a default live interview flow was prepared.')
    }

    try {
      setLiveMode(true)
      setLiveStreamReady(false)
      setLiveStatus('Preparing camera and microphone...')
      setLiveTimer(0)
      setLiveTranscript('')
      setLiveAnswer('')
      setLiveBehaviorMetrics(null)
      setLiveRecordingUrl('')
      setRecordedSegments([])
      setCurrentQuestionIndex(0)
      liveQuestionStartedRef.current = false

      if (navigator.mediaDevices?.getUserMedia) {
        let stream = null
        let fallbackCleanup = null

        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true })
          setLiveStatus('Camera ready. AI interviewer will start in a moment.')
        } catch {
          const fallback = createFallbackCameraStream()
          if (fallback) {
            stream = fallback.stream
            fallbackCleanup = fallback.stop
            setLiveStatus('Camera preview running in demo mode.')
          } else {
            setLiveMode(false)
            setLiveStatus('Camera access is unavailable in this browser.')
            return
          }
        }

        liveStreamRef.current = stream
        liveStreamTracksRef.current = stream.getTracks()
        setLiveStreamReady(true)

        if (typeof MediaRecorder !== 'undefined') {
          const mediaRecorder = new MediaRecorder(stream)
          liveMediaRecorderRef.current = mediaRecorder
          const nextChunks = []
          mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
              nextChunks.push(event.data)
            }
          }
          mediaRecorder.onstop = () => {
            const blob = new Blob(nextChunks, { type: 'video/webm' })
            const url = URL.createObjectURL(blob)
            setLiveRecordingUrl(url)
            setRecordedSegments((current) => [...current, { url, question: questions[currentQuestionIndex]?.text || 'Live interview' }])
            setIsRecording(false)
          }

          mediaRecorder.start()
          setIsRecording(true)
        } else {
          setLiveStatus('Recording is not supported in this browser, but preview is available.')
        }

        if (fallbackCleanup) {
          setLiveStatus('Demo camera preview is live. You can continue the interview flow.')
        }
      } else {
        setLiveMode(false)
        setLiveStatus('Browser camera access is unavailable.')
      }
    } catch (error) {
      console.error(error)
      setLiveMode(false)
      setLiveStatus('Camera access was blocked. Please allow access and try again.')
    }
  }

  const stopLiveInterview = () => {
    if (liveMediaRecorderRef.current && liveMediaRecorderRef.current.state !== 'inactive') {
      liveMediaRecorderRef.current.stop()
    }
    liveStreamTracksRef.current.forEach((track) => track.stop())
    liveStreamRef.current = null
    liveStreamTracksRef.current = []
    setLiveStreamReady(false)
    setLiveMode(false)
    setIsRecording(false)
    if (liveBehaviorMetrics) {
      setAnalytics((current) => ({
        averageScore: current?.averageScore ?? liveBehaviorMetrics.confidenceScore,
        percentile: current?.percentile ?? 88,
        radar: current?.radar ?? [
          { label: 'Confidence', value: liveBehaviorMetrics.confidenceScore },
          { label: 'Eye contact', value: liveBehaviorMetrics.eyeContactScore },
          { label: 'Posture', value: liveBehaviorMetrics.postureScore },
        ],
        questionScores: current?.questionScores ?? [],
        heatmap: current?.heatmap ?? [{ topic: 'Behavioral signals', strength: 'strong' }],
        trend: current?.trend ?? [liveBehaviorMetrics.confidenceScore],
        behavioralMetrics: liveBehaviorMetrics,
      }))
    }
    setLiveStatus('Session complete. Review your final recording and confidence score.')
  }

  const askLiveQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex]?.text || 'Please tell me about your experience.'
    setLiveStatus(`Question ${currentQuestionIndex + 1}: ${currentQuestion}`)
    setLiveTranscript('')
    setLiveAnswer('')
    speakText(currentQuestion)
    liveQuestionStartedRef.current = true
  }

  const handleLiveSpeechCapture = () => {
    if (!liveQuestionStartedRef.current) {
      setLiveStatus('Start the live question first so transcription can begin.')
      return
    }

    const recognition = startVoiceCapture(
      (transcript) => {
        setLiveTranscript(transcript)
        setLiveAnswer(transcript)
        setLiveStatus('Answer captured live')
      },
      (error) => {
        setLiveStatus(error)
      },
    )

    if (recognition) {
      setLiveStatus('Listening for your answer...')
    }
  }

  const advanceLiveQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((current) => current + 1)
      setLiveTranscript('')
      setLiveAnswer('')
      setLiveStatus('Next question ready')
    } else {
      stopLiveInterview()
    }
  }

  const handleCompanySelection = (event) => {
    const nextCompany = event.target.value
    setSelectedCompany(nextCompany)
    if (activeProject?.profile) {
      setCompanyPlan(buildCompanyInterviewPlan(activeProject.profile, nextCompany))
    }
  }

  const evaluateInterviewAgainstCompany = () => {
    if (!analytics) {
      return
    }

    const outcome = evaluateCompanyInterview(analytics, selectedCompany)
    setCompanyOutcome(outcome)
    setSavedMessage(`${selectedCompany} evaluation complete: ${outcome.status}.`)
  }

  const startCodingInterview = () => {
    const challenge = buildCodingChallenge(codingProblemType, codingLanguage)
    setCodingChallenge(challenge)
    setCodingCode(challenge.starterCode)
    setCodingEvaluation(null)
    setSavedMessage(`Coding challenge ready: ${challenge.title}`)
  }

  const submitCodingSolution = () => {
    if (!codingChallenge) {
      return
    }

    const evaluation = evaluateCodingSubmission(codingCode, codingChallenge)
    setCodingEvaluation(evaluation)
    setSavedMessage('Coding submission evaluated.')
  }

  const requestCodingHint = () => {
    if (!codingChallenge) {
      return
    }

    setSavedMessage(`Hint: Start by identifying the edge cases for ${codingChallenge.title}.`)
  }

  const submitAnswer = (event) => {
    event.preventDefault()
    if (!responseDraft.trim()) {
      return
    }

    const currentQuestion = questions[currentQuestionIndex]
    const nextAnswer = {
      question: currentQuestion.text,
      answer: responseDraft.trim(),
    }

    const evaluation = evaluateAnswer(currentQuestion, responseDraft.trim())
    const nextEvaluations = [...evaluations, evaluation]

    setAnswers((current) => [...current, nextAnswer])
    setEvaluations(nextEvaluations)
    setFeedback(getFeedbackForAnswer(currentQuestion, responseDraft.trim()))
    setResponseDraft('')

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((current) => current + 1)
      setTimer(60)
    } else {
      setInterviewMode(false)
      const nextAnalytics = buildAnalytics(nextEvaluations)
      setAnalytics(nextAnalytics)
      setImprovementPlan(buildImprovementPlan(nextAnalytics, activeProject?.profile))
      const nextCount = incrementCompletedInterviews()
      setCompletedInterviewCount(nextCount)
      setSavedMessage('Mock interview completed. Review your responses and feedback.')
    }
  }

  const handleAnalyzeResume = (event) => {
    event.preventDefault()
    if (!resumeText.trim()) {
      return
    }

    setResumeAnalysis(analyzeResume(resumeText, activeProject?.profile))
    setSavedMessage('Resume analysis generated successfully.')
  }

  const toggleTask = (week, task) => {
    setTaskState((current) => ({
      ...current,
      [`${week}-${task}`]: !current[`${week}-${task}`],
    }))
  }

  const handleVoiceStart = () => {
    setVoiceStatus('Listening...')
    const recognition = startVoiceCapture(
      (transcript) => {
        setVoiceTranscript(transcript)
        setResponseDraft(transcript)
        setVoiceStatus('Captured your answer')
      },
      (error) => {
        setVoiceStatus(error)
      },
    )
    setVoiceRecognition(recognition)
  }

  const handleVoiceQuestion = () => {
    const nextQuestion = questions[currentQuestionIndex]?.text || 'Please answer the current question.'
    speakText(nextQuestion)
    setVoiceStatus('Question spoken aloud')
  }

  const handleStopVoice = () => {
    if (voiceRecognition) {
      voiceRecognition.stop()
    }
    setVoiceStatus('Voice mode paused')
  }

  const exportReport = () => {
    const reportContent = [
      `Candidate: ${user?.name || 'Candidate'}`,
      `Role: ${activeProject?.role || 'Interview role'}`,
      `Profile: ${activeProject?.profile?.jobTitle || 'N/A'}`,
      `Company mode: ${selectedCompany}`,
      `Company evaluation: ${companyOutcome?.status || 'Pending'}`,
      'Questions and Answers:',
      ...answers.map((entry) => `- ${entry.question}\n  ${entry.answer}`),
      `Overall Score: ${analytics?.averageScore || 'N/A'}`,
      `Improvement Plan: ${improvementPlan?.summary || 'N/A'}`,
    ].join('\n\n')

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'interview-report.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="app-shell dashboard-page">
      <AppNav user={user} onLogout={onLogout} compact>
        <span className="welcome-text">Welcome, {user.name}</span>
      </AppNav>

      <main className="dashboard-grid">
        <section className="panel hero-panel welcome-hero">
          <div className="welcome-hero-main">
            <div className="welcome-avatar">{(user?.name || 'S').charAt(0).toUpperCase()}</div>
            <div>
              <p className="eyebrow">Welcome back</p>
              <h2>Hi {user?.name || 'Simran'}, your next interview prep sprint is ready.</h2>
              <p className="lead">
                Build polished profiles, run mock sessions, review your resume fit, and jump into
                live practice from one calm workspace.
              </p>
              <div className="button-row">
                <a className="button button-primary" href="/mock-interview">
                  Start mock test
                </a>
                <a className="button button-ghost" href="/resume-analyzer">
                  Review resume
                </a>
                <a className="button button-ghost" href="/code-interview">
                  Practice coding
                </a>
              </div>
            </div>
          </div>
          <div className="welcome-side-card">
            <div className="panel-header">
              <h3>Today’s focus</h3>
              <span className="chip">On track</span>
            </div>
            <div className="stats-grid compact-stats">
              {stats.map((stat) => (
                <Counter key={stat.label} value={stat.value} label={stat.label} />
              ))}
            </div>
            <div className="summary-card welcome-summary">
              <h4>Next best move</h4>
              <p>Complete one mock round and one resume review to sharpen your confidence before the next interview.</p>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h3>Interview job profile setup</h3>
            <span className="chip">Step {step} / 3</span>
          </div>
          <div className="progress-bar" aria-label="Profile setup progress">
            <div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
          <form className="project-form" onSubmit={handleSubmit}>
            {step === 1 && (
              <>
                <label className="field">
                  <span>Project name</span>
                  <input
                    value={draft.name}
                    onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                    placeholder="Senior Product Designer"
                    required
                  />
                </label>
                <label className="field">
                  <span>Job title</span>
                  <input
                    value={draft.role}
                    onChange={(event) => setDraft({ ...draft, role: event.target.value })}
                    placeholder="Product Designer"
                    required
                  />
                </label>
                <label className="field">
                  <span>Job description</span>
                  <textarea
                    value={draft.description}
                    onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                    placeholder="Describe the opportunity and context."
                    rows="4"
                    required
                  />
                </label>
              </>
            )}

            {step === 2 && (
              <>
                <label className="field">
                  <span>Experience level</span>
                  <select
                    value={draft.experienceLevel}
                    onChange={(event) => setDraft({ ...draft, experienceLevel: event.target.value })}
                  >
                    <option value="Entry">Entry</option>
                    <option value="Mid">Mid</option>
                    <option value="Senior">Senior</option>
                    <option value="Lead">Lead</option>
                  </select>
                </label>
                <label className="field">
                  <span>Tech stack</span>
                  <input
                    value={draft.techStack}
                    onChange={(event) => setDraft({ ...draft, techStack: event.target.value })}
                    placeholder="React, Node.js, Tailwind"
                    required
                  />
                </label>
                <label className="field">
                  <span>Focus area</span>
                  <input
                    value={draft.focus}
                    onChange={(event) => setDraft({ ...draft, focus: event.target.value })}
                    placeholder="Leadership signals"
                    required
                  />
                </label>
              </>
            )}

            {step === 3 && (
              <>
                <label className="field">
                  <span>Interview type</span>
                  <select
                    value={draft.interviewType}
                    onChange={(event) => setDraft({ ...draft, interviewType: event.target.value })}
                  >
                    <option value="Technical">Technical</option>
                    <option value="HR">HR</option>
                    <option value="Mixed">Mixed</option>
                  </select>
                </label>
                <div className="summary-card">
                  <h4>Profile summary</h4>
                  <p>
                    <strong>{draft.name || 'Untitled project'}</strong> targets <strong>{draft.role}</strong> at the{' '}
                    <strong>{draft.experienceLevel}</strong> level with a <strong>{draft.interviewType}</strong> interview.
                  </p>
                  <p>{draft.description}</p>
                </div>
              </>
            )}

            {savedMessage && <div className="success-message">{savedMessage}</div>}

            <div className="wizard-actions">
              {step > 1 && (
                <button className="button button-ghost" type="button" onClick={handleBack}>
                  Back
                </button>
              )}
              {step < 3 ? (
                <button className="button button-primary" type="button" onClick={handleNext}>
                  Continue
                </button>
              ) : (
                <button className="button button-primary" type="submit" disabled={isCreatingProject}>
                  {isCreatingProject ? 'Saving...' : 'Save profile'}
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="panel wide-panel">
          <div className="panel-header">
            <h3>Recent projects</h3>
            <span className="chip">{projects.length} active</span>
          </div>
          {projects.length === 0 ? (
            <div className="empty-state">No projects yet. Create one to begin.</div>
          ) : (
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div>
                    <h4>{project.name}</h4>
                    <p>
                      {project.role} • {project.focus}
                    </p>
                    {project.profile && (
                      <p className="project-profile">
                        {project.profile.experienceLevel} • {project.profile.interviewType} • {project.profile.techStack.join(', ')}
                      </p>
                    )}
                  </div>
                  <div className="project-meta">
                    <span className="chip">{project.status}</span>
                    <span>{project.lastUpdated}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="panel wide-panel">
          <div className="panel-header">
            <h3>AI question generator</h3>
            <button className="button button-primary" type="button" onClick={handleGenerateQuestions}>
              Generate questions
            </button>
          </div>
          <div className="question-toolbar">
            <input
              value={questionDraft}
              onChange={(event) => setQuestionDraft(event.target.value)}
              placeholder="Add a custom question"
            />
            <button className="button button-ghost" type="button" onClick={handleAddQuestion}>
              Add question
            </button>
            <button className="button button-primary" type="button" onClick={startInterview}>
              Start mock interview
            </button>
            <button className="button button-primary" type="button" onClick={startLiveInterview}>
              Start live camera interview
            </button>
            <button className="button button-ghost" type="button" onClick={() => navigate('/live-interview')}>
              Open in new page
            </button>
            <button className="button button-ghost" type="button" onClick={() => setVoiceMode((current) => !current)}>
              {voiceMode ? 'Disable voice' : 'Voice mode'}
            </button>
          </div>

          <div className="company-panel">
            <label className="field compact-field">
              <span>Target company</span>
              <select value={selectedCompany} onChange={handleCompanySelection}>
                <option value="Google">Google</option>
                <option value="Amazon">Amazon</option>
                <option value="Microsoft">Microsoft</option>
                <option value="Meta">Meta</option>
                <option value="Startup">Startup</option>
              </select>
            </label>
            <button className="button button-primary" type="button" onClick={handleGenerateQuestions}>
              Tailor questions
            </button>
            {companyPlan && (
              <div className="company-plan-card">
                <h4>{companyPlan.company} mode</h4>
                <p><strong>Focus:</strong> {companyPlan.focus}</p>
                <p><strong>Difficulty:</strong> {companyPlan.difficulty}</p>
                <div className="resource-list">
                  {companyPlan.tips.map((tip) => <span key={tip} className="chip secondary">{tip}</span>)}
                </div>
                <ul className="resume-suggestions">
                  {companyPlan.previousQuestions.map((question) => <li key={question}>{question}</li>)}
                </ul>
              </div>
            )}
            {companyOutcome && (
              <div className="company-outcome">
                <strong>{companyOutcome.status}</strong> — threshold {companyOutcome.threshold.toFixed(1)} • score {companyOutcome.averageScore.toFixed(1)}
              </div>
            )}
          </div>

          <div className="question-bank">
            {questions.map((question, index) => (
              <article className="question-card" key={question.id}>
                <div className="question-head">
                  <span className="chip">{question.category}</span>
                  <span className="chip secondary">{question.priority}</span>
                </div>
                <textarea
                  value={question.text}
                  onChange={(event) => handleEditQuestion(question.id, event.target.value)}
                  rows="3"
                />
                <button className="button button-ghost small" type="button" onClick={() => handleDeleteQuestion(question.id)}>
                  Delete
                </button>
                {index === currentQuestionIndex && interviewMode && <p className="current-label">Live question</p>}
              </article>
            ))}
          </div>

          {interviewMode && questions.length > 0 && (
            <div className="interview-panel">
              <div className="panel-header">
                <h4>Live mock interview</h4>
                <span className="chip">{timer}s left</span>
              </div>
              <p className="interview-question">{questions[currentQuestionIndex].text}</p>
              {voiceMode && (
                <div className="voice-controls">
                  <button className="button button-ghost" type="button" onClick={handleVoiceQuestion}>
                    Read question aloud
                  </button>
                  <button className="button button-primary" type="button" onClick={handleVoiceStart}>
                    Start listening
                  </button>
                  <button className="button button-ghost" type="button" onClick={handleStopVoice}>
                    Stop voice
                  </button>
                  <span className="voice-status">{voiceStatus}</span>
                </div>
              )}
              <form className="interview-form" onSubmit={submitAnswer}>
                <textarea
                  value={responseDraft}
                  onChange={(event) => setResponseDraft(event.target.value)}
                  rows="4"
                  placeholder="Share your answer here"
                  required
                />
                {voiceTranscript && <div className="voice-transcript">Captured: {voiceTranscript}</div>}
                <button className="button button-primary" type="submit">
                  Submit answer
                </button>
              </form>
              {feedback && <div className="feedback-card">{feedback}</div>}
              {answers.length > 0 && (
                <div className="history-list">
                  {answers.map((entry, index) => (
                    <div key={`${entry.question}-${index}`} className="history-item">
                      <strong>{entry.question}</strong>
                      <p>{entry.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {liveMode && (
            <div className="live-interview-panel">
              <div className="panel-header">
                <h4>Live camera interview</h4>
                <span className="chip">{formatLiveClock(liveTimer)}</span>
              </div>
              <div className="live-session-grid">
                <div className="live-preview-card">
                  <video ref={liveVideoRef} className="live-camera-preview" autoPlay muted playsInline />
                  <div className="live-status-row">
                    <span className="chip">{isRecording ? 'Recording' : 'Standby'}</span>
                    <span className="voice-status">{liveStatus}</span>
                  </div>
                  <div className="button-row">
                    <button className="button button-primary" type="button" onClick={askLiveQuestion}>
                      Ask live question
                    </button>
                    <button className="button button-ghost" type="button" onClick={handleLiveSpeechCapture}>
                      Start answer capture
                    </button>
                    <button className="button button-ghost" type="button" onClick={advanceLiveQuestion}>
                      Next question
                    </button>
                  </div>
                </div>
                <div className="live-insights-card">
                  <h4>Live confidence profile</h4>
                  {liveBehaviorMetrics ? (
                    <>
                      <div className="score-card">
                        <div>
                          <p className="eyebrow">Confidence</p>
                          <h4>{liveBehaviorMetrics.confidenceScore}/10</h4>
                        </div>
                        <div>
                          <p className="eyebrow">Engagement</p>
                          <h4>{liveBehaviorMetrics.engagementScore}/10</h4>
                        </div>
                      </div>
                      <ul className="resume-suggestions">
                        <li>Eye contact: {liveBehaviorMetrics.eyeContactScore}/10</li>
                        <li>Posture: {liveBehaviorMetrics.postureScore}/10</li>
                        <li>Answer clarity: {liveBehaviorMetrics.engagementScore}/10</li>
                      </ul>
                    </>
                  ) : (
                    <p className="lead">The session will surface confidence moments as soon as camera and speech input are active.</p>
                  )}
                  <div className="company-plan-card">
                    <h4>Transcript</h4>
                    <p>{liveTranscript || 'No answer captured yet.'}</p>
                  </div>
                  <div className="company-plan-card">
                    <h4>Recording playback</h4>
                    {liveRecordingUrl ? (
                      <>
                        <video className="recording-preview" controls src={liveRecordingUrl} />
                        <div className="resource-list">
                          {recordedSegments.map((segment) => (
                            <span key={`${segment.question}-${segment.url}`} className="chip secondary">{segment.question}</span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="lead">The recording will appear here when the session ends.</p>
                    )}
                  </div>
                  <div className="button-row">
                    <button className="button button-ghost" type="button" onClick={stopLiveInterview}>
                      End session
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!interviewMode && (analytics || liveBehaviorMetrics) && (
            <div className="analytics-panel">
              <div className="panel-header">
                <h3>Performance analytics</h3>
                <span className="chip">{analytics?.averageScore ?? liveBehaviorMetrics?.confidenceScore ?? 'N/A'}/10</span>
              </div>
              <button className="button button-ghost small" type="button" onClick={evaluateInterviewAgainstCompany}>
                Evaluate for {selectedCompany}
              </button>
              <div className="score-card">
                <div>
                  <p className="eyebrow">Overall score</p>
                  <h4>{analytics?.averageScore ?? liveBehaviorMetrics?.confidenceScore ?? 'N/A'}/10</h4>
                </div>
                <div>
                  <p className="eyebrow">Percentile</p>
                  <h4>Top {analytics?.percentile ?? 88}%</h4>
                </div>
              </div>
              <div className="analytics-grid">
                {liveBehaviorMetrics && (
                  <div className="analytics-card wide-card">
                    <h4>Behavioral signals</h4>
                    <div className="score-card">
                      <div>
                        <p className="eyebrow">Confidence</p>
                        <h4>{liveBehaviorMetrics.confidenceScore}/10</h4>
                      </div>
                      <div>
                        <p className="eyebrow">Eye contact</p>
                        <h4>{liveBehaviorMetrics.eyeContactScore}/10</h4>
                      </div>
                    </div>
                    <div className="resource-list">
                      <span className="chip">Posture {liveBehaviorMetrics.postureScore}/10</span>
                      <span className="chip secondary">Engagement {liveBehaviorMetrics.engagementScore}/10</span>
                    </div>
                  </div>
                )}
                <div className="analytics-card">
                  <h4>Radar overview</h4>
                  <ul>
                    {(analytics?.radar ?? [
                      { label: 'Confidence', value: liveBehaviorMetrics?.confidenceScore ?? 0 },
                      { label: 'Eye contact', value: liveBehaviorMetrics?.eyeContactScore ?? 0 },
                      { label: 'Posture', value: liveBehaviorMetrics?.postureScore ?? 0 },
                    ]).map((item) => (
                      <li key={item.label}>
                        <span>{item.label}</span>
                        <strong>{item.value}/10</strong>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="analytics-card">
                  <h4>Score by question</h4>
                  <ul>
                    {(analytics?.questionScores ?? []).map((item) => (
                      <li key={item.label}>
                        <span>{item.label}</span>
                        <strong>{item.value}/10</strong>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="analytics-card wide-card">
                  <h4>Topic heatmap</h4>
                  <div className="heatmap-list">
                    {(analytics?.heatmap ?? []).map((item) => (
                      <div key={item.topic} className={`heat-cell ${item.strength}`}>
                        <span>{item.topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="timeline-card">
                <h4>Trend across attempts</h4>
                <div className="trend-bar-list">
                  {(analytics?.trend ?? [liveBehaviorMetrics?.confidenceScore ?? 0]).map((value, index) => (
                    <div key={`${value}-${index}`} className="trend-bar">
                      <span>{index + 1}</span>
                      <div className="trend-fill" style={{ height: `${Math.max(20, value * 10)}%` }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {improvementPlan && (
            <div className="analytics-panel">
              <div className="panel-header">
                <h3>AI improvement planner</h3>
                <span className="chip">Coach mode</span>
              </div>
              <div className="planner-grid">
                <div className="analytics-card">
                  <h4>Top weak areas</h4>
                  <ul>
                    {improvementPlan.weakAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
                <div className="analytics-card">
                  <h4>Summary</h4>
                  <p>{improvementPlan.summary}</p>
                </div>
              </div>
              <div className="roadmap-list">
                {improvementPlan.roadmap.map((phase) => (
                  <div key={phase.week} className="roadmap-card">
                    <div className="panel-header">
                      <h4>{phase.week}</h4>
                      <span className="chip">{phase.focus}</span>
                    </div>
                    <ul>
                      {phase.tasks.map((task) => {
                        const checked = Boolean(taskState[`${phase.week}-${task}`])
                        return (
                          <li key={task}>
                            <label>
                              <input type="checkbox" checked={checked} onChange={() => toggleTask(phase.week, task)} />
                              <span>{task}</span>
                            </label>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="resource-list">
                      {phase.resources.map((resource) => (
                        <span key={resource} className="chip secondary">{resource}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="analytics-panel">
            <div className="panel-header">
              <h3>Resume analyzer</h3>
              <span className="chip">Match report</span>
            </div>
            <form className="resume-form" onSubmit={handleAnalyzeResume}>
              <textarea
                value={resumeText}
                onChange={(event) => setResumeText(event.target.value)}
                rows="6"
                placeholder="Paste your resume content here to analyze alignment with the target role."
              />
              <button className="button button-primary" type="submit">
                Analyze resume
              </button>
            </form>
            {resumeAnalysis && (
              <div className="analytics-grid">
                <div className="analytics-card">
                  <h4>Match score</h4>
                  <p className="score-big">{resumeAnalysis.matchScore}%</p>
                  <p>{resumeAnalysis.summary}</p>
                </div>
                <div className="analytics-card">
                  <h4>Detected skills</h4>
                  <div className="resource-list">
                    {resumeAnalysis.detectedSkills.map((skill) => (
                      <span key={skill} className="chip">{skill}</span>
                    ))}
                  </div>
                </div>
                <div className="analytics-card wide-card">
                  <h4>Missing skills</h4>
                  <div className="resource-list">
                    {resumeAnalysis.missingSkills.length ? resumeAnalysis.missingSkills.map((skill) => (
                      <span key={skill} className="chip secondary">{skill}</span>
                    )) : <span className="chip">No major gaps detected</span>}
                  </div>
                  <ul className="resume-suggestions">
                    {resumeAnalysis.suggestions.map((suggestion) => (
                      <li key={suggestion}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="analytics-panel">
            <div className="panel-header">
              <h3>Interview report generator</h3>
              <button className="button button-primary" type="button" onClick={exportReport}>
                Export report
              </button>
            </div>
            <p className="lead">Download a professional report with your profile, questions, scores, feedback, and improvement roadmap.</p>
          </div>

          <div className="analytics-panel">
            <div className="panel-header">
              <h3>Code interview module</h3>
              <span className="chip">Live coding</span>
            </div>
            <div className="peer-room-grid">
              <div className="field">
                <span>Problem type</span>
                <select value={codingProblemType} onChange={(event) => setCodingProblemType(event.target.value)}>
                  <option value="DSA">DSA</option>
                  <option value="System">System Design</option>
                  <option value="Debugging">Debugging</option>
                </select>
              </div>
              <div className="field">
                <span>Language</span>
                <select value={codingLanguage} onChange={(event) => setCodingLanguage(event.target.value)}>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="C++">C++</option>
                </select>
              </div>
            </div>
            <div className="button-row">
              <button className="button button-primary" type="button" onClick={startCodingInterview}>
                Start coding challenge
              </button>
              <button className="button button-ghost" type="button" onClick={requestCodingHint}>
                Request hint
              </button>
            </div>
            {codingChallenge && (
              <div className="company-plan-card">
                <h4>{codingChallenge.title}</h4>
                <p><strong>Type:</strong> {codingChallenge.problemType}</p>
                <p><strong>Language:</strong> {codingChallenge.language}</p>
                <p>{codingChallenge.prompt}</p>
                <textarea value={codingCode} onChange={(event) => setCodingCode(event.target.value)} rows="10" className="code-editor" />
                <div className="button-row">
                  <button className="button button-primary" type="button" onClick={submitCodingSolution}>
                    Submit solution
                  </button>
                </div>
                {codingEvaluation && (
                  <div className="company-outcome">
                    <p><strong>Correctness:</strong> {codingEvaluation.correctness.toFixed(1)}/10</p>
                    <p><strong>Complexity:</strong> {codingEvaluation.complexity}</p>
                    <p><strong>Quality:</strong> {codingEvaluation.quality.toFixed(1)}/10</p>
                    <p>{codingEvaluation.feedback}</p>
                  </div>
                )}
              </div>
            )}
          </div>

        </section>
      </main>
    </div>
  )
}

export default DashboardPage
