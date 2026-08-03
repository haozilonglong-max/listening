import {
  BottomNav,
  DecodeScreen,
  ExitModal,
  FollowScreen,
  GistResultScreen,
  GistScreen,
  HomeScreen,
  PreviewScreen,
  SettleScreen,
} from './components/Screens'
import { useLessonSession } from './hooks/useLessonSession'
import { warmUpVoices } from './lib/speech'
import { useEffect } from 'react'
import './styles/app.css'

export default function App() {
  const session = useLessonSession()

  useEffect(() => {
    warmUpVoices()
  }, [])

  const showNav = session.screen === 'home'

  return (
    <div className="app-shell">
      <div className="stage-caption">
        <h1>解码听力</h1>
        <p>B1+「10分钟解码」可交互原型 · 盲听 → 解码 → 跟读打卡</p>
      </div>

      <div className="phone" role="application" aria-label="解码听力原型">
        <div className="phone-status">
          <span>9:41</span>
          <span>▮▮▮</span>
        </div>

        {session.screen === 'home' && <HomeScreen session={session} />}
        {session.screen === 'preview' && <PreviewScreen session={session} />}
        {session.screen === 'gist' && <GistScreen session={session} />}
        {session.screen === 'gistResult' && <GistResultScreen session={session} />}
        {session.screen === 'decode' && <DecodeScreen session={session} />}
        {session.screen === 'follow' && <FollowScreen session={session} />}
        {session.screen === 'settle' && <SettleScreen session={session} />}

        {showNav && <BottomNav />}
        <ExitModal session={session} />
      </div>
    </div>
  )
}
