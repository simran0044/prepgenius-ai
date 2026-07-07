export function speakText(text, voiceName = '') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null
  }

  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 1
  utterance.pitch = 1
  const voices = window.speechSynthesis.getVoices()
  const preferredVoice = voices.find((voice) => voice.name.includes(voiceName) || voice.lang === 'en-US')
  if (preferredVoice) {
    utterance.voice = preferredVoice
  }

  window.speechSynthesis.speak(utterance)
  return utterance
}

export function startVoiceCapture(onTranscript, onError) {
  if (typeof window === 'undefined' || !('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    onError?.('Speech recognition is not available in this browser.')
    return null
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
  const recognition = new SpeechRecognition()
  recognition.lang = 'en-US'
  recognition.interimResults = false
  recognition.maxAlternatives = 1

  recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
      .map((result) => result[0].transcript)
      .join(' ')
    onTranscript?.(transcript)
  }

  recognition.onerror = () => {
    onError?.('Voice capture stopped unexpectedly.')
  }

  recognition.start()
  return recognition
}
