/**
 * Premium Cucumber HTML Report Generator
 * Generates a modern, glassmorphism-styled dashboard from Cucumber JSON
 */

import * as fs from 'fs';
import * as path from 'path';

interface StepResult {
  status: string;
  duration: number;
}

interface Step {
  keyword: string;
  name?: string;
  hidden?: boolean;
  line?: number;
  match?: { location: string };
  result: StepResult;
}

interface Tag {
  name: string;
}

interface Scenario {
  id: string;
  keyword: string;
  name: string;
  description: string;
  line: number;
  steps: Step[];
  tags: Tag[];
  type: string;
}

interface Feature {
  id: string;
  name: string;
  description: string;
  keyword: string;
  uri: string;
  elements: Scenario[];
  tags: Tag[];
}

const reportsDir = path.join(__dirname, '..', 'reports');
const jsonPath = path.join(reportsDir, 'cucumber-report.json');

if (!fs.existsSync(jsonPath)) {
  console.error('❌ cucumber-report.json not found. Run tests first.');
  process.exit(1);
}

const features: Feature[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

// ── Helpers ──────────────────────────────────────────────
function ns(d: number) { return d / 1e9; }
function fmt(s: number) { return s < 1 ? `${(s * 1000).toFixed(0)}ms` : `${s.toFixed(2)}s`; }
function esc(s: string) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

// ── Aggregate data ───────────────────────────────────────
let totalScenarios = 0, passed = 0, failed = 0, skipped = 0;
let totalSteps = 0, stepsPassed = 0, stepsFailed = 0, stepsSkipped = 0;
let totalDuration = 0;

interface ScenarioRow {
  feature: string;
  name: string;
  status: string;
  duration: number;
  tags: string[];
  steps: { keyword: string; name: string; status: string; duration: number; location: string }[];
}
const rows: ScenarioRow[] = [];

const featureSummaries: { name: string; total: number; passed: number; failed: number; skipped: number; duration: number }[] = [];

for (const f of features) {
  let fPassed = 0, fFailed = 0, fSkipped = 0, fDur = 0;
  for (const el of f.elements) {
    if (el.type !== 'scenario') continue;
    totalScenarios++;
    const visibleSteps = el.steps.filter(s => !s.hidden);
    const allSteps = el.steps;
    let scenDur = 0;
    for (const s of allSteps) { scenDur += ns(s.result.duration || 0); }
    totalDuration += scenDur;
    fDur += scenDur;

    const scenFailed = visibleSteps.some(s => s.result.status === 'failed');
    const scenSkipped = !scenFailed && visibleSteps.some(s => s.result.status === 'skipped');
    const scenStatus = scenFailed ? 'failed' : scenSkipped ? 'skipped' : 'passed';
    if (scenStatus === 'passed') { passed++; fPassed++; }
    else if (scenStatus === 'failed') { failed++; fFailed++; }
    else { skipped++; fSkipped++; }

    const stepRows: ScenarioRow['steps'] = [];
    for (const s of visibleSteps) {
      totalSteps++;
      if (s.result.status === 'passed') stepsPassed++;
      else if (s.result.status === 'failed') stepsFailed++;
      else stepsSkipped++;
      stepRows.push({
        keyword: s.keyword.trim(),
        name: s.name || '',
        status: s.result.status,
        duration: ns(s.result.duration || 0),
        location: s.match?.location || ''
      });
    }
    rows.push({
      feature: f.name,
      name: el.name,
      status: scenStatus,
      duration: scenDur,
      tags: [...new Set(el.tags.map(t => t.name))],
      steps: stepRows
    });
  }
  featureSummaries.push({ name: f.name, total: fPassed + fFailed + fSkipped, passed: fPassed, failed: fFailed, skipped: fSkipped, duration: fDur });
}

const passRate = totalScenarios ? Math.round((passed / totalScenarios) * 100) : 0;
const now = new Date();

// ── Build HTML ───────────────────────────────────────────
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SauceDemo Test Report</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root {
  --bg: #0a0e1a;
  --surface: rgba(255,255,255,0.04);
  --surface2: rgba(255,255,255,0.07);
  --border: rgba(255,255,255,0.08);
  --text: #e2e8f0;
  --text2: #94a3b8;
  --text3: #64748b;
  --accent: #818cf8;
  --accent2: #6366f1;
  --green: #34d399;
  --green-bg: rgba(52,211,153,0.12);
  --red: #f87171;
  --red-bg: rgba(248,113,113,0.12);
  --yellow: #fbbf24;
  --yellow-bg: rgba(251,191,36,0.12);
  --blue: #60a5fa;
  --gradient1: linear-gradient(135deg, #6366f1 0%, #818cf8 50%, #a78bfa 100%);
  --gradient2: linear-gradient(135deg, #34d399 0%, #6ee7b7 100%);
  --gradient3: linear-gradient(135deg, #f87171 0%, #fca5a5 100%);
  --glass: rgba(15,23,42,0.6);
  --glass-border: rgba(255,255,255,0.1);
  --radius: 16px;
  --radius-sm: 10px;
  --shadow: 0 8px 32px rgba(0,0,0,0.3);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: 'Inter', -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  line-height: 1.6;
}
body::before {
  content: '';
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 20% 20%, rgba(99,102,241,0.08) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(52,211,153,0.06) 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(248,113,113,0.04) 0%, transparent 50%);
  z-index: -1;
  animation: bgShift 30s ease-in-out infinite alternate;
}
@keyframes bgShift { 0%{transform:translate(0,0)} 100%{transform:translate(-5%,-5%)} }
@keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes countUp { from{opacity:0;transform:scale(0.5)} to{opacity:1;transform:scale(1)} }
@keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
@keyframes ringFill { from{stroke-dashoffset:283} }

.container { max-width: 1280px; margin: 0 auto; padding: 32px 24px; }

/* ── Hero ─────────────────────────────────────────── */
.hero {
  text-align: center;
  padding: 48px 32px 40px;
  animation: fadeUp .6s ease;
}
.hero-logo {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}
.hero-logo svg { width: 36px; height: 36px; }
.hero-brand {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--accent);
}
.hero h1 {
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 800;
  background: var(--gradient1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 8px 0 12px;
  letter-spacing: -0.5px;
}
.hero-sub {
  color: var(--text2);
  font-size: 15px;
  font-weight: 400;
}

/* ── Pass Rate Ring ──────────────────────────────── */
.ring-section {
  display: flex;
  justify-content: center;
  margin: 4px 0 32px;
  animation: fadeUp .7s ease;
}
.ring-wrap {
  position: relative;
  width: 180px;
  height: 180px;
}
.ring-wrap svg {
  width: 180px;
  height: 180px;
  transform: rotate(-90deg);
}
.ring-bg { fill: none; stroke: var(--surface2); stroke-width: 10; }
.ring-fill {
  fill: none;
  stroke: url(#ringGrad);
  stroke-width: 10;
  stroke-linecap: round;
  stroke-dasharray: 283;
  stroke-dashoffset: ${283 - (283 * passRate / 100)};
  animation: ringFill 1.5s ease forwards;
}
.ring-label {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.ring-pct {
  font-size: 42px;
  font-weight: 800;
  color: ${passRate === 100 ? 'var(--green)' : passRate >= 80 ? 'var(--accent)' : 'var(--red)'};
  line-height: 1;
  animation: countUp .8s ease;
}
.ring-pct-sign { font-size: 22px; font-weight: 600; }
.ring-txt { font-size: 13px; color: var(--text3); margin-top: 4px; font-weight: 500; }

/* ── Stat Cards ──────────────────────────────────── */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
}
.stat {
  background: var(--surface);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  text-align: center;
  transition: all .3s ease;
  animation: fadeUp .6s ease both;
}
.stat:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 12px 40px rgba(99,102,241,0.15); }
.stat-value {
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 6px;
}
.stat-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--text3);
}
.stat:nth-child(1) .stat-value { color: var(--accent); }
.stat:nth-child(2) .stat-value { color: var(--green); }
.stat:nth-child(3) .stat-value { color: var(--red); }
.stat:nth-child(4) .stat-value { color: var(--blue); }
.stat:nth-child(5) .stat-value { color: var(--yellow); }
.stat:nth-child(1) { animation-delay: .05s; }
.stat:nth-child(2) { animation-delay: .1s; }
.stat:nth-child(3) { animation-delay: .15s; }
.stat:nth-child(4) { animation-delay: .2s; }
.stat:nth-child(5) { animation-delay: .25s; }

/* ── Env Info ────────────────────────────────────── */
.env-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-bottom: 36px;
  animation: fadeUp .7s ease .1s both;
}
.env-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 100px;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--text2);
  font-weight: 500;
}
.env-chip strong { color: var(--text); }

