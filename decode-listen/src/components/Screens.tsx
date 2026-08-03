import { useEffect, useMemo, useState } from 'react'
import {
  badgeProgress,
  weekMix,
  weekProgress,
  type DecodeTarget,
} from '../data/lesson'
import type { LessonSession } from '../hooks/useLessonSession'
import { speakText, stopSpeaking } from '../lib/speech'

function Progress({ step }: { step: number }) {
  return (
    <div className="progress-rail" aria-hidden>
      <span className={step >= 1 ? 'on' : ''} />
      <span className={step >= 2 ? 'on' : ''} />
      <span className={step >= 3 ? 'on' : ''} />
    </div>
  )
}

function formatTime(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

function HighlightedLine({
  text,
  targets,
  opened,
  onOpen,
}: {
  text: string
  targets: DecodeTarget[]
  opened: string[]
  onOpen: (id: string) => void
}) {
  const parts = useMemo(() => {
    if (!targets.length) return [{ type: 'text' as const, value: text }]
    const sorted = [...targets].sort((a, b) => text.indexOf(a.span) - text.indexOf(b.span))
    const nodes: Array<{ type: 'text' | 'hl'; value: string; id?: string }> = []
    let cursor = 0
    for (const t of sorted) {
      const idx = text.indexOf(t.span, cursor)
      if (idx === -1) continue
      if (idx > cursor) nodes.push({ type: 'text', value: text.slice(cursor, idx) })
      nodes.push({ type: 'hl', value: t.span, id: t.id })
      cursor = idx + t.span.length
    }
    if (cursor < text.length) nodes.push({ type: 'text', value: text.slice(cursor) })
    return nodes
  }, [text, targets])

  return (
    <p className="line-box">
      {parts.map((p, i) =>
        p.type === 'text' ? (
          <span key={i}>{p.value}</span>
        ) : (
          <button
            key={i}
            type="button"
            className={`hl ${opened.includes(p.id!) ? 'opened' : ''}`}
            onClick={() => onOpen(p.id!)}
          >
            {p.value}
          </button>
        ),
      )}
    </p>
  )
}

export function HomeScreen({ session }: { session: LessonSession }) {
  const { lesson, streak, checkinLevel, startLesson, continueFromHalf } = session
  const cta =
    checkinLevel === 'full'
      ? '查看今日回顾'
      : checkinLevel === 'half'
        ? '继续跟读，点亮满星'
        : '开始今日练习'

  return (
    <div className="screen stack">
      <div>
        <div className="brand-mark">{lesson.brand}</div>
        <div className="muted tiny">
          已连续 {streak} 天 · 本周 {weekProgress.done}/{weekProgress.total}
        </div>
      </div>

      <section className="hero-card">
        <div className="eyebrow">今日 10 分钟</div>
        <h2>
          {lesson.register} · {lesson.sceneTag}
        </h2>
        <p style={{ margin: 0, opacity: 0.9 }}>{lesson.hookLine}</p>
        <div className="hero-meta">
          <span className="chip">
            {lesson.cefr} · {lesson.durationSec} 秒
          </span>
          <span className="chip">{lesson.accent}</span>
        </div>
        <div className="tiny" style={{ opacity: 0.85, marginBottom: 6 }}>
          今日声音点
        </div>
        <div className="target-dots">
          {lesson.decodeTargets.map((t) => (
            <span key={t.id} className="chip">
              ○ {t.type}
            </span>
          ))}
        </div>
        <button
          className="cta"
          type="button"
          onClick={() => {
            if (checkinLevel === 'half') continueFromHalf()
            else if (checkinLevel === 'full') session.setScreen('settle')
            else startLesson()
          }}
        >
          {cta}
        </button>
      </section>

      <div className="stat-grid">
        <div className="stat">
          <span className="tiny muted">声音图鉴</span>
          <strong>
            {badgeProgress.done}/{badgeProgress.total}
          </strong>
          <div className="meter" style={{ marginTop: 8 }}>
            <i style={{ width: `${(badgeProgress.done / badgeProgress.total) * 100}%` }} />
          </div>
        </div>
        <div className="stat">
          <span className="tiny muted">本周分布</span>
          <strong style={{ fontSize: '1rem', marginTop: 8 }}>
            日常{weekMix.daily} 职场{weekMix.work} 学术{weekMix.academic}
          </strong>
        </div>
      </div>
    </div>
  )
}

export function PreviewScreen({ session }: { session: LessonSession }) {
  const { lesson, beginGist, setScreen } = session
  return (
    <div className="screen stack">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={() => setScreen('home')}>
          ←
        </button>
        <strong>今日练习</strong>
        <button className="linkish" type="button" onClick={beginGist}>
          跳过
        </button>
      </div>
      <div>
        <div className="tiny muted">Step 0 · 进入情境</div>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '8px 0' }}>
          {lesson.contextParagraph}
        </h2>
        <p className="muted">{lesson.preListenPrompt}</p>
        <div className="row" style={{ flexWrap: 'wrap', marginTop: 8 }}>
          {lesson.hintChips.map((c) => (
            <span key={c} className="chip light">
              · {c}
            </span>
          ))}
        </div>
      </div>
      <div className="panel">{lesson.comfortTip}</div>
      <div className="footer-actions">
        <button className="cta" type="button" onClick={beginGist}>
          开始盲听 →
        </button>
      </div>
    </div>
  )
}

