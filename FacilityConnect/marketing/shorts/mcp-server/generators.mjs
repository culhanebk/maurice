/**
 * HTML generators for each short template version.
 * Each function takes a vars object (keyed by variable name) and returns complete HTML.
 */

// ── Shared helpers ──────────────────────────────────────────────────
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SHARED_HEAD = `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;700;800&display=swap" rel="stylesheet">`;

const CSS_VARS = `  :root {
    --primary: #3300ca;
    --primary-container: #4C33E1;
    --surface: #fbf9f8;
    --surface-low: #f5f3f3;
    --surface-lowest: #ffffff;
    --surface-high: #edeaea;
    --on-surface: #1b1c1c;
    --on-primary: #ffffff;
    --primary-fixed-dim: #c4b5fd;
    --accent-glow: rgba(76, 51, 225, 0.35);
  }`;

const CSS_RESET = `  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; height: 100%; }
  body {
    background: #0a0a0f;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Manrope', sans-serif; overflow: hidden;
  }`;

const CSS_CANVAS = `  .canvas {
    width: 1080px; height: 1920px;
    position: absolute; top: 50%; left: 50%;
    overflow: hidden; background: var(--on-surface);
    transform-origin: center center;
    transform: translate(-50%, -50%) scale(var(--canvas-scale, 0.5));
  }`;

const FIT_SCRIPT = `<script>
  function fitCanvas() {
    const s = Math.min(innerWidth / 1080, innerHeight / 1920) * 0.95;
    document.querySelector('.canvas').style.setProperty('--canvas-scale', s);
  }
  fitCanvas();
  addEventListener('resize', fitCanvas);
</script>`;

const BRAND_BAR = `    <div class="brand-bar">
      <div class="brand-logo">
        <div class="logo-text">Facility<span>Connect</span></div>
      </div>
      <div class="brand-tag">by Basesite</div>
    </div>`;

const CTA_ARROW = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