/* ── Feature Bars ────────────────────────────────── */
.section-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 10px;
}
.section-title::before {
  content: '';
  width: 4px;
  height: 24px;
  background: var(--gradient1);
  border-radius: 4px;
}
.feature-cards {
  display: grid;
  gap: 12px;
  margin-bottom: 36px;
}
.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  transition: all .3s ease;
  animation: fadeUp .5s ease both;
}
.feature-card:hover { border-color: var(--accent); transform: translateX(4px); }
.fc-name {
  flex: 1;
  font-weight: 600;
  font-size: 15px;
}
.fc-bar {
  width: 160px;
  height: 6px;
  background: var(--surface2);
  border-radius: 6px;
  overflow: hidden;
}
.fc-bar-fill {
  height: 100%;
  border-radius: 6px;
  background: var(--gradient2);
  transition: width 1s ease;
}
.fc-stat {
  font-size: 13px;
  font-weight: 600;
  min-width: 48px;
  text-align: right;
}
.fc-dur {
  font-size: 12px;
  color: var(--text3);
  min-width: 60px;
  text-align: right;
}

/* ── Scenarios ───────────────────────────────────── */
.scenario-list { display: grid; gap: 12px; margin-bottom: 48px; }
.scenario {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  transition: all .3s ease;
  animation: fadeUp .5s ease both;
}
.scenario:hover { border-color: rgba(255,255,255,0.15); }
.sc-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  cursor: pointer;
  user-select: none;
}
.sc-header:hover { background: var(--surface2); }
.sc-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  font-size: 14px;
  flex-shrink: 0;
}
.sc-badge.passed { background: var(--green-bg); color: var(--green); }
.sc-badge.failed { background: var(--red-bg); color: var(--red); }
.sc-badge.skipped { background: var(--yellow-bg); color: var(--yellow); }
.sc-name {
  flex: 1;
  font-weight: 600;
  font-size: 14px;
}
.sc-feature-tag {
  font-size: 11px;
  color: var(--text3);
  font-weight: 500;
  padding: 3px 10px;
  background: var(--surface2);
  border-radius: 100px;
  flex-shrink: 0;
}
.sc-tags { display: flex; flex-wrap: wrap; gap: 4px; flex-shrink: 0; }
.sc-tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 100px;
  background: rgba(99,102,241,0.12);
  color: var(--accent);
}
.sc-dur {
  font-size: 12px;
  color: var(--text3);
  font-weight: 500;
  flex-shrink: 0;
}
.sc-arrow {
  color: var(--text3);
  transition: transform .2s ease;
  flex-shrink: 0;
}
.scenario.open .sc-arrow { transform: rotate(180deg); }
.sc-steps {
  display: none;
  border-top: 1px solid var(--border);
  padding: 0;
}
.scenario.open .sc-steps { display: block; }
.step {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px 10px 56px;
  font-size: 13px;
  border-bottom: 1px solid rgba(255,255,255,0.03);
  transition: background .2s;
}
.step:last-child { border-bottom: none; }
.step:hover { background: var(--surface2); }
.step-icon {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  flex-shrink: 0;
}
.step-icon.passed { background: var(--green-bg); color: var(--green); }
.step-icon.failed { background: var(--red-bg); color: var(--red); }
.step-icon.skipped { background: var(--yellow-bg); color: var(--yellow); }
.step-kw {
  font-weight: 700;
  color: var(--accent);
  min-width: 48px;
  font-size: 12px;
}
.step-name { flex: 1; color: var(--text2); }
.step-dur {
  font-size: 11px;
  color: var(--text3);
  font-variant-numeric: tabular-nums;
  min-width: 60px;
  text-align: right;
}
.step-loc {
  font-size: 10px;
  color: var(--text3);
  opacity: 0.6;
  max-width: 200px;
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ── Footer ──────────────────────────────────────── */
.footer {
  text-align: center;
  padding: 32px 0;
  color: var(--text3);
  font-size: 12px;
  border-top: 1px solid var(--border);
}

/* ── Filter ──────────────────────────────────────── */
.filter-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  align-items: center;
}
.filter-btn {
  padding: 7px 16px;
  border-radius: 100px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text2);
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all .2s;
}
.filter-btn:hover, .filter-btn.active {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
}
.filter-search {
  flex: 1;
  min-width: 200px;
  padding: 8px 16px;
  border-radius: 100px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border .2s;
}
.filter-search:focus { border-color: var(--accent); }
.filter-search::placeholder { color: var(--text3); }

