import { useEffect, useMemo, useRef, useState } from 'react'
import { initialStreak, lesson } from '../data/lesson'

export type Screen =
  | 'home'
  | 'preview'
  | 'gist'
  | 'gistResult'
  | 'decode'
  | 'follow'
  | 'settle'

export type CheckinLevel = 'none' | 'half' | 'full'

export function useLessonSession() {
  const [screen, setScreen] = useState<Screen>('home')
  const [playsLeft, setPlaysLeft] = useState(2)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [lineIndex, setLineIndex] = useState(0)
  const [openedTargets, setOpenedTargets] = useState<string[]>([])
  const [activeTargetId, setActiveTargetId] = useState<string | null>(null)
  const [rate, setRate] = useState(1)
  const [followMode, setFollowMode] = useState<'sentence' | 'continuous'>('sentence')
  const [followLine, setFollowLine] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [silentFollow, setSilentFollow] = useState(false)
  const [recording, setRecording] = useState(false)
  const [checkinLevel, setCheckinLevel] = useState<CheckinLevel>('none')
  const [streak, setStreak] = useState(initialStreak)
  const [showExit, setShowExit] = useState(false)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [spentSec, setSpentSec] = useState(0)
  const [phaseHint, setPhaseHint] = useState<'listen' | 'speak'>('listen')
  const timerRef = useRef<number | null>(null)

  // Prototype shortcut: 45s full-star (product spec is 2 minutes)
  const goalSec = 45
  const gistCorrect = selectedOption === lesson.gistAnswerIndex

  const progressStep = useMemo(() => {
    if (screen === 'gist' || screen === 'gistResult') return 1
    if (screen === 'decode') return 2
    if (screen === 'follow' || screen === 'settle') return 3
    return 0
  }, [screen])

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  const startLesson = () => {
    setStartedAt(Date.now())
    setScreen('preview')
  }

  const beginGist = () => setScreen('gist')

  const consumePlay = () => {
    setPlaysLeft((n) => Math.max(0, n - 1))
  }

  const answerGist = (index: number) => {
    setSelectedOption(index)
    setScreen('gistResult')
  }

  const enterDecode = () => {
    setLineIndex(0)
    setScreen('decode')
  }

  const openTarget = (id: string) => {
    setActiveTargetId(id)
    setOpenedTargets((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const closeTarget = () => setActiveTargetId(null)

  const nextDecodeLine = () => {
    if (lineIndex >= lesson.lines.length - 1) {
      setScreen('follow')
      setPhaseHint('listen')
      return
    }
    setLineIndex((i) => i + 1)
    setActiveTargetId(null)
  }

  const boostFollow = (sec = 15) => {
    setElapsedSec((s) => Math.min(goalSec, s + sec))
    setPhaseHint('speak')
  }

  const startRecordingTick = () => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    setRecording(true)
    setPhaseHint('speak')
    timerRef.current = window.setInterval(() => {
      setElapsedSec((s) => s + 1)
    }, 1000)
  }

  const stopRecordingTick = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    setRecording(false)
  }

  const finishFollow = (level: CheckinLevel = 'full') => {
    stopRecordingTick()
    const spent = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0
    setSpentSec(spent)
    if (checkinLevel === 'none') {
      setStreak((s) => s + 1)
    }
    setCheckinLevel(level)
    setScreen('settle')
  }

  const saveHalfAndLeave = () => {
    const canHalf = screen === 'decode' || screen === 'follow' || screen === 'gistResult'
    setShowExit(false)
    if (canHalf && checkinLevel === 'none') {
      const spent = startedAt ? Math.round((Date.now() - startedAt) / 1000) : 0
      setSpentSec(spent)
      setStreak((s) => s + 1)
      setCheckinLevel('half')
      setScreen('settle')
      return
    }
    setScreen('home')
  }

  const continueFromHalf = () => {
    setScreen('follow')
  }

  const resetToHome = () => {
    stopRecordingTick()
    setShowExit(false)
    setScreen('home')
  }

  const requestExit = () => {
    if (screen === 'home' || screen === 'settle' || screen === 'preview') {
      setScreen('home')
      return
    }
    setShowExit(true)
  }

  return {
    lesson,
    screen,
    setScreen,
    playsLeft,
    selectedOption,
    lineIndex,
    openedTargets,
    activeTargetId,
    rate,
    setRate,
    followMode,
    setFollowMode,
    followLine,
    setFollowLine,
    elapsedSec,
    silentFollow,
    setSilentFollow,
    recording,
    checkinLevel,
    streak,
    showExit,
    setShowExit,
    spentSec,
    phaseHint,
    setPhaseHint,
    goalSec,
    gistCorrect,
    progressStep,
    startLesson,
    beginGist,
    consumePlay,
    answerGist,
    enterDecode,
    openTarget,
    closeTarget,
    nextDecodeLine,
    boostFollow,
    startRecordingTick,
    stopRecordingTick,
    finishFollow,
    saveHalfAndLeave,
    continueFromHalf,
    resetToHome,
    requestExit,
  }
}

export type LessonSession = ReturnType<typeof useLessonSession>