const FEATURE_ICONS = [
  `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
];

// ── V1: Hero Stats ──────────────────────────────────────────────────
export function generateV1(v) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${SHARED_HEAD}
<title>FacilityConnect Short</title>
<style>
${CSS_VARS}
${CSS_RESET}
${CSS_CANVAS}

  .bg-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(76,51,225,0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(76,51,225,0.06) 1px, transparent 1px);
    background-size: 60px 60px;
    animation: gridDrift 20s linear infinite;
  }
  @keyframes gridDrift { 0% { transform: translate(0,0); } 100% { transform: translate(60px,60px); } }

  .bg-gradient-orb { position: absolute; border-radius: 50%; filter: blur(120px); opacity: 0; animation: orbPulse 6s ease-in-out infinite; }
  .orb-1 { width: 700px; height: 700px; top: -100px; left: -200px; background: radial-gradient(circle, var(--primary) 0%, transparent 70%); }
  .orb-2 { width: 500px; height: 500px; bottom: 200px; right: -150px; background: radial-gradient(circle, var(--primary-container) 0%, transparent 70%); animation-delay: 3s; }
  .orb-3 { width: 400px; height: 400px; top: 50%; left: 50%; transform: translate(-50%, -50%); background: radial-gradient(circle, #7c3aed 0%, transparent 70%); animation-delay: 1.5s; }
  @keyframes orbPulse { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.15); } }
  .orb-3 { animation-name: orbPulseCenter; }
  @keyframes orbPulseCenter { 0%, 100% { opacity: 0.3; transform: translate(-50%,-50%) scale(1); } 50% { opacity: 0.55; transform: translate(-50%,-50%) scale(1.2); } }

  .noise { position: absolute; inset: 0; opacity: 0.035; pointer-events: none;
    background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  .content-flow { position: relative; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; padding: 80px 70px; height: 100%; }

  .brand-bar { display: flex; align-items: center; justify-content: space-between; opacity: 0; animation: fadeSlideDown 0.8s ease-out 0.3s forwards; }
  .brand-logo { display: flex; align-items: center; gap: 16px; }
  .logo-text { font-size: 42px; font-weight: 800; color: var(--surface); letter-spacing: -0.02em; }
  .logo-text span { color: var(--primary-fixed-dim); }
  .brand-tag { font-size: 18px; font-weight: 500; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; text-transform: uppercase; }

  .hero-eyebrow { display: inline-flex; align-items: center; gap: 12px; padding: 12px 24px; background: rgba(76,51,225,0.15); backdrop-filter: blur(20px); border-radius: 100px; font-size: 20px; font-weight: 600; color: var(--primary-fixed-dim); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 48px; opacity: 0; animation: fadeSlideUp 0.7s ease-out 0.6s forwards; }
  .eyebrow-dot { width: 10px; height: 10px; background: var(--primary-container); border-radius: 50%; animation: dotPulse 2s ease-in-out infinite; }
  @keyframes dotPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.7); } }

  .hero-headline { font-size: 108px; font-weight: 800; line-height: 0.95; letter-spacing: -0.04em; color: var(--surface); margin-bottom: 50px; }
  .hero-headline .line { display: block; opacity: 0; transform: translateY(60px); }
  .hero-headline .line:nth-child(1) { animation: headlineReveal 0.9s cubic-bezier(0.16,1,0.3,1) 0.9s forwards; }
  .hero-headline .line:nth-child(2) { animation: headlineReveal 0.9s cubic-bezier(0.16,1,0.3,1) 1.1s forwards; }
  .hero-headline .line:nth-child(3) { animation: headlineReveal 0.9s cubic-bezier(0.16,1,0.3,1) 1.3s forwards; }
  .hero-headline .accent { background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  @keyframes headlineReveal { to { opacity: 1; transform: translateY(0); } }

  .hero-sub { font-size: 32px; font-weight: 400; color: rgba(255,255,255,0.55); line-height: 1.5; max-width: 780px; opacity: 0; animation: fadeSlideUp 0.8s ease-out 1.6s forwards; }

  .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .stat-card { background: rgba(255,255,255,0.04); backdrop-filter: blur(24px); border-radius: 24px; padding: 44px 40px; position: relative; overflow: hidden; opacity: 0; transform: translateY(40px) scale(0.96); }
  .stat-card::before { content: ''; position: absolute; inset: 0; border-radius: 24px; border: 1px solid rgba(255,255,255,0.06); pointer-events: none; }
  .stat-card:nth-child(1) { animation: cardReveal 0.8s cubic-bezier(0.16,1,0.3,1) 1.8s forwards; }
  .stat-card:nth-child(2) { animation: cardReveal 0.8s cubic-bezier(0.16,1,0.3,1) 2.0s forwards; }
  .stat-card:nth-child(3) { animation: cardReveal 0.8s cubic-bezier(0.16,1,0.3,1) 2.2s forwards; }
  .stat-card:nth-child(4) { animation: cardReveal 0.8s cubic-bezier(0.16,1,0.3,1) 2.4s forwards; }
  @keyframes cardReveal { to { opacity: 1; transform: translateY(0) scale(1); } }
  .stat-number { font-size: 72px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; margin-bottom: 12px; background: linear-gradient(135deg, var(--surface) 40%, var(--primary-fixed-dim)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .stat-label { font-size: 22px; font-weight: 500; color: rgba(255,255,255,0.45); letter-spacing: 0.01em; }
  .stat-card .glow-accent { position: absolute; width: 160px; height: 160px; border-radius: 50%; filter: blur(60px); opacity: 0.25; top: -40px; right: -40px; background: var(--primary); }

  .feature-strip { display: flex; flex-direction: column; gap: 20px; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.6s forwards; }
  .feature-item { display: flex; align-items: center; gap: 24px; padding: 28px 36px; background: rgba(255,255,255,0.03); backdrop-filter: blur(16px); border-radius: 18px; position: relative; }
  .feature-item::before { content: ''; position: absolute; inset: 0; border-radius: 18px; border: 1px solid rgba(255,255,255,0.04); pointer-events: none; }
  .feature-icon { width: 56px; height: 56px; min-width: 56px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 14px; display: flex; align-items: center; justify-content: center; }
  .feature-icon svg { width: 28px; height: 28px; }
  .feature-text { font-size: 26px; font-weight: 600; color: var(--surface); letter-spacing: -0.01em; }

  .cta-area { text-align: center; opacity: 0; animation: fadeSlideUp 0.8s ease-out 3.0s forwards; }
  .cta-button { display: inline-flex; align-items: center; gap: 16px; padding: 28px 64px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 100px; font-size: 28px; font-weight: 700; color: var(--on-primary); letter-spacing: -0.01em; text-decoration: none; box-shadow: 0 0 80px var(--accent-glow), 0 20px 60px rgba(0,0,0,0.3); position: relative; overflow: hidden; }
  .cta-button::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%); animation: shimmer 3s ease-in-out infinite; }
  @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
  .cta-url { margin-top: 28px; font-size: 24px; font-weight: 500; color: rgba(255,255,255,0.35); letter-spacing: 0.05em; }

  .deco-line { position: absolute; z-index: 5; background: linear-gradient(180deg, transparent, var(--primary-container), transparent); opacity: 0.08; }
  .deco-line-1 { width: 1px; height: 600px; top: 200px; left: 320px; animation: lineGrow 1.5s ease-out 0.5s both; }
  .deco-line-2 { width: 1px; height: 400px; top: 500px; right: 250px; animation: lineGrow 1.5s ease-out 0.8s both; }
  @keyframes lineGrow { from { transform: scaleY(0); opacity: 0; } to { transform: scaleY(1); opacity: 0.08; } }

  .particle { position: absolute; width: 4px; height: 4px; background: var(--primary-fixed-dim); border-radius: 50%; opacity: 0; z-index: 6; animation: particleFloat 8s ease-in-out infinite; }
  .particle:nth-child(1) { top: 15%; left: 10%; animation-delay: 0s; }
  .particle:nth-child(2) { top: 40%; right: 8%; animation-delay: 2s; }
  .particle:nth-child(3) { top: 65%; left: 25%; animation-delay: 4s; }
  .particle:nth-child(4) { bottom: 25%; right: 20%; animation-delay: 1s; }
  .particle:nth-child(5) { top: 30%; left: 60%; animation-delay: 3s; }
  .particle:nth-child(6) { bottom: 40%; left: 15%; animation-delay: 5s; }
  @keyframes particleFloat { 0%, 100% { opacity: 0; transform: translateY(0) scale(1); } 20% { opacity: 0.6; } 50% { opacity: 0.4; transform: translateY(-40px) scale(1.5); } 80% { opacity: 0.6; } }

  @keyframes fadeSlideDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="canvas">
  <div class="bg-grid"></div>
  <div class="bg-gradient-orb orb-1"></div>
  <div class="bg-gradient-orb orb-2"></div>
  <div class="bg-gradient-orb orb-3"></div>
  <div class="noise"></div>
  <div class="deco-line deco-line-1"></div>
  <div class="deco-line deco-line-2"></div>
  <div class="particle"></div><div class="particle"></div><div class="particle"></div>
  <div class="particle"></div><div class="particle"></div><div class="particle"></div>

  <div class="content-flow">
${BRAND_BAR}

    <div class="hero">
      <div class="hero-eyebrow">
        <span class="eyebrow-dot"></span>
        ${esc(v.eyebrow_text)}
      </div>
      <h1 class="hero-headline">
        <span class="line">${esc(v.headline_line_1)}</span>
        <span class="line"><span class="accent">${esc(v.headline_line_2)}</span></span>
        <span class="line">${esc(v.headline_line_3)}</span>
      </h1>
      <p class="hero-sub">${esc(v.sub_headline)}</p>
    </div>

    <div class="stats">
      <div class="stat-card"><div class="glow-accent"></div><div class="stat-number">${esc(v.stat_1_number)}</div><div class="stat-label">${esc(v.stat_1_label)}</div></div>
      <div class="stat-card"><div class="glow-accent"></div><div class="stat-number">${esc(v.stat_2_number)}</div><div class="stat-label">${esc(v.stat_2_label)}</div></div>
      <div class="stat-card"><div class="glow-accent"></div><div class="stat-number">${esc(v.stat_3_number)}</div><div class="stat-label">${esc(v.stat_3_label)}</div></div>
      <div class="stat-card"><div class="glow-accent"></div><div class="stat-number">${esc(v.stat_4_number)}</div><div class="stat-label">${esc(v.stat_4_label)}</div></div>
    </div>

    <div class="feature-strip">
      <div class="feature-item"><div class="feature-icon">${FEATURE_ICONS[0]}</div><span class="feature-text">${esc(v.feature_1)}</span></div>
      <div class="feature-item"><div class="feature-icon">${FEATURE_ICONS[1]}</div><span class="feature-text">${esc(v.feature_2)}</span></div>
      <div class="feature-item"><div class="feature-icon">${FEATURE_ICONS[2]}</div><span class="feature-text">${esc(v.feature_3)}</span></div>
    </div>

    <div class="cta-area">
      <a class="cta-button" href="#">${esc(v.cta_text)} ${CTA_ARROW}</a>
      <div class="cta-url">${esc(v.cta_url)}</div>
    </div>
  </div>
</div>
${FIT_SCRIPT}
</body>
</html>`;
}