export function GistScreen({ session }: { session: LessonSession }) {
  const { lesson, playsLeft, consumePlay, answerGist, requestExit, progressStep } = session
  const [playing, setPlaying] = useState(false)

  useEffect(() => () => stopSpeaking(), [])

  const play = () => {
    if (playsLeft <= 0 || playing) return
    consumePlay()
    setPlaying(true)
    speakText(lesson.fullText, {
      rate: 1.02,
      onend: () => setPlaying(false),
    })
  }

  return (
    <div className="screen stack">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={requestExit}>
          ←
        </button>
        <strong>盲听抓意</strong>
        <span className="tiny muted">1/3</span>
      </div>
      <Progress step={progressStep} />
      <div className={`wave ${playing ? 'playing' : ''}`}>
        <span className="muted">{playing ? '播放中…' : '点下方播放整段音频'}</span>
      </div>
      <div className="controls between">
        <button className="pill active" type="button" onClick={play} disabled={playsLeft <= 0 || playing}>
          ▶ 播放
        </button>
        <span className="tiny muted">还可再听 {playsLeft} 次</span>
      </div>
      <h3 style={{ margin: '8px 0 0', fontFamily: 'var(--font-display)' }}>
        {lesson.gistQuestion}
      </h3>
      <div className="stack">
        {lesson.gistOptions.map((opt, i) => (
          <button key={opt} className="option" type="button" onClick={() => answerGist(i)}>
            {String.fromCharCode(65 + i)}&nbsp;&nbsp;{opt}
          </button>
        ))}
      </div>
      <div className="tiny muted">字幕：关闭（盲听中不可开）</div>
    </div>
  )
}

export function GistResultScreen({ session }: { session: LessonSession }) {
  const { gistCorrect, lesson, enterDecode } = session
  return (
    <div className="screen stack">
      <div className="tiny muted">盲听结果</div>
      <h2 style={{ fontFamily: 'var(--font-display)', margin: '6px 0' }}>
        {gistCorrect ? '✓ 大意抓对了' : '△ 差一点，没关系'}
      </h2>
      <div className="panel">
        <div className="tiny muted">正确方向</div>
        <p style={{ margin: '6px 0 0' }}>{lesson.gistExplain}</p>
      </div>
      <div className="panel" style={{ background: 'var(--amber-soft)' }}>
        下一步不是再做题，而是拆开那些「听不清」的声音。
      </div>
      <div className="footer-actions">
        <button className="cta" type="button" onClick={enterDecode}>
          进入解码&nbsp;&nbsp;约 5 分钟
        </button>
      </div>
    </div>
  )
}