@media (max-width: 768px) {
  .stats { grid-template-columns: 1fr 1fr; }
  .sc-header { flex-wrap: wrap; }
  .sc-tags { display: none; }
  .step { padding-left: 20px; }
  .step-loc { display: none; }
}
</style>
</head>
<body>
<div class="container">

  <!-- Hero -->
  <div class="hero">
    <div class="hero-logo">
      <svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="17" stroke="url(#heroG)" stroke-width="2"/><path d="M12 18l4 4 8-8" stroke="url(#heroG)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><defs><linearGradient id="heroG" x1="0" y1="0" x2="36" y2="36"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#a78bfa"/></linearGradient></defs></svg>
      <span class="hero-brand">SauceDemo QA</span>
    </div>
    <h1>E2E Test Execution Report</h1>
    <p class="hero-sub">Automated BDD test results &bull; Playwright + Cucumber.js &bull; ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
  </div>

  <!-- Pass Rate Ring -->
  <div class="ring-section">
    <div class="ring-wrap">
      <svg viewBox="0 0 100 100">
        <defs><linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${passRate === 100 ? '#34d399' : '#6366f1'}"/><stop offset="100%" stop-color="${passRate === 100 ? '#6ee7b7' : '#a78bfa'}"/></linearGradient></defs>
        <circle class="ring-bg" cx="50" cy="50" r="45"/>
        <circle class="ring-fill" cx="50" cy="50" r="45"/>
      </svg>
      <div class="ring-label">
        <div class="ring-pct">${passRate}<span class="ring-pct-sign">%</span></div>
        <div class="ring-txt">Pass Rate</div>
      </div>
    </div>
  </div>

  <!-- Stats -->
  <div class="stats">
    <div class="stat"><div class="stat-value">${totalScenarios}</div><div class="stat-label">Total Scenarios</div></div>
    <div class="stat"><div class="stat-value">${passed}</div><div class="stat-label">Passed</div></div>
    <div class="stat"><div class="stat-value">${failed}</div><div class="stat-label">Failed</div></div>
    <div class="stat"><div class="stat-value">${totalSteps}</div><div class="stat-label">Total Steps</div></div>
    <div class="stat"><div class="stat-value">${fmt(totalDuration)}</div><div class="stat-label">Duration</div></div>
  </div>

  <!-- Env Info -->
  <div class="env-bar">
    <div class="env-chip">🖥 <strong>Platform:</strong> ${process.platform === 'darwin' ? 'macOS' : process.platform}</div>
    <div class="env-chip">🌐 <strong>Browser:</strong> ${process.env.BROWSER || 'chromium'}</div>
    <div class="env-chip">📦 <strong>Node:</strong> ${process.version}</div>
    <div class="env-chip">🏷 <strong>Env:</strong> ${(process.env.TEST_ENV || 'development').toUpperCase()}</div>
    <div class="env-chip">⏰ <strong>${now.toLocaleTimeString()}</strong></div>
  </div>

  <!-- Feature Summary -->
  <div class="section-title">Feature Summary</div>
  <div class="feature-cards">