// ── V2: Problem / Solution ──────────────────────────────────────────
export function generateV2(v) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${SHARED_HEAD}
<title>FacilityConnect Short — Problem/Solution</title>
<style>
${CSS_VARS}
  --danger: #e53935;
  --danger-dim: rgba(229, 57, 53, 0.15);
  --success: #43a047;
  --success-dim: rgba(67, 160, 71, 0.12);
${CSS_RESET}
${CSS_CANVAS}

  .bg-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(76,51,225,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(76,51,225,0.05) 1px, transparent 1px); background-size: 60px 60px; animation: gridDrift 20s linear infinite; }
  @keyframes gridDrift { 0% { transform: translate(0,0); } 100% { transform: translate(60px,60px); } }
  .bg-orb { position: absolute; border-radius: 50%; filter: blur(140px); animation: orbPulse 7s ease-in-out infinite; }
  .orb-1 { width: 600px; height: 600px; top: 60%; left: -100px; background: var(--primary); opacity: 0.3; }
  .orb-2 { width: 500px; height: 500px; bottom: -100px; right: -100px; background: var(--primary-container); opacity: 0.25; animation-delay: 3s; }
  @keyframes orbPulse { 0%, 100% { opacity: 0.25; transform: scale(1); } 50% { opacity: 0.45; transform: scale(1.1); } }
  .noise { position: absolute; inset: 0; opacity: 0.03; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

  .content-flow { position: relative; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; padding: 80px 70px; height: 100%; }
  .brand-bar { display: flex; align-items: center; justify-content: space-between; opacity: 0; animation: fadeIn 0.6s ease-out 0.2s forwards; }
  .brand-logo { display: flex; align-items: center; gap: 16px; }
  .logo-text { font-size: 42px; font-weight: 800; color: var(--surface); letter-spacing: -0.02em; }
  .logo-text span { color: var(--primary-fixed-dim); }
  .brand-tag { font-size: 18px; font-weight: 500; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; text-transform: uppercase; }

  .provocation { text-align: center; }
  .provocation-question { font-size: 82px; font-weight: 800; line-height: 1.0; letter-spacing: -0.03em; color: var(--surface); opacity: 0; animation: scaleReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.5s forwards; }
  .provocation-question .red { color: var(--danger); }
  @keyframes scaleReveal { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }

  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  .split-panel { border-radius: 28px; padding: 48px 36px; opacity: 0; transform: translateY(40px); position: relative; }
  .split-old { background: var(--danger-dim); backdrop-filter: blur(20px); animation: panelReveal 0.8s cubic-bezier(0.16,1,0.3,1) 1.2s forwards; }
  .split-old::before { content: ''; position: absolute; inset: 0; border-radius: 28px; border: 1px solid rgba(229,57,53,0.12); pointer-events: none; }
  .split-new { background: var(--success-dim); backdrop-filter: blur(20px); animation: panelReveal 0.8s cubic-bezier(0.16,1,0.3,1) 1.5s forwards; }
  .split-new::before { content: ''; position: absolute; inset: 0; border-radius: 28px; border: 1px solid rgba(67,160,71,0.12); pointer-events: none; }
  @keyframes panelReveal { to { opacity: 1; transform: translateY(0); } }
  .panel-badge { display: inline-block; padding: 8px 20px; border-radius: 100px; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 32px; }
  .split-old .panel-badge { background: rgba(229,57,53,0.2); color: var(--danger); }
  .split-new .panel-badge { background: rgba(67,160,71,0.18); color: var(--success); }
  .panel-list { list-style: none; display: flex; flex-direction: column; gap: 24px; }
  .panel-list li { display: flex; align-items: flex-start; gap: 16px; font-size: 26px; font-weight: 500; color: rgba(255,255,255,0.7); line-height: 1.35; }
  .panel-list .icon { min-width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; margin-top: 2px; }
  .split-old .icon { background: rgba(229,57,53,0.2); color: var(--danger); }
  .split-new .icon { background: rgba(67,160,71,0.18); color: var(--success); }

  .answer-block { text-align: center; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.0s forwards; }
  .answer-headline { font-size: 64px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 24px; }
  .answer-headline .gradient { background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .answer-headline .white { color: var(--surface); }
  .cta-button { display: inline-flex; align-items: center; gap: 16px; padding: 26px 60px; margin-top: 16px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 100px; font-size: 28px; font-weight: 700; color: var(--on-primary); text-decoration: none; box-shadow: 0 0 80px var(--accent-glow), 0 20px 60px rgba(0,0,0,0.3); position: relative; overflow: hidden; }
  .cta-button::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%); animation: shimmer 3s ease-in-out infinite; }
  @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
  .cta-url { margin-top: 24px; font-size: 22px; font-weight: 500; color: rgba(255,255,255,0.3); letter-spacing: 0.05em; }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="canvas">
  <div class="bg-grid"></div>
  <div class="bg-orb orb-1"></div>
  <div class="bg-orb orb-2"></div>
  <div class="noise"></div>

  <div class="content-flow">
