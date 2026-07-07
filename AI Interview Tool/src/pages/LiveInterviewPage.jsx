import { useEffect, useMemo, useRef, useState } from 'react'
import AppNav from '../components/AppNav'
import { buildLiveBehaviorMetrics, formatLiveClock, getLiveQuestionsForRole } from '../utils/liveInterview'
import { speakText, startVoiceCapture } from '../utils/voiceInterview'

function LiveInterviewPage() {
  const [selectedRole, setSelectedRole] = useState('General')
  const [questions, setQuestions] = useState(() => getLiveQuestionsForRole('General'))
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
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
  const [liveMessage, setLiveMessage] = useState('')
  const liveStreamRef = useRef(null)
  const liveVideoRef = useRef(null)
  const liveMediaRecorderRef = useRef(null)
  const liveStreamTracksRef = useRef([])
  const liveQuestionStartedRef = useRef(false)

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
    return undefined
  }, [liveMode, liveStreamReady])

  const handleRoleChange = (event) => {
    const nextRole = event.target.value
    setSelectedRole(nextRole)
    setQuestions(getLiveQuestionsForRole(nextRole))
    setCurrentQuestionIndex(0)
    setLiveTranscript('')
    setLiveAnswer('')
    setLiveStatus(`Loaded ${nextRole} interview questions`)
  }

  const startLiveInterview = async () => {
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
      setLiveMessage('')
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

  const summaryText = useMemo(() => {
    if (!liveBehaviorMetrics) {
      return 'The live interview experience will surface confidence and engagement insights here as you speak.'
    }

    return `Confidence ${liveBehaviorMetrics.confidenceScore}/10 • Eye contact ${liveBehaviorMetrics.eyeContactScore}/10 • Posture ${liveBehaviorMetrics.postureScore}/10`
  }, [liveBehaviorMetrics])

  return (
    <div className="app-shell dashboard-page">
      <AppNav user={null} onLogout={() => undefined} compact />

      <main className="dashboard-grid">
        <section className="panel wide-panel">
          <div className="panel-header">
            <h2>Live camera interview</h2>
            <span className="chip">Separate page mode</span>
          </div>
          <p className="lead">
            Run the same live interview flow in a focused page with a full-screen preview and dedicated controls.
          </p>
          <label className="field">
            <span>Interview role</span>
            <select value={selectedRole} onChange={handleRoleChange}>
              <option value="General">General</option>
              <option value="Software Engineer">Software Engineer</option>
              <option value="Product Manager">Product Manager</option>
              <option value="Designer">Designer</option>
            </select>
          </label>
          <div className="button-row">
            <button className="button button-primary" type="button" onClick={startLiveInterview}>
              Start live camera interview
            </button>
            <button className="button button-ghost" type="button" onClick={stopLiveInterview}>
              End session
            </button>
          </div>

          {liveMessage && <div className="success-message">{liveMessage}</div>}

          {liveMode && (
            <div className="live-interview-panel">
              <div className="panel-header">
                <h3>Interview session</h3>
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
                  <h3>Live confidence profile</h3>
                  <p className="lead">{summaryText}</p>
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
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default LiveInterviewPage