export function DecodeScreen({ session }: { session: LessonSession }) {
  const {
    lesson,
    lineIndex,
    openedTargets,
    activeTargetId,
    rate,
    setRate,
    openTarget,
    closeTarget,
    nextDecodeLine,
    requestExit,
    progressStep,
  } = session
  const line = lesson.lines[lineIndex]
  const targets = lesson.decodeTargets.filter((t) => line.highlightIds.includes(t.id))
  const active = lesson.decodeTargets.find((t) => t.id === activeTargetId) || null
  const [playing, setPlaying] = useState(false)

  useEffect(() => () => stopSpeaking(), [])

  const playLine = (text = line.text, customRate = rate) => {
    setPlaying(true)
    speakText(text, {
      rate: customRate,
      onend: () => setPlaying(false),
    })
  }

  return (
    <div className="screen stack">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={requestExit}>
          ←
        </button>
        <strong>声音解码</strong>
        <span className="tiny muted">2/3</span>
      </div>
      <Progress step={progressStep} />
      <div className="tiny muted">
        第 {lineIndex + 1}/{lesson.lines.length} 句
      </div>
      <HighlightedLine
        text={line.text}
        targets={targets}
        opened={openedTargets}
        onOpen={openTarget}
      />
      <div className="controls">
        <button className={`pill ${rate === 1 ? 'active' : ''}`} type="button" onClick={() => setRate(1)}>
          原速
        </button>
        <button
          className={`pill ${rate === 0.75 ? 'active' : ''}`}
          type="button"
          onClick={() => setRate(0.75)}
        >
          0.75x
        </button>
        <button className="pill" type="button" onClick={() => playLine()} disabled={playing}>
          {playing ? '播放中…' : '整句重播 ▶'}
        </button>
      </div>
      {!!targets.length && (
        <div>
          <div className="tiny muted" style={{ marginBottom: 8 }}>
            今日卡点 · 点高亮查看
          </div>
          <div className="row" style={{ flexWrap: 'wrap' }}>
            {targets.map((t) => (
              <button
                key={t.id}
                className={`chip amber`}
                type="button"
                onClick={() => openTarget(t.id)}
              >
                {t.span} · {t.type}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="footer-actions">
        <button className="cta" type="button" onClick={nextDecodeLine}>
          {lineIndex >= lesson.lines.length - 1 ? '完成解码，去跟读' : '听懂这句，下一句'}
        </button>
      </div>

      {active && (
        <div className="sheet-backdrop" onClick={closeTarget}>
          <div className="sheet stack" onClick={(e) => e.stopPropagation()}>
            <strong>
              ▽ {active.span} · {active.type}
            </strong>
            <div className="panel">
              <div className="tiny muted">你听到的</div>
              <div style={{ fontWeight: 700 }}>{active.span}</div>
              <div className="tiny muted" style={{ marginTop: 10 }}>
                写下来是
              </div>
              <div style={{ fontWeight: 700 }}>{active.canonical}</div>
            </div>
            <div>
              <div className="tiny muted">一点就透</div>
              <p style={{ margin: '6px 0 0' }}>{active.tip}</p>
            </div>
            <button
              className="pill active"
              type="button"
              onClick={() => playLine(active.clipText, 0.7)}
            >
              ▶ 只听这个切片 ×3
            </button>
            <button
              className="cta secondary"
              type="button"
              onClick={() => {
                // play clip three times
                const chain = () => {
                  speakText(active.clipText, {
                    rate: 0.7,
                    onend: () =>
                      speakText(active.clipText, {
                        rate: 0.7,
                        onend: () => speakText(active.clipText, { rate: 0.75 }),
                      }),
                  })
                }
                chain()
              }}
            >
              连听三遍
            </button>
            <button className="cta" type="button" onClick={closeTarget}>
              学会了
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export function FollowScreen({ session }: { session: LessonSession }) {
  const {
    lesson,
    followMode,
    setFollowMode,
    followLine,
    setFollowLine,
    elapsedSec,
    goalSec,
    silentFollow,
    setSilentFollow,
    recording,
    boostFollow,
    startRecordingTick,
    stopRecordingTick,
    finishFollow,
    requestExit,
    progressStep,
    phaseHint,
    setPhaseHint,
  } = session
  const [playing, setPlaying] = useState(false)
  const line = lesson.lines[followLine]
  const remain = Math.max(0, goalSec - elapsedSec)

  useEffect(() => () => stopSpeaking(), [])

  const playDemo = () => {
    setPhaseHint('listen')
    setPlaying(true)
    const text =
      followMode === 'continuous' ? lesson.fullText : line.text
    speakText(text, {
      rate: 0.95,
      onend: () => {
        setPlaying(false)
        setPhaseHint('speak')
      },
    })
  }

  const onHoldStart = () => {
    if (playing) return
    if (silentFollow) {
      startRecordingTick()
      return
    }
    startRecordingTick()
  }

  const onHoldEnd = () => {
    stopRecordingTick()
    if (followMode === 'sentence' && followLine < lesson.lines.length - 1) {
      setFollowLine(followLine + 1)
      setPhaseHint('listen')
    }
  }

  return (
    <div className="screen stack">
      <div className="topbar">
        <button className="icon-btn" type="button" onClick={requestExit}>
          ←
        </button>
        <strong>跟读固化</strong>
        <span className="tiny muted">3/3</span>
      </div>
      <Progress step={progressStep} />
      <div className="row between">
        <span className="tiny muted">
          模式：{followMode === 'sentence' ? '逐句跟读' : '整段跟读'}
        </span>
        <button
          className="linkish"
          type="button"
          onClick={() =>
            setFollowMode(followMode === 'sentence' ? 'continuous' : 'sentence')
          }
        >
          切换{followMode === 'sentence' ? '整段' : '逐句'}
        </button>
      </div>
      <p className="line-box">{followMode === 'continuous' ? lesson.fullText : line.text}</p>
      <div className="row between">
        <span className={`chip ${phaseHint === 'listen' ? 'amber' : 'light'}`}>● 听示范</span>
        <span>→</span>
        <span className={`chip ${phaseHint === 'speak' ? 'amber' : 'light'}`}>● 你说</span>
      </div>
      <div className={`wave ${playing || recording ? 'playing' : ''}`}>
        <span className="muted">
          {playing ? '示范播放中…' : recording ? '跟读中，松手结束' : '先听示范，再按住说话'}
        </span>
      </div>
      <button className="pill active" type="button" onClick={playDemo} disabled={playing}>
        ▶ 听示范
      </button>
      <button
        className={`record-btn ${recording ? 'hot' : ''}`}
        type="button"
        onMouseDown={onHoldStart}
        onMouseUp={onHoldEnd}
        onMouseLeave={() => recording && onHoldEnd()}
        onTouchStart={(e) => {
          e.preventDefault()
          onHoldStart()
        }}
        onTouchEnd={(e) => {
          e.preventDefault()
          onHoldEnd()
        }}
      >
        {recording ? '录制中…松手结束' : '按住说话 · 松手结束'}
      </button>
      <div>
        <div className="row between">
          <span className="tiny muted">今日目标：开口满 45 秒（原型）</span>
          <span className="tiny">
            {formatTime(elapsedSec)} / {formatTime(goalSec)}
          </span>
        </div>
        <div className="meter" style={{ marginTop: 8 }}>
          <i style={{ width: `${Math.min(100, (elapsedSec / goalSec) * 100)}%` }} />
        </div>
      </div>
      <label className="checkbox">
        <input
          type="checkbox"
          checked={silentFollow}
          onChange={(e) => setSilentFollow(e.target.checked)}
        />
        先默跟（不出声也计时）
      </label>
      <div className="footer-actions">
        <button
          className="cta"
          type="button"
          disabled={elapsedSec < goalSec}
          onClick={() => finishFollow(silentFollow ? 'half' : 'full')}
        >
          {elapsedSec < goalSec
            ? `再跟一轮（还差 ${formatTime(remain)}）`
            : '完成跟读并打卡'}
        </button>
        {elapsedSec < goalSec && (
          <button className="cta secondary" type="button" onClick={() => boostFollow(15)}>
            原型加速 +15 秒
          </button>
        )}
        {elapsedSec >= 15 && elapsedSec < goalSec && (
          <button className="linkish" type="button" onClick={() => finishFollow('half')}>
            先以半卡结束
          </button>
        )}
      </div>
    </div>
  )
}

export function SettleScreen({ session }: { session: LessonSession }) {
  const { lesson, checkinLevel, streak, spentSec, openedTargets, resetToHome, continueFromHalf } =
    session
  const mastered = lesson.decodeTargets.filter(
    (t) => openedTargets.includes(t.id) || checkinLevel === 'full',
  )
  const minutes = Math.max(1, Math.round(spentSec / 60))
  const secs = spentSec % 60

  return (
    <div className="screen stack">
      <div className="settle-stamp">{checkinLevel === 'full' ? '满星' : '半卡'}</div>
      <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-display)', margin: 0 }}>
        {checkinLevel === 'full' ? '今日满星打卡' : '今日半卡已记'}
      </h2>
      <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
        连续 {streak} 天
        {checkinLevel === 'half' ? ' · 补上跟读可点亮满星' : ''}
      </p>
      <div>
        <div className="tiny muted">今日攻克</div>
        <div className="row" style={{ flexWrap: 'wrap', marginTop: 8 }}>
          {(mastered.length ? mastered : lesson.decodeTargets.slice(0, 2)).map((t) => (
            <span key={t.id} className="chip amber">
              {t.span} · {t.type} ✓
            </span>
          ))}
        </div>
      </div>
      <div className="panel tiny muted">
        本课用时 {minutes} 分 {secs} 秒
        <br />
        场景 {lesson.register} {lesson.sceneTag} · {lesson.accent}
      </div>
      <div className="panel">
        <div className="tiny muted">明天预告</div>
        <strong>{lesson.tomorrow.scene}</strong>
        <div className="tiny muted">声音点：{lesson.tomorrow.decodeTypes}</div>
      </div>
      <div className="footer-actions">
        {checkinLevel === 'half' ? (
          <>
            <button className="cta" type="button" onClick={continueFromHalf}>
              现在补跟读
            </button>
            <button className="cta secondary" type="button" onClick={resetToHome}>
              明天再说
            </button>
          </>
        ) : (
          <>
            <button className="cta" type="button" onClick={resetToHome}>
              完成
            </button>
            <button
              className="cta secondary"
              type="button"
              onClick={() => {
                speakText(lesson.fullText, { rate: 0.95 })
              }}
            >
              再听一遍
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export function ExitModal({ session }: { session: LessonSession }) {
  const { showExit, setShowExit, saveHalfAndLeave, screen } = session
  if (!showExit) return null
  const decodeDone = screen === 'follow' || screen === 'settle'
  return (
    <div className="modal">
      <div className="modal-card">
        <h3>先保存到这里？</h3>
        <p className="muted tiny" style={{ margin: 0 }}>
          你已完成：盲听 ✓　解码 {decodeDone ? '✓' : '◐'}
        </p>
        <button className="cta" type="button" onClick={saveHalfAndLeave}>
          保存并离开（可算半卡）
        </button>
        <button className="cta secondary" type="button" onClick={() => setShowExit(false)}>
          继续练习
        </button>
        <button
          className="linkish"
          type="button"
          onClick={() => {
            setShowExit(false)
            session.resetToHome()
          }}
        >
          放弃今日（不打卡）
        </button>
      </div>
    </div>
  )
}

export function BottomNav({ active = true }: { active?: boolean }) {
  return (
    <nav className="bottom-nav">
      <span className={active ? 'active' : ''}>首页</span>
      <span>练习</span>
      <span>我的</span>
    </nav>
  )
}