${BRAND_BAR}

    <div class="provocation">
      <h1 class="provocation-question">${esc(v.provocation_text)} <span class="red">${esc(v.provocation_highlight)}</span></h1>
    </div>

    <div class="split">
      <div class="split-panel split-old">
        <div class="panel-badge">Before</div>
        <ul class="panel-list">
          <li><span class="icon">✕</span> ${esc(v.before_1)}</li>
          <li><span class="icon">✕</span> ${esc(v.before_2)}</li>
          <li><span class="icon">✕</span> ${esc(v.before_3)}</li>
          <li><span class="icon">✕</span> ${esc(v.before_4)}</li>
        </ul>
      </div>
      <div class="split-panel split-new">
        <div class="panel-badge">After</div>
        <ul class="panel-list">
          <li><span class="icon">✓</span> ${esc(v.after_1)}</li>
          <li><span class="icon">✓</span> ${esc(v.after_2)}</li>
          <li><span class="icon">✓</span> ${esc(v.after_3)}</li>
          <li><span class="icon">✓</span> ${esc(v.after_4)}</li>
        </ul>
      </div>
    </div>

    <div class="answer-block">
      <h2 class="answer-headline">
        <span class="white">${esc(v.answer_white)}</span> <span class="gradient">${esc(v.answer_gradient)}</span>
      </h2>
      <a class="cta-button" href="#">${esc(v.cta_text)} ${CTA_ARROW}</a>
      <div class="cta-url">${esc(v.cta_url)}</div>
    </div>
  </div>