${featureSummaries.map((f, i) => {
  const pct = f.total ? Math.round((f.passed / f.total) * 100) : 0;
  return `    <div class="feature-card" style="animation-delay:${i * 0.05}s">
      <div class="fc-name">${esc(f.name)}</div>
      <div class="fc-bar"><div class="fc-bar-fill" style="width:${pct}%"></div></div>
      <div class="fc-stat" style="color:${pct===100?'var(--green)':'var(--red)'}">${f.passed}/${f.total}</div>
      <div class="fc-dur">${fmt(f.duration)}</div>
    </div>`;
}).join('\n')}
  </div>

  <!-- Scenarios -->
  <div class="section-title">Scenario Details</div>
  <div class="filter-bar">
    <button class="filter-btn active" onclick="filterScenarios('all')">All (${totalScenarios})</button>
    <button class="filter-btn" onclick="filterScenarios('passed')">✓ Passed (${passed})</button>
    <button class="filter-btn" onclick="filterScenarios('failed')">✗ Failed (${failed})</button>
${skipped > 0 ? `    <button class="filter-btn" onclick="filterScenarios('skipped')">⊘ Skipped (${skipped})</button>` : ''}
    <input class="filter-search" type="text" placeholder="Search scenarios..." oninput="searchScenarios(this.value)">
  </div>
  <div class="scenario-list" id="scenarioList">
