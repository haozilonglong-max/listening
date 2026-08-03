let currentUtterance: SpeechSynthesisUtterance | null = null

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const preferred =
    voices.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Jenny|Aria/i.test(v.name)) ||
    voices.find((v) => /en-US/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang))
  return preferred ?? null
}

export function warmUpVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.getVoices()
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices()
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  currentUtterance = null
}

export function speakText(
  text: string,
  options: { rate?: number; onend?: () => void; onstart?: () => void } = {},
) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    options.onend?.()
    return
  }

  stopSpeaking()
  const utter = new SpeechSynthesisUtterance(text)
  const voice = pickVoice()
  if (voice) utter.voice = voice
  utter.lang = voice?.lang || 'en-US'
  utter.rate = options.rate ?? 1
  utter.pitch = 1
  utter.onstart = () => options.onstart?.()
  utter.onend = () => {
    currentUtterance = null
    options.onend?.()
  }
  utter.onerror = () => {
    currentUtterance = null
    options.onend?.()
  }
  currentUtterance = utter
  window.speechSynthesis.speak(utter)
}

export function isSpeaking() {
  return !!currentUtterance && window.speechSynthesis.speaking
}