</div>
${FIT_SCRIPT}
</body>
</html>`;
}

// ── V3: Big Number ──────────────────────────────────────────────────
export function generateV3(v) {
  const target = parseInt(v.big_number, 10) || 707;
  return `<!DOCTYPE html>
<html lang="en">
<head>
${SHARED_HEAD}
<title>FacilityConnect Short — Big Number</title>
<style>
${CSS_VARS}
${CSS_RESET}
${CSS_CANVAS}

  .bg-radial { position: absolute; top: 50%; left: 50%; width: 1200px; height: 1200px; transform: translate(-50%, -55%); border-radius: 50%; background: radial-gradient(circle, rgba(76,51,225,0.18) 0%, transparent 70%); animation: radialPulse 5s ease-in-out infinite; }
  @keyframes radialPulse { 0%, 100% { transform: translate(-50%,-55%) scale(1); opacity: 0.8; } 50% { transform: translate(-50%,-55%) scale(1.15); opacity: 1; } }
  .ring { position: absolute; top: 50%; left: 50%; border-radius: 50%; border: 1px solid rgba(76,51,225,0.08); transform: translate(-50%, -55%); }
  .ring-1 { width: 400px; height: 400px; animation: ringPulse 4s ease-in-out infinite 0s; }
  .ring-2 { width: 650px; height: 650px; animation: ringPulse 4s ease-in-out infinite 0.5s; }
  .ring-3 { width: 900px; height: 900px; animation: ringPulse 4s ease-in-out infinite 1.0s; }
  .ring-4 { width: 1150px; height: 1150px; animation: ringPulse 4s ease-in-out infinite 1.5s; }
  @keyframes ringPulse { 0%, 100% { opacity: 0.3; transform: translate(-50%,-55%) scale(1); } 50% { opacity: 0.7; transform: translate(-50%,-55%) scale(1.03); } }
  .noise { position: absolute; inset: 0; opacity: 0.03; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

  .content-flow { position: relative; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; align-items: center; padding: 80px 70px; height: 100%; text-align: center; }
  .brand-bar { display: flex; align-items: center; justify-content: space-between; width: 100%; opacity: 0; animation: fadeIn 0.6s ease-out 0.2s forwards; }
  .brand-logo { display: flex; align-items: center; gap: 16px; }
  .logo-text { font-size: 42px; font-weight: 800; color: var(--surface); letter-spacing: -0.02em; }
  .logo-text span { color: var(--primary-fixed-dim); }
  .brand-tag { font-size: 18px; font-weight: 500; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; text-transform: uppercase; }

  .big-number-section { display: flex; flex-direction: column; align-items: center; gap: 16px; }
  .big-number { font-size: 220px; font-weight: 800; line-height: 0.85; letter-spacing: -0.05em; background: linear-gradient(180deg, var(--surface) 30%, var(--primary-fixed-dim) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; opacity: 0; animation: numberReveal 1.2s cubic-bezier(0.16,1,0.3,1) 0.6s forwards; }
  @keyframes numberReveal { from { opacity: 0; transform: scale(0.6) translateY(40px); filter: blur(10px); } to { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); } }
  .big-label { font-size: 42px; font-weight: 700; color: var(--surface); letter-spacing: -0.02em; opacity: 0; animation: fadeSlideUp 0.8s ease-out 1.4s forwards; }
  .big-sublabel { font-size: 30px; font-weight: 400; color: rgba(255,255,255,0.45); line-height: 1.5; max-width: 700px; opacity: 0; animation: fadeSlideUp 0.8s ease-out 1.7s forwards; }

  .mini-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 28px; width: 100%; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.0s forwards; }
  .mini-stat { background: rgba(255,255,255,0.04); backdrop-filter: blur(20px); border-radius: 28px; padding: 56px 32px; position: relative; text-align: center; }
  .mini-stat::before { content: ''; position: absolute; inset: 0; border-radius: 28px; border: 1px solid rgba(255,255,255,0.06); pointer-events: none; }
  .mini-stat-num { font-size: 96px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; margin-bottom: 16px; background: linear-gradient(135deg, var(--surface) 40%, var(--primary-fixed-dim)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .mini-stat-label { font-size: 28px; font-weight: 600; color: rgba(255,255,255,0.5); }

  .capabilities { display: flex; flex-direction: column; gap: 24px; width: 100%; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.3s forwards; }
  .cap-item { display: flex; align-items: center; gap: 32px; padding: 40px 44px; background: rgba(255,255,255,0.03); backdrop-filter: blur(16px); border-radius: 24px; position: relative; }
  .cap-item::before { content: ''; position: absolute; inset: 0; border-radius: 24px; border: 1px solid rgba(255,255,255,0.04); pointer-events: none; }
  .cap-icon { width: 72px; height: 72px; min-width: 72px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 18px; display: flex; align-items: center; justify-content: center; }
  .cap-icon svg { width: 36px; height: 36px; }
  .cap-text { font-size: 34px; font-weight: 700; color: var(--surface); letter-spacing: -0.02em; }
  .cap-desc { font-size: 24px; font-weight: 400; color: rgba(255,255,255,0.45); margin-top: 6px; }

  .value-prop { text-align: center; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.6s forwards; }
  .value-prop-text { font-size: 52px; font-weight: 800; color: var(--surface); letter-spacing: -0.03em; line-height: 1.2; }
  .value-prop-text .gradient { background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

  .cta-area { opacity: 0; animation: fadeSlideUp 0.8s ease-out 3.0s forwards; }
  .cta-button { display: inline-flex; align-items: center; gap: 16px; padding: 26px 60px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 100px; font-size: 28px; font-weight: 700; color: var(--on-primary); text-decoration: none; box-shadow: 0 0 80px var(--accent-glow), 0 20px 60px rgba(0,0,0,0.3); position: relative; overflow: hidden; }
  .cta-button::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%); animation: shimmer 3s ease-in-out infinite; }
  @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
  .cta-url { margin-top: 20px; font-size: 22px; font-weight: 500; color: rgba(255,255,255,0.3); letter-spacing: 0.05em; }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="canvas">
  <div class="bg-radial"></div>
  <div class="ring ring-1"></div><div class="ring ring-2"></div>
  <div class="ring ring-3"></div><div class="ring ring-4"></div>
  <div class="noise"></div>

  <div class="content-flow">
${BRAND_BAR}

    <div class="big-number-section">
      <div class="big-number" id="counter">0</div>
      <div class="big-label">${esc(v.big_label)}</div>
      <div class="big-sublabel">${esc(v.big_sublabel)}</div>
    </div>

    <div class="mini-stats">
      <div class="mini-stat"><div class="mini-stat-num">${esc(v.mini_stat_1_number)}</div><div class="mini-stat-label">${esc(v.mini_stat_1_label)}</div></div>
      <div class="mini-stat"><div class="mini-stat-num">${esc(v.mini_stat_2_number)}</div><div class="mini-stat-label">${esc(v.mini_stat_2_label)}</div></div>
      <div class="mini-stat"><div class="mini-stat-num">${esc(v.mini_stat_3_number)}</div><div class="mini-stat-label">${esc(v.mini_stat_3_label)}</div></div>
    </div>

    <div class="capabilities">
      <div class="cap-item"><div class="cap-icon">${FEATURE_ICONS[0]}</div><div><div class="cap-text">${esc(v.cap_1_title)}</div><div class="cap-desc">${esc(v.cap_1_desc)}</div></div></div>
      <div class="cap-item"><div class="cap-icon">${FEATURE_ICONS[1]}</div><div><div class="cap-text">${esc(v.cap_2_title)}</div><div class="cap-desc">${esc(v.cap_2_desc)}</div></div></div>
      <div class="cap-item"><div class="cap-icon">${FEATURE_ICONS[2]}</div><div><div class="cap-text">${esc(v.cap_3_title)}</div><div class="cap-desc">${esc(v.cap_3_desc)}</div></div></div>
    </div>

    <div class="value-prop">
      <p class="value-prop-text">${esc(v.value_prop_prefix)} <span class="gradient">${esc(v.value_prop_gradient)}</span> ${esc(v.value_prop_suffix)}</p>
    </div>

    <div class="cta-area">
      <a class="cta-button" href="#">${esc(v.cta_text)} ${CTA_ARROW}</a>
      <div class="cta-url">${esc(v.cta_url)}</div>
    </div>
  </div>
</div>
${FIT_SCRIPT}
<script>
  setTimeout(() => {
    const el = document.getElementById('counter');
    const target = ${target};
    const duration = 2000;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(ease * target);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = '${target}';
    }
    requestAnimationFrame(tick);
  }, 600);