${rows.map((r, i) => {
  const icon = r.status === 'passed' ? '✓' : r.status === 'failed' ? '✗' : '⊘';
  return `    <div class="scenario" data-status="${r.status}" data-name="${esc(r.name.toLowerCase())}" style="animation-delay:${i * 0.03}s">
      <div class="sc-header" onclick="this.parentElement.classList.toggle('open')">
        <div class="sc-badge ${r.status}">${icon}</div>
        <div class="sc-name">${esc(r.name)}</div>
        <div class="sc-feature-tag">${esc(r.feature)}</div>
        <div class="sc-tags">${r.tags.slice(0, 3).map(t => `<span class="sc-tag">${esc(t)}</span>`).join('')}</div>
        <div class="sc-dur">${fmt(r.duration)}</div>
        <div class="sc-arrow">▾</div>
      </div>
      <div class="sc-steps">
${r.steps.map(s => {
  const si = s.status === 'passed' ? '✓' : s.status === 'failed' ? '✗' : '⊘';
  return `        <div class="step">
          <div class="step-icon ${s.status}">${si}</div>
          <div class="step-kw">${esc(s.keyword)}</div>
          <div class="step-name">${esc(s.name)}</div>
          <div class="step-dur">${fmt(s.duration)}</div>
          <div class="step-loc">${esc(s.location)}</div>
        </div>`;
}).join('\n')}
      </div>
    </div>`;
}).join('\n')}
  </div>

  <!-- Footer -->
  <div class="footer">
    Generated by <strong>SauceDemo Enterprise Test Framework</strong> &bull; Playwright + Cucumber.js &bull; ${now.toISOString()}
  </div>
</div>

<script>
function filterScenarios(status) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  document.querySelectorAll('.scenario').forEach(el => {
    el.style.display = (status === 'all' || el.dataset.status === status) ? '' : 'none';
  });
}
function searchScenarios(q) {
  q = q.toLowerCase();
  document.querySelectorAll('.scenario').forEach(el => {
    el.style.display = el.dataset.name.includes(q) ? '' : 'none';
  });
}
</script>
</body>
</html>`;

// Write the report
const outputPath = path.join(reportsDir, 'cucumber-report.html');
fs.writeFileSync(outputPath, html, 'utf-8');
console.log('✅ Premium Test Report generated: ' + outputPath);
