export type DecodeType = '弱读' | '连读' | '节奏'

export type DecodeTarget = {
  id: string
  span: string
  type: DecodeType
  canonical: string
  tip: string
  clipText: string
}

export type Line = {
  id: string
  text: string
  highlightIds: string[]
}

export type Lesson = {
  id: string
  brand: string
  sceneTag: string
  register: '日常' | '职场' | '学术'
  cefr: string
  durationSec: number
  accent: string
  hookLine: string
  contextParagraph: string
  preListenPrompt: string
  hintChips: string[]
  comfortTip: string
  fullText: string
  gistQuestion: string
  gistOptions: string[]
  gistAnswerIndex: number
  gistExplain: string
  decodeTargets: DecodeTarget[]
  lines: Line[]
  tomorrow: {
    scene: string
    decodeTypes: string
  }
}

export const lesson: Lesson = {
  id: 'standup-api-block',
  brand: '解码听力',
  sceneTag: 'Standup',
  register: '职场',
  cefr: 'B1+',
  durationSec: 72,
  accent: '美音',
  hookLine: '晨会里快速同步进度',
  contextParagraph:
    '你在线上晨会。同事正在用很快的语速汇报自己昨天做了什么。',
  preListenPrompt: '听之前先想：他最可能提到哪些信息？',
  hintChips: ['进度', '阻碍', '下一步'],
  comfortTip: '不用听清每个词，先抓住「他在同步什么」。',
  fullText:
    "Hey team, quick update from my side. I finished the dashboard polish yesterday, but I'm gonna be blocked on the API until backend frees the staging endpoint. I'll ping them after this and shift to the docs in the meantime.",
  gistQuestion: '这段话的核心是？',
  gistOptions: ['他做完了设计稿', '他卡在接口联调', '他今天请假'],
  gistAnswerIndex: 1,
  gistExplain: '他卡在接口联调，需要后端支援；同时会先去做文档。',
  decodeTargets: [
    {
      id: 'gonna',
      span: 'gonna',
      type: '弱读',
      canonical: 'going to',
      tip: '口语里 going to 常黏成「gonna」，不要干等 going。',
      clipText: "I'm gonna",
    },
    {
      id: 'blocked-on',
      span: 'blocked on',
      type: '连读',
      canonical: 'blocked on',
      tip: 'blocked 词尾与 on 黏在一起，听成 block-don 很正常。',
      clipText: 'blocked on the API',
    },
    {
      id: 'in-the-meantime',
      span: 'in the meantime',
      type: '节奏',
      canonical: 'in the meantime',
      tip: '中间 the 很弱，重心落在 mean 和 time 上，抓住节奏比抓每个音更稳。',
      clipText: 'in the meantime',
    },
  ],
  lines: [
    {
      id: 'l1',
      text: 'Hey team, quick update from my side.',
      highlightIds: [],
    },
    {
      id: 'l2',
      text: 'I finished the dashboard polish yesterday,',
      highlightIds: [],
    },
    {
      id: 'l3',
      text: "but I'm gonna be blocked on the API until backend frees the staging endpoint.",
      highlightIds: ['gonna', 'blocked-on'],
    },
    {
      id: 'l4',
      text: "I'll ping them after this and shift to the docs in the meantime.",
      highlightIds: ['in-the-meantime'],
    },
  ],
  tomorrow: {
    scene: '学术 · 迷你讲座开场',
    decodeTypes: '节奏 / 弱读',
  },
}

export const initialStreak = 12
export const weekProgress = { done: 5, total: 7 }
export const badgeProgress = { done: 12, total: 20 }
export const weekMix = { daily: 2, work: 2, academic: 1 }