</script>
</body>
</html>`;
}

// ── V4: Testimonial ─────────────────────────────────────────────────
export function generateV4(v) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${SHARED_HEAD}
<title>FacilityConnect Short — Testimonial</title>
<style>
${CSS_VARS}
${CSS_RESET}
  body { background: #0a0a0f; font-family: 'Manrope', sans-serif; overflow: hidden; }
  .canvas { width: 1080px; height: 1920px; position: absolute; top: 50%; left: 50%; overflow: hidden; background: linear-gradient(170deg, #0f0e1a 0%, var(--on-surface) 40%, #0f0e1a 100%); transform-origin: center center; transform: translate(-50%, -50%) scale(var(--canvas-scale, 0.5)); }

  .bg-orb { position: absolute; border-radius: 50%; filter: blur(160px); }
  .orb-1 { width: 700px; height: 700px; top: 15%; left: -150px; background: var(--primary); opacity: 0.2; animation: orbDrift 8s ease-in-out infinite; }
  .orb-2 { width: 500px; height: 500px; bottom: 10%; right: -100px; background: #7c3aed; opacity: 0.15; animation: orbDrift 8s ease-in-out infinite 3s; }
  @keyframes orbDrift { 0%, 100% { transform: translateY(0); opacity: 0.15; } 50% { transform: translateY(-25px); opacity: 0.3; } }
  .noise { position: absolute; inset: 0; opacity: 0.03; pointer-events: none; background: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

  .content-flow { position: relative; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; padding: 80px 70px; height: 100%; }
  .brand-bar { display: flex; align-items: center; justify-content: space-between; opacity: 0; animation: fadeIn 0.6s ease-out 0.2s forwards; }
  .brand-logo { display: flex; align-items: center; gap: 16px; }
  .logo-text { font-size: 42px; font-weight: 800; color: var(--surface); letter-spacing: -0.02em; }
  .logo-text span { color: var(--primary-fixed-dim); }
  .brand-tag { font-size: 18px; font-weight: 500; color: rgba(255,255,255,0.4); letter-spacing: 0.15em; text-transform: uppercase; }

  .quote-open { font-size: 180px; font-weight: 800; line-height: 0.6; background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; opacity: 0; animation: fadeSlideDown 0.7s ease-out 0.5s forwards; }
  .quote-body { display: flex; flex-direction: column; gap: 56px; }
  .quote-text { font-size: 62px; font-weight: 700; line-height: 1.2; letter-spacing: -0.025em; color: var(--surface); opacity: 0; animation: fadeSlideUp 1s ease-out 0.8s forwards; }
  .quote-text .highlight { background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }

  .attribution { display: flex; align-items: center; gap: 28px; opacity: 0; animation: fadeSlideUp 0.7s ease-out 1.6s forwards; }
  .attr-avatar { width: 80px; height: 80px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; color: var(--on-primary); flex-shrink: 0; }
  .attr-name { font-size: 30px; font-weight: 700; color: var(--surface); }
  .attr-role { font-size: 24px; font-weight: 400; color: rgba(255,255,255,0.45); margin-top: 6px; }

  .impact-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.0s forwards; }
  .impact-card { background: rgba(255,255,255,0.04); backdrop-filter: blur(20px); border-radius: 24px; padding: 40px 32px; text-align: center; position: relative; }
  .impact-card::before { content: ''; position: absolute; inset: 0; border-radius: 24px; border: 1px solid rgba(255,255,255,0.06); pointer-events: none; }
  .impact-num { font-size: 64px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; margin-bottom: 10px; background: linear-gradient(135deg, var(--surface) 40%, var(--primary-fixed-dim)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .impact-label { font-size: 22px; font-weight: 500; color: rgba(255,255,255,0.45); }

  .cta-area { display: flex; flex-direction: column; align-items: center; gap: 20px; opacity: 0; animation: fadeSlideUp 0.8s ease-out 2.4s forwards; }
  .cta-tagline { font-size: 38px; font-weight: 700; color: var(--surface); letter-spacing: -0.02em; }
  .cta-tagline .gradient { background: linear-gradient(135deg, var(--primary-container), #a78bfa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .cta-button { display: inline-flex; align-items: center; gap: 16px; padding: 26px 60px; background: linear-gradient(135deg, var(--primary), var(--primary-container)); border-radius: 100px; font-size: 28px; font-weight: 700; color: var(--on-primary); text-decoration: none; box-shadow: 0 0 80px var(--accent-glow), 0 20px 60px rgba(0,0,0,0.3); position: relative; overflow: hidden; }
  .cta-button::after { content: ''; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%); animation: shimmer 3s ease-in-out infinite; }
  @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
  .cta-url { font-size: 22px; font-weight: 500; color: rgba(255,255,255,0.3); letter-spacing: 0.05em; }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeSlideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body>
<div class="canvas">
  <div class="bg-orb orb-1"></div>
  <div class="bg-orb orb-2"></div>
  <div class="noise"></div>

  <div class="content-flow">
${BRAND_BAR}

    <div class="quote-open">&ldquo;</div>

    <div class="quote-body">
      <p class="quote-text">
        ${esc(v.quote_before_highlight_1)} <span class="highlight">${esc(v.quote_highlight_1)}</span> ${esc(v.quote_between_highlights)} <span class="highlight">${esc(v.quote_highlight_2)}</span> ${esc(v.quote_after_highlight_2)}
      </p>
      <div class="attribution">
        <div class="attr-avatar">${esc(v.attr_initials)}</div>
        <div>
          <div class="attr-name">${esc(v.attr_name)}</div>
          <div class="attr-role">${esc(v.attr_role)}</div>
        </div>
      </div>
    </div>

    <div class="impact-stats">
      <div class="impact-card"><div class="impact-num">${esc(v.impact_1_number)}</div><div class="impact-label">${esc(v.impact_1_label)}</div></div>
      <div class="impact-card"><div class="impact-num">${esc(v.impact_2_number)}</div><div class="impact-label">${esc(v.impact_2_label)}</div></div>
      <div class="impact-card"><div class="impact-num">${esc(v.impact_3_number)}</div><div class="impact-label">${esc(v.impact_3_label)}</div></div>
      <div class="impact-card"><div class="impact-num">${esc(v.impact_4_number)}</div><div class="impact-label">${esc(v.impact_4_label)}</div></div>
    </div>

    <div class="cta-area">
      <div class="cta-tagline">${esc(v.cta_tagline_prefix)} <span class="gradient">${esc(v.cta_tagline_gradient)}</span></div>
      <a class="cta-button" href="#">${esc(v.cta_text)} ${CTA_ARROW}</a>
      <div class="cta-url">${esc(v.cta_url)}</div>
    </div>
  </div>
</div>
${FIT_SCRIPT}
</body>
</html>`;
}
