<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>一分钟解码站 · 原型</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Serif:wght@500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --ink: #1a1f2e;
      --paper: #f3efe6;
      --panel: #fffdf8;
      --line: rgba(26, 31, 46, 0.12);
      --teal: #0f6b6b;
      --teal-deep: #0a4545;
      --sand: #e8dcc8;
      --brick: #b54a35;
      --moss: #3d6b4f;
      --warn: #9a6b1f;
      --font-ui: 'IBM Plex Sans', system-ui, sans-serif;
      --font-display: 'IBM Plex Serif', Georgia, serif;
      --shadow: 0 20px 48px rgba(26, 31, 46, 0.16);
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; min-height: 100%; }
    body {
      font-family: var(--font-ui);
      color: var(--ink);
      background:
        radial-gradient(900px 420px at 0% 0%, #d7e8e4 0%, transparent 55%),
        radial-gradient(700px 360px at 100% 10%, #efe0c8 0%, transparent 50%),
        linear-gradient(165deg, #ece7dc 0%, #dfe8e4 50%, #f0e9dc 100%);
      min-height: 100vh;
    }
    button, input { font: inherit; }
    button { border: 0; cursor: pointer; }
    input[type="text"] {
      border: 0;
      border-bottom: 2px solid rgba(15, 107, 107, 0.45);
      background: transparent;
      min-width: 4.5ch;
      max-width: 14ch;
      padding: 2px 4px;
      color: var(--teal-deep);
      font-weight: 600;
      text-align: center;
    }
    input[type="text"]:focus {
      outline: none;
      border-bottom-color: var(--brick);
      background: rgba(181, 74, 53, 0.06);
    }
    .shell {
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px 16px 36px;
      gap: 14px;
    }
    .caption { text-align: center; max-width: 440px; }
    .caption h1 {
      margin: 0 0 6px;
      font-family: var(--font-display);
      font-size: clamp(1.55rem, 3vw, 1.95rem);
      letter-spacing: -0.02em;
    }
    .caption p { margin: 0; color: rgba(26,31,46,.7); line-height: 1.5; }
    .hint {
      width: min(390px, 100%);
      text-align: center;
      font-size: 13px;
      color: rgba(26,31,46,.65);
      background: rgba(255,253,248,.7);
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 10px 12px;
    }
    .phone {
      width: min(390px, 100%);
      height: min(844px, calc(100vh - 150px));
      min-height: 640px;
      background: linear-gradient(180deg, #f7f4ee 0%, #efeae1 100%);
      border-radius: 34px;
      box-shadow: var(--shadow), inset 0 0 0 1px rgba(255,255,255,.7);
      overflow: hidden;
      position: relative;
      display: flex;
      flex-direction: column;
    }
    .status {
      display: flex;
      justify-content: space-between;
      padding: 14px 22px 6px;
      font-size: 12px;
      font-weight: 600;
      color: rgba(26,31,46,.5);
      z-index: 2;
    }
    .screen {
      display: none;
      flex: 1;
      overflow: auto;
      padding: 8px 20px 22px;
      flex-direction: column;
      gap: 12px;
      animation: up .35s cubic-bezier(.22,1,.36,1);
      position: relative;
      z-index: 2;
    }
    .screen.on { display: flex; }
    @keyframes up {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes sweep {
      from { transform: translateX(-100%); }
      to { transform: translateX(100%); }
    }
    @keyframes pop {
      0% { transform: scale(.92); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .brand {
      font-family: var(--font-display);
      font-size: 1.45rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      margin: 2px 0;
    }
    .muted { color: rgba(26,31,46,.62); }
    .tiny { font-size: 12px; }
    .row { display: flex; align-items: center; gap: 8px; }
    .between { justify-content: space-between; }
    .wrap { flex-wrap: wrap; }
    .stack { display: flex; flex-direction: column; gap: 10px; }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 36px;
      gap: 8px;
    }
    .icon-btn {
      min-width: 36px; min-height: 36px;
      border-radius: 11px;
      background: rgba(26,31,46,.06);
      font-weight: 600;
    }
    .linkish {
      background: transparent;
      color: rgba(26,31,46,.55);
      padding: 6px 4px;
    }
    .cta {
      width: 100%;
      min-height: 48px;
      border-radius: 14px;
      background: var(--teal);
      color: #f4fffd;
      font-weight: 700;
      padding: 13px 16px;
    }
    .cta:hover { filter: brightness(1.05); }
    .cta.secondary {
      background: transparent;
      color: var(--teal-deep);
      border: 1px solid rgba(15,107,107,.28);
    }
    .cta.brick { background: var(--brick); }
    .cta:disabled { opacity: .45; cursor: not-allowed; }
    .panel {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 14px;
    }
    .panel.warn { background: #f7efd8; border-color: rgba(154,107,31,.25); }
    .panel.teal { background: #e7f3f1; border-color: rgba(15,107,107,.2); }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 999px;
      background: var(--sand);
      font-size: 12px;
      font-weight: 600;
    }
    .chip.hash { background: #dceae7; color: var(--teal-deep); }
    .chip.tag { background: rgba(181,74,53,.1); color: var(--brick); }
    .hero {
      background:
        linear-gradient(145deg, #0a4545 0%, #0f6b6b 70%),
        radial-gradient(280px 140px at 100% 0%, rgba(232,220,200,.35), transparent 60%);
      color: #f4fffd;
      border-radius: 24px;
      padding: 20px 18px 16px;
      box-shadow: 0 14px 36px rgba(10,69,69,.28);
    }
    .hero h2 {
      margin: 8px 0 6px;
      font-family: var(--font-display);
      font-size: 1.55rem;
      line-height: 1.2;
    }
    .steps {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 4px;
    }
    .steps i {
      height: 4px;
      border-radius: 99px;
      background: rgba(26,31,46,.1);
      display: block;
    }
    .steps i.on { background: linear-gradient(90deg, var(--teal), #3d9a8f); }
    .wave {
      height: 96px;
      border-radius: 18px;
      background:
        linear-gradient(180deg, rgba(15,107,107,.08), rgba(15,107,107,.02)),
        repeating-linear-gradient(90deg, transparent 0 9px, rgba(15,107,107,.14) 9px 11px);
      display: grid;
      place-items: center;
      position: relative;
      overflow: hidden;
    }
    .wave.live::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent, rgba(181,74,53,.16), transparent);
      animation: sweep 1.35s linear infinite;
    }
    .wave.noseek::before {
      content: '无进度条 · 纯听觉';
      position: absolute;
      top: 8px;
      right: 10px;
      font-size: 10px;
      color: rgba(26,31,46,.45);
    }
    .choice {
      width: 100%;
      text-align: left;
      padding: 14px 16px;
      border-radius: 14px;
      background: var(--panel);
      border: 1px solid var(--line);
      font-weight: 600;
    }
    .choice:hover { border-color: rgba(15,107,107,.4); }
    .pill {
      padding: 9px 12px;
      border-radius: 999px;
      background: rgba(26,31,46,.06);
      font-weight: 600;
      font-size: 13px;
    }
    .pill.on { background: var(--teal); color: white; }
    .unit-card {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .unit-card.active {
      border-color: rgba(15,107,107,.45);
      box-shadow: 0 0 0 3px rgba(15,107,107,.08);
    }
    .unit-card.done { opacity: .72; }
    .skeleton {
      font-size: 1.02rem;
      line-height: 1.7;
      word-break: break-word;
    }
    .blank-gap {
      display: inline-block;
      min-width: 4.5ch;
      border-bottom: 2px dashed rgba(26,31,46,.25);
      margin: 0 2px;
      color: transparent;
    }
    .tri {
      display: grid;
      gap: 8px;
      padding: 12px;
      border-radius: 14px;
      background: #fff;
      border: 1px solid var(--line);
      animation: pop .3s ease;
    }
    .tri-row {
      display: grid;
      grid-template-columns: 64px 1fr;
      gap: 8px;
      align-items: start;
      font-size: 14px;
      line-height: 1.55;
    }
    .tri-label {
      font-size: 11px;
      font-weight: 700;
      color: rgba(26,31,46,.5);
      padding-top: 3px;
      letter-spacing: .02em;
    }
    .diff-bad {
      background: rgba(181,74,53,.14);
      color: var(--brick);
      font-weight: 700;
      padding: 0 3px;
      border-radius: 4px;
    }
    .diff-ok {
      background: rgba(61,107,79,.12);
      color: var(--moss);
      font-weight: 700;
      padding: 0 3px;
      border-radius: 4px;
    }
    .phon {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 13px;
      color: var(--teal-deep);
    }
    .arc {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      margin: 0 2px;
      cursor: pointer;
      vertical-align: baseline;
    }
    .arc b {
      font-weight: 700;
      border-bottom: 2px solid var(--brick);
      color: var(--brick);
    }
    .arc small {
      font-size: 10px;
      color: var(--brick);
      line-height: 1;
      margin-top: 2px;
    }
    .tip-pop {
      position: absolute;
      left: 20px; right: 20px; bottom: 18px;
      background: #1a1f2e;
      color: #f3efe6;
      border-radius: 16px;
      padding: 14px 16px;
      z-index: 6;
      display: none;
      box-shadow: var(--shadow);
    }
    .tip-pop.show { display: block; animation: up .25s ease; }
    .attr-card {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .attr-btns { display: flex; flex-direction: column; gap: 8px; }
    .attr-btns button {
      text-align: left;
      padding: 12px 14px;
      border-radius: 12px;
      background: rgba(26,31,46,.04);
      border: 1px solid transparent;
      font-weight: 600;
    }
    .attr-btns button.sel {
      border-color: var(--teal);
      background: #e7f3f1;
      color: var(--teal-deep);
    }
    .radar-wrap {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .radar-box {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 12px;
      min-height: 150px;
    }
    .metric {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 600;
      letter-spacing: -0.03em;
      color: var(--teal-deep);
    }
    .metric span { font-size: 1rem; color: rgba(26,31,46,.45); }
    .bar-row { display: grid; grid-template-columns: 42px 1fr 36px; gap: 6px; align-items: center; margin: 6px 0; font-size: 12px; }
    .bar {
      height: 8px; border-radius: 99px; background: rgba(26,31,46,.08); overflow: hidden;
    }
    .bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--teal), var(--brick)); }
    .footer { margin-top: auto; display: flex; flex-direction: column; gap: 8px; padding-top: 6px; }
    .nav {
      display: none;
      grid-template-columns: 1fr 1fr 1fr;
      border-top: 1px solid var(--line);
      padding: 10px 12px 16px;
      background: rgba(255,253,248,.75);
      backdrop-filter: blur(8px);
    }
    .nav.show { display: grid; }
    .nav span { text-align: center; font-size: 12px; color: rgba(26,31,46,.4); padding: 6px; }
    .nav span.on { color: var(--teal-deep); font-weight: 700; }
    .note {
      font-size: 11px;
      color: rgba(26,31,46,.48);
      line-height: 1.4;
    }
    svg.radar { width: 100%; height: 120px; }
    @media (max-width: 520px) {
      .shell { padding: 0; }
      .caption, .hint { display: none; }
      .phone { width: 100%; height: 100vh; min-height: 100vh; border-radius: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="caption">
      <h1>一分钟解码站</h1>
      <p>精听切片原型 · 盲填—对照—归因 · 产出诊断，不是分数</p>
    </div>
    <div class="hint">双击本文件即可打开 · 无需安装。建议 Chrome。原型音频为浏览器语音合成（正式版用真实语料）。</div>

    <div class="phone">
      <div class="status"><span>9:41</span><span>▮▮▮</span></div>

      <!-- HOME -->
      <section class="screen on" id="s-home">
        <div>
          <div class="brand">一分钟解码站</div>
          <div class="muted tiny">精听切片 · 单次约 3 分钟 · L2</div>
        </div>
        <div class="hero">
          <div class="tiny" style="opacity:.8;letter-spacing:.08em;text-transform:uppercase">今日切片</div>
          <h2>不是测试，是诊断</h2>
          <p style="margin:0;opacity:.9;font-size:14px;line-height:1.45">
            把「听不清」拆成可命名的病灶。今天的产出是一条结论，不是一个分数。
          </p>
          <div class="row wrap" style="margin:14px 0">
            <span class="chip hash">#通勤</span>
            <span class="chip">45–60s</span>
            <span class="chip">音变密度 L2</span>
          </div>
          <button class="cta brick" id="start-btn" type="button">开始今日解码</button>
        </div>
        <div class="radar-wrap">
          <div class="radar-box">
            <div class="tiny muted">听觉滞后指数</div>
            <div class="metric" id="lag-index">0.34 <span>↓</span></div>
            <div class="note">已知词中「读得出、听不出」的比例</div>
          </div>
          <div class="radar-box">
            <div class="tiny muted">病灶画像（30天）</div>
            <svg class="radar" id="radar-svg" viewBox="0 0 120 120" aria-hidden="true"></svg>
          </div>
        </div>
        <div class="panel">
          <div class="tiny muted" style="margin-bottom:6px">主要失败类型</div>
          <div class="bar-row"><span>CTR</span><div class="bar"><i style="width:61%"></i></div><span>61%</span></div>
          <div class="bar-row"><span>WKF</span><div class="bar"><i style="width:52%"></i></div><span>52%</span></div>
          <div class="bar-row"><span>ELI</span><div class="bar"><i style="width:39%"></i></div><span>39%</span></div>
        </div>
        <div class="note">打卡判定：完成盲填 + 归因。周目标 5/7，不拼连续天数。</div>
      </section>

      <!-- STAGE 0 -->
      <section class="screen" id="s-warm">
        <div class="topbar">
          <button class="icon-btn" type="button" data-home>←</button>
          <strong>图式预热</strong>
          <span class="tiny muted">0/4</span>
        </div>
        <div class="steps"><i class="on"></i><i></i><i></i><i></i><i></i></div>
        <div class="panel teal" style="margin-top:8px">
          <div class="row wrap" style="margin-bottom:10px">
            <span class="chip hash">#通勤</span>
            <span class="chip tag">关键实体 · subway</span>
          </div>
          <p style="margin:0;line-height:1.55">
            一段关于地铁通勤的真实语流。先激活图式，<strong>不预教语言点</strong>。
          </p>
        </div>
        <div class="panel warn">
          ⚠ 本阶段不给生词表、不给译文。那会让后续解码失去诊断价值。
        </div>
        <div class="footer">
          <button class="cta" type="button" id="to-gist">进入首听</button>
        </div>
      </section>

      <!-- STAGE 1 -->
      <section class="screen" id="s-gist">
        <div class="topbar">
          <button class="icon-btn" type="button" data-exit>←</button>
          <strong>首听 · 大意</strong>
          <span class="tiny muted">1/4</span>
        </div>
        <div class="steps"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div>
        <div class="wave noseek" id="gist-wave"><span class="muted" id="gist-wave-t">完整播放一次 · 无字幕</span></div>
        <button class="pill on" type="button" id="gist-play">▶ 播放整段（仅 1 次）</button>
        <div class="panel">
          <div class="tiny muted">听完后二选一（答错不扣分，只记录）</div>
          <p style="margin:8px 0 0;font-family:var(--font-display);font-size:1.15rem">说话人在做什么？</p>
        </div>
        <button class="choice" type="button" data-gist="complain">在抱怨</button>
        <button class="choice" type="button" data-gist="recommend">在推荐</button>
        <div class="note">设计目的：先完成一次意义建构，建立「我至少听懂了一些」的锚点。</div>
      </section>

      <!-- STAGE 2 -->
      <section class="screen" id="s-fill">
        <div class="topbar">
          <button class="icon-btn" type="button" data-exit>←</button>
          <strong>分句盲填</strong>
          <span class="tiny muted">2/4</span>
        </div>
        <div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div>
        <div class="row between">
          <span class="tiny muted" id="unit-progress">单元 1/5</span>
          <span class="tiny muted">可无限重听 · 可 0.75×</span>
        </div>
        <div id="fill-unit" class="unit-card active"></div>
        <div class="row wrap">
          <button class="pill on" type="button" id="unit-play">▶ 播本句</button>
          <button class="pill" type="button" id="unit-slow">0.75×</button>
          <button class="linkish" type="button" id="unit-skip">跳过（记未解码）</button>
        </div>
        <div class="footer">
          <button class="cta" type="button" id="unit-next">提交本句</button>
        </div>
      </section>

      <!-- STAGE 3 -->
      <section class="screen" id="s-compare">
        <div class="topbar">
          <button class="icon-btn" type="button" data-exit>←</button>
          <strong>三行对照</strong>
          <span class="tiny muted">3/4</span>
        </div>
        <div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i></div>
        <div class="panel teal tiny">点音变弧线可听切片 · 听见自己漏掉了什么</div>
        <div id="compare-list" class="stack"></div>
        <div class="footer">
          <button class="cta" type="button" id="to-attr">进入归因确认</button>
        </div>
      </section>

      <!-- STAGE 4 -->
      <section class="screen" id="s-attr">
        <div class="topbar">
          <button class="icon-btn" type="button" data-exit>←</button>
          <strong>归因确认</strong>
          <span class="tiny muted">4/4</span>
        </div>
        <div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div>
        <div class="panel warn tiny">必须完成归因才算打卡。低置信度错误才会弹出（本原型演示全部条目）。</div>
        <div id="attr-list" class="stack"></div>
        <div class="footer">
          <button class="cta" type="button" id="finish-btn" disabled>完成诊断并打卡</button>
        </div>
      </section>

      <!-- RESULT -->
      <section class="screen" id="s-result">
        <div class="brand" style="text-align:center;margin-top:8px">今日诊断</div>
        <div class="panel" style="text-align:center">
          <div class="tiny muted">不是分数 · 是结论</div>
          <p id="diagnosis" style="margin:10px 0 0;font-family:var(--font-display);font-size:1.25rem;line-height:1.4"></p>
        </div>
        <div class="radar-wrap">
          <div class="radar-box">
            <div class="tiny muted">本次解码率</div>
            <div class="metric" id="decode-rate">—</div>
          </div>
          <div class="radar-box">
            <div class="tiny muted">听觉滞后（更新后）</div>
            <div class="metric" id="lag-after">0.32 <span>↓</span></div>
          </div>
        </div>
        <div class="panel">
          <div class="tiny muted">写入病灶画像</div>
          <div id="result-tags" class="row wrap" style="margin-top:8px"></div>
        </div>
        <div class="note">回听机制：约 4 周后会在不知情下复现本切片，对比解码率——那是唯一效果证据。</div>
        <div class="footer">
          <button class="cta" type="button" data-home>回到首页</button>
          <button class="cta secondary" type="button" id="replay-clip">再听一遍切片</button>
        </div>
      </section>

      <nav class="nav show" id="nav">
        <span class="on">今日</span>
        <span>病灶</span>
        <span>我的</span>
      </nav>

      <div class="tip-pop" id="tip-pop">
        <div class="tiny" style="opacity:.7;margin-bottom:4px" id="tip-code">CTR · 缩合</div>
        <div id="tip-text" style="line-height:1.45"></div>
        <div class="row between" style="margin-top:10px">
          <button class="pill on" type="button" id="tip-play">▶ 听切片</button>
          <button class="linkish" type="button" id="tip-close" style="color:#d7d2c8">关闭</button>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function () {
      // Sample clip: commuting complaint with CTR / WKF / ELI / LNK / HDR
      // Production forbids TTS; prototype uses speechSynthesis for interactivity.
      const CLIP = {
        id: 'commute-shoulda',
        level: 'L2',
        topic: '#通勤',
        entity: 'subway',
        fullText:
          "I should have left earlier this morning. I was gonna take the subway but there were too many people packed in. I couldn't even get through the doors for a bit. Next time I'll leave before eight.",
        gistAnswer: 'complain',
        units: [
          {
            id: 'u1',
            text: 'I should have left earlier this morning.',
            audio: 'I should have left earlier this morning.',
            blanks: [
              { id: 'b1', answer: 'should have', orth: 'should have', phon: "ˈʃʊdə(v)", tags: ['CTR'], tip: 'should have 在语流里常缩成 /ˈʃʊdəv/，have 几乎听不见。', scoreHint: 'CTR' }
            ],
            skeleton: ['I', { blank: 'b1' }, 'left', 'earlier', 'this', 'morning.']
          },
          {
            id: 'u2',
            text: 'I was gonna take the subway',
            audio: 'I was gonna take the subway',
            blanks: [
              { id: 'b2', answer: 'gonna', orth: 'going to / gonna', phon: 'ˈɡɒnə', tags: ['CTR', 'WKF'], tip: 'going to → gonna：缩合 + 弱读合体，不要等完整 going。', scoreHint: 'CTR' }
            ],
            skeleton: ['I', 'was', { blank: 'b2' }, 'take', 'the', 'subway']
          },
          {
            id: 'u3',
            text: 'but there were too many people packed in.',
            audio: 'but there were too many people packed in.',
            blanks: [
              { id: 'b3', answer: 'were', orth: 'were', phon: 'wə', tags: ['WKF'], tip: 'were 弱读成 /wə/，几乎贴在 there 后面。', scoreHint: 'WKF' },
              { id: 'b4', answer: 'packed in', orth: 'packed in', phon: 'pækt‿ɪn', tags: ['LNK', 'UNR'], tip: 'packed 词尾失爆，与 in 连读，听成 pack-tin 很正常。', scoreHint: 'LNK' }
            ],
            skeleton: ['but', 'there', { blank: 'b3' }, 'too', 'many', 'people', { blank: 'b4' }, '.']
          },
          {
            id: 'u4',
            text: "I couldn't even get through the doors for a bit.",
            audio: "I couldn't even get through the doors for a bit.",
            blanks: [
              { id: 'b5', answer: 'for', orth: 'for', phon: 'fə', tags: ['WKF'], tip: 'for 弱读 /fə/，不要等完整 for。', scoreHint: 'WKF' },
              { id: 'b6', answer: 'a bit', orth: 'a bit', phon: 'ə bɪt', tags: ['WKF'], tip: 'a 弱成 /ə/，重心在 bit。', scoreHint: 'WKF' }
            ],
            skeleton: ['I', "couldn't", 'even', 'get', 'through', 'the', 'doors', { blank: 'b5' }, { blank: 'b6' }, '.']
          },
          {
            id: 'u5',
            text: "Next time I'll leave before eight.",
            audio: "Next time I'll leave before eight.",
            blanks: [
              { id: 'b7', answer: 'Next time', orth: 'Next time', phon: 'neks taɪm', tags: ['ELI'], tip: 'next 的 /t/ 常省略，听成 neks time。', scoreHint: 'ELI' }
            ],
            skeleton: [{ blank: 'b7' }, "I'll", 'leave', 'before', 'eight.']
          }
        ]
      };

      const TAG_META = {
        CTR: { name: '缩合', star: '★★★' },
        WKF: { name: '弱读', star: '★★★' },
        ELI: { name: '省略', star: '★★★' },
        LNK: { name: '连读', star: '★★☆' },
        UNR: { name: '失爆', star: '★★☆' },
        HDR: { name: '吞音', star: '★★★' },
        ASM: { name: '同化', star: '★★☆' },
        FLP: { name: '闪音', star: '★★☆' }
      };

      const state = {
        screen: 'home',
        unitIndex: 0,
        rate: 1,
        gistPlayed: false,
        gistCorrect: null,
        answers: {}, // blankId -> string
        skipped: {}, // unitId -> true
        replays: {}, // unitId -> count
        attrs: {}, // blankId -> PHONOLOGICAL | VOCAB | GRAMMAR | ATTENTION
        tipClip: '',
        checkedIn: false
      };

      const $ = (s, r = document) => r.querySelector(s);
      const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

      function stopSpeak() {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      }
      function pickVoice() {
        const vs = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
        return (
          vs.find((v) => /en-US/i.test(v.lang) && /Google|Samantha|Jenny|Aria/i.test(v.name)) ||
          vs.find((v) => /en-US/i.test(v.lang)) ||
          vs.find((v) => /^en/i.test(v.lang)) ||
          null
        );
      }
      function speak(text, rate, onend) {
        if (!window.speechSynthesis) { onend && onend(); return; }
        stopSpeak();
        const u = new SpeechSynthesisUtterance(text);
        const v = pickVoice();
        if (v) u.voice = v;
        u.lang = (v && v.lang) || 'en-US';
        u.rate = rate || 1;
        u.onend = () => onend && onend();
        u.onerror = () => onend && onend();
        window.speechSynthesis.speak(u);
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
      }

      function show(name) {
        state.screen = name;
        stopSpeak();
        $('#tip-pop').classList.remove('show');
        $$('.screen').forEach((el) => el.classList.remove('on'));
        const map = {
          home: 's-home',
          warm: 's-warm',
          gist: 's-gist',
          fill: 's-fill',
          compare: 's-compare',
          attr: 's-attr',
          result: 's-result'
        };
        $('#' + map[name]).classList.add('on');
        $('#nav').classList.toggle('show', name === 'home');
        if (name === 'fill') renderFill();
        if (name === 'compare') renderCompare();
        if (name === 'attr') renderAttr();
        if (name === 'result') renderResult();
      }

      function norm(s) {
        return String(s || '')
          .trim()
          .toLowerCase()
          .replace(/[’‘]/g, "'")
          .replace(/[^a-z0-9'\s]/g, '')
          .replace(/\s+/g, ' ');
      }

      function blankCorrect(b) {
        const input = norm(state.answers[b.id]);
        if (!input) return false;
        const answers = b.answer.split('/').map((x) => norm(x));
        // also accept orth variants
        if (b.orth) answers.push(...b.orth.split('/').map((x) => norm(x)));
        return answers.some((a) => a && (input === a || input.replace(/ /g, '') === a.replace(/ /g, '')));
      }

      function allBlanks() {
        return CLIP.units.flatMap((u) => u.blanks.map((b) => ({ ...b, unitId: u.id, unitText: u.text, unitAudio: u.audio })));
      }

      function failedBlanks() {
        return allBlanks().filter((b) => {
          if (state.skipped[b.unitId]) return true;
          return !blankCorrect(b);
        });
      }

      function guessErrorType(b) {
        const input = norm(state.answers[b.id]);
        const replays = state.replays[b.unitId] || 0;
        if ((!input || state.skipped[b.unitId]) && replays < 2) return 'ATTENTION';
        // morphology-ish
        if (input && /^(shoulda|should of|gona|gunna|packing|pack in)$/.test(input)) return 'PHONOLOGICAL';
        if (input && input !== norm(b.answer) && input.length > 0) {
          // near miss → phonological if tags exist
          if (b.tags && b.tags.length) return 'PHONOLOGICAL';
          return 'GRAMMAR';
        }
        if (!input) return 'PHONOLOGICAL';
        return 'PHONOLOGICAL';
      }

      function drawRadar() {
        const svg = $('#radar-svg');
        const vals = [0.61, 0.52, 0.39, 0.28, 0.33]; // CTR WKF ELI LNK UNR normalized fail
        const labels = ['CTR', 'WKF', 'ELI', 'LNK', 'UNR'];
        const cx = 60, cy = 62, r = 38;
        const n = vals.length;
        let poly = [];
        let axes = '';
        let labs = '';
        for (let i = 0; i < n; i++) {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
          const x = cx + Math.cos(ang) * r;
          const y = cy + Math.sin(ang) * r;
          axes += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(26,31,46,.15)" />`;
          const lx = cx + Math.cos(ang) * (r + 12);
          const ly = cy + Math.sin(ang) * (r + 12);
          labs += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="8" fill="rgba(26,31,46,.55)">${labels[i]}</text>`;
          const px = cx + Math.cos(ang) * r * vals[i];
          const py = cy + Math.sin(ang) * r * vals[i];
          poly.push(px + ',' + py);
        }
        svg.innerHTML =
          `<polygon points="${[0,1,2,3,4].map(i=>{const ang=-Math.PI/2+(i*2*Math.PI)/n;return (cx+Math.cos(ang)*r)+','+(cy+Math.sin(ang)*r)}).join(' ')}" fill="none" stroke="rgba(26,31,46,.12)" />` +
          axes +
          `<polygon points="${poly.join(' ')}" fill="rgba(15,107,107,.22)" stroke="#0f6b6b" stroke-width="1.5" />` +
          labs;
      }

      function renderFill() {
        const unit = CLIP.units[state.unitIndex];
        $('#unit-progress').textContent = '单元 ' + (state.unitIndex + 1) + '/' + CLIP.units.length;
        const box = $('#fill-unit');
        let html = '<div class="tiny muted">语调群 · 非标点切分</div><div class="skeleton">';
        unit.skeleton.forEach((tok) => {
          if (typeof tok === 'string') {
            html += tok + ' ';
          } else {
            const b = unit.blanks.find((x) => x.id === tok.blank);
            const val = state.answers[b.id] || '';
            html +=
              '<input type="text" data-blank="' +
              b.id +
              '" value="' +
              val.replace(/"/g, '&quot;') +
              '" placeholder="____" autocomplete="off" spellcheck="false" /> ';
          }
        });
        html += '</div>';
        box.innerHTML = html;
        $$('#fill-unit input').forEach((inp) => {
          inp.addEventListener('input', () => {
            state.answers[inp.dataset.blank] = inp.value;
          });
        });
        $$('.pill').forEach((p) => {
          if (p.id === 'unit-slow') p.classList.toggle('on', state.rate === 0.75);
          if (p.id === 'unit-play') p.classList.toggle('on', state.rate === 1);
        });
      }

      function renderCompare() {
        const list = $('#compare-list');
        list.innerHTML = CLIP.units
          .map((unit) => {
            const userParts = unit.skeleton
              .map((tok) => {
                if (typeof tok === 'string') return tok;
                const b = unit.blanks.find((x) => x.id === tok.blank);
                const raw = (state.answers[b.id] || '').trim();
                const ok = blankCorrect(b);
                if (state.skipped[unit.id] || !raw) {
                  return '<span class="diff-bad">___</span>';
                }
                return ok
                  ? '<span class="diff-ok">' + escapeHtml(raw) + '</span>'
                  : '<span class="diff-bad">' + escapeHtml(raw) + '</span>';
              })
              .join(' ');

            const orth = unit.text;
            const phon = unit.blanks
              .map((b) => {
                const tag = b.tags[0];
                const meta = TAG_META[tag] || { name: tag };
                return (
                  '<span class="arc" data-tip="' +
                  b.id +
                  '"><b>' +
                  escapeHtml(b.phon) +
                  '</b><small>' +
                  meta.name +
                  '</small></span>'
                );
              })
              .join(' · ');

            return (
              '<div class="tri">' +
              '<div class="tri-row"><div class="tri-label">你的输入</div><div>' +
              userParts +
              '</div></div>' +
              '<div class="tri-row"><div class="tri-label">正字法</div><div>' +
              escapeHtml(orth) +
              '</div></div>' +
              '<div class="tri-row"><div class="tri-label">音变层</div><div class="phon">' +
              phon +
              '</div></div>' +
              '<button class="pill" type="button" data-unit-audio="' +
              unit.id +
              '">▶ 听本句</button>' +
              '</div>'
            );
          })
          .join('');

        $$('[data-tip]').forEach((el) => {
          el.onclick = () => openTip(el.dataset.tip);
        });
        $$('[data-unit-audio]').forEach((el) => {
          el.onclick = () => {
            const u = CLIP.units.find((x) => x.id === el.dataset.unitAudio);
            speak(u.audio, 0.95);
          };
        });
      }

      function openTip(blankId) {
        const b = allBlanks().find((x) => x.id === blankId);
        if (!b) return;
        const tag = b.tags[0];
        const meta = TAG_META[tag] || { name: tag, star: '' };
        $('#tip-code').textContent = tag + ' · ' + meta.name + ' ' + (meta.star || '');
        $('#tip-text').textContent = b.tip;
        state.tipClip = b.answer;
        // Prefer a short phrase around the blank
        const unit = CLIP.units.find((u) => u.id === b.unitId);
        state.tipClip = unit ? unit.audio : b.answer;
        // Better: speak just the orth form slowly - use answer phrase
        state.tipClip = b.orth.split('/')[0];
        $('#tip-pop').classList.add('show');
      }

      function renderAttr() {
        const fails = failedBlanks();
        const list = $('#attr-list');
        if (!fails.length) {
          list.innerHTML =
            '<div class="panel teal">本次盲填全部命中。仍请快速确认——系统将把成功样本写入间隔队列（MVP 可略）。</div>';
          state.attrs = { _all: 'NONE' };
          $('#finish-btn').disabled = false;
          return;
        }
        list.innerHTML = fails
          .map((b) => {
            const guess = guessErrorType(b);
            const tag = (b.tags && b.tags[0]) || 'WKF';
            const meta = TAG_META[tag] || { name: tag };
            const sel = state.attrs[b.id] || '';
            return (
              '<div class="attr-card" data-attr-card="' +
              b.id +
              '">' +
              '<div class="tiny muted">失败点</div>' +
              '<div style="font-family:var(--font-display);font-size:1.05rem"><code>' +
              escapeHtml(b.orth) +
              '</code></div>' +
              '<div class="tiny muted">系统判断：<strong>音变型</strong>（' +
              tag +
              ' → ' +
              meta.name +
              '）· 预判 ' +
              guessLabel(guess) +
              '</div>' +
              '<div class="attr-btns">' +
              attrBtn(b.id, 'PHONOLOGICAL', '确认：音变型', sel) +
              attrBtn(b.id, 'VOCAB', '其实我不认识这个结构', sel) +
              attrBtn(b.id, 'ATTENTION', '我走神了', sel) +
              attrBtn(b.id, 'GRAMMAR', '语法预期错了（形态）', sel) +
              '</div></div>'
            );
          })
          .join('');

        $$('.attr-btns button').forEach((btn) => {
          btn.onclick = () => {
            const id = btn.dataset.for;
            const val = btn.dataset.val;
            state.attrs[id] = val;
            renderAttr();
            maybeEnableFinish();
          };
        });
        maybeEnableFinish();
      }

      function attrBtn(id, val, label, sel) {
        return (
          '<button type="button" class="' +
          (sel === val ? 'sel' : '') +
          '" data-for="' +
          id +
          '" data-val="' +
          val +
          '">' +
          label +
          '</button>'
        );
      }

      function guessLabel(g) {
        return (
          {
            PHONOLOGICAL: '音变型',
            VOCAB: '词汇型',
            GRAMMAR: '语法预期型',
            ATTENTION: '走神型'
          }[g] || g
        );
      }

      function maybeEnableFinish() {
        const fails = failedBlanks();
        const ok =
          !fails.length || fails.every((b) => state.attrs[b.id]);
        $('#finish-btn').disabled = !ok;
      }

      function renderResult() {
        const blanks = allBlanks();
        const ok = blanks.filter((b) => blankCorrect(b) && !state.skipped[b.unitId]).length;
        const rate = Math.round((ok / blanks.length) * 100);
        $('#decode-rate').innerHTML = rate + '%';
        const fails = failedBlanks();
        const tagCount = {};
        fails.forEach((b) => {
          (b.tags || []).forEach((t) => {
            tagCount[t] = (tagCount[t] || 0) + 1;
          });
        });
        const top = Object.keys(tagCount).sort((a, b) => tagCount[b] - tagCount[a])[0] || 'CTR';
        const meta = TAG_META[top];
        let diagnosis = '';
        if (rate >= 85) {
          diagnosis = '今日解码较稳。主要残留风险仍在「缩合/弱读」叠加上，保持 L2。';
        } else if (fails.some((b) => state.attrs[b.id] === 'ATTENTION')) {
          diagnosis = '有走神型失败，未计入病灶主统计。建议保持单次 3 分钟，勿叠加分心。';
        } else {
          diagnosis =
            '你在「' +
            (fails[0] ? fails[0].orth : top) +
            '」处失败，主病灶偏 **' +
            meta.name +
            '（' +
            top +
            '）**。已推入该类型强化队列。';
        }
        $('#diagnosis').innerHTML = diagnosis.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        $('#result-tags').innerHTML = Object.keys(tagCount)
          .map((t) => '<span class="chip tag">' + t + ' · ' + TAG_META[t].name + ' +' + tagCount[t] + '</span>')
          .join('') || '<span class="chip hash">本次无新增病灶</span>';
        state.checkedIn = true;
        $('#lag-after').innerHTML = (rate >= 70 ? '0.31' : '0.33') + ' <span>↓</span>';
      }

      function escapeHtml(s) {
        return String(s)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      // Events
      $('#start-btn').onclick = () => {
        state.unitIndex = 0;
        state.rate = 1;
        state.gistPlayed = false;
        state.gistCorrect = null;
        state.answers = {};
        state.skipped = {};
        state.replays = {};
        state.attrs = {};
        show('warm');
      };
      $$('[data-home]').forEach((b) => (b.onclick = () => show('home')));
      $$('[data-exit]').forEach((b) => {
        b.onclick = () => {
          if (confirm('离开将不记打卡（须完成盲填+归因）。确定返回首页？')) show('home');
        };
      });
      $('#to-gist').onclick = () => show('gist');

      $('#gist-play').onclick = () => {
        if (state.gistPlayed) return;
        state.gistPlayed = true;
        $('#gist-play').disabled = true;
        $('#gist-play').textContent = '已播放';
        $('#gist-wave').classList.add('live');
        $('#gist-wave-t').textContent = '播放中…';
        speak(CLIP.fullText, 1.0, () => {
          $('#gist-wave').classList.remove('live');
          $('#gist-wave-t').textContent = '播放结束 · 请作答';
        });
      };

      $$('[data-gist]').forEach((btn) => {
        btn.onclick = () => {
          if (!state.gistPlayed) {
            alert('请先完整听一遍（无字幕）。');
            return;
          }
          state.gistCorrect = btn.dataset.gist === CLIP.gistAnswer;
          show('fill');
        };
      });

      $('#unit-play').onclick = () => {
        const u = CLIP.units[state.unitIndex];
        state.rate = 1;
        state.replays[u.id] = (state.replays[u.id] || 0) + 1;
        renderFill();
        speak(u.audio, 1);
      };
      $('#unit-slow').onclick = () => {
        const u = CLIP.units[state.unitIndex];
        state.rate = 0.75;
        state.replays[u.id] = (state.replays[u.id] || 0) + 1;
        renderFill();
        // Note: speechSynthesis rate approximates time-stretch; production must use real time-stretch.
        speak(u.audio, 0.75);
      };
      $('#unit-skip').onclick = () => {
        const u = CLIP.units[state.unitIndex];
        state.skipped[u.id] = true;
        u.blanks.forEach((b) => {
          if (!state.answers[b.id]) state.answers[b.id] = '';
        });
        advanceUnit();
      };
      $('#unit-next').onclick = () => {
        const u = CLIP.units[state.unitIndex];
        // capture inputs
        $$('#fill-unit input').forEach((inp) => {
          state.answers[inp.dataset.blank] = inp.value;
        });
        advanceUnit();
      };

      function advanceUnit() {
        if (state.unitIndex >= CLIP.units.length - 1) {
          show('compare');
          return;
        }
        state.unitIndex += 1;
        state.rate = 1;
        renderFill();
      }

      $('#to-attr').onclick = () => show('attr');
      $('#finish-btn').onclick = () => show('result');
      $('#tip-close').onclick = () => $('#tip-pop').classList.remove('show');
      $('#tip-play').onclick = () => speak(state.tipClip, 0.7);
      $('#replay-clip').onclick = () => speak(CLIP.fullText, 0.95);

      drawRadar();
    })();
  </script>
</body>
</html>
