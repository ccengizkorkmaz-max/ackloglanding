import { createCanvas } from '@napi-rs/canvas';
import { spawn, execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { video01 } from './video-01-script.mjs';

const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 30;

const baseOutDir = path.resolve(process.cwd(), 'youtube/output/video-01');
const audioDir = path.join(baseOutDir, 'audio');
const manifest = JSON.parse(fs.readFileSync(path.join(audioDir, 'manifest.json'), 'utf8'));

// Easing helpers
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
const easeOutQuart = (t) => 1 - Math.pow(1 - clamp(t), 4);

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawBackground(ctx, globalT) {
  // Deep slate base
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle moving ambient glows
  const g1x = 360 + Math.sin(globalT * 0.35) * 90;
  const g1y = 220 + Math.cos(globalT * 0.25) * 60;
  const grad1 = ctx.createRadialGradient(g1x, g1y, 20, g1x, g1y, 580);
  grad1.addColorStop(0, 'rgba(14, 165, 233, 0.20)');
  grad1.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = grad1;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const g2x = 1560 + Math.cos(globalT * 0.3) * 80;
  const g2y = 840 + Math.sin(globalT * 0.28) * 60;
  const grad2 = ctx.createRadialGradient(g2x, g2y, 20, g2x, g2y, 560);
  grad2.addColorStop(0, 'rgba(99, 102, 241, 0.18)');
  grad2.addColorStop(1, 'rgba(99, 102, 241, 0)');
  ctx.fillStyle = grad2;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Tech grid lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
  ctx.lineWidth = 1;
  const gridStep = 64;
  const offset = (globalT * 12) % gridStep;
  ctx.beginPath();
  for (let x = -gridStep + offset; x < WIDTH; x += gridStep) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, HEIGHT);
  }
  for (let y = 0; y < HEIGHT; y += gridStep) {
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
  }
  ctx.stroke();
}

function drawChrome(ctx, globalT, totalDuration, scene) {
  // Top-left brand mark
  ctx.save();
  // Shield icon
  const sx = 64;
  const sy = 42;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx + 18, sy);
  ctx.lineTo(sx + 36, sy + 8);
  ctx.lineTo(sx + 36, sy + 24);
  ctx.quadraticCurveTo(sx + 36, sy + 38, sx + 18, sy + 44);
  ctx.quadraticCurveTo(sx, sy + 38, sx, sy + 24);
  ctx.lineTo(sx, sy + 8);
  ctx.closePath();
  ctx.fillStyle = 'rgba(14, 165, 233, 0.15)';
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px Consolas, monospace';
  ctx.fillText('>_', sx + 9, sy + 27);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '900 28px "Segoe UI", sans-serif';
  ctx.fillText('LOGSIEM', sx + 48, sy + 31);

  ctx.fillStyle = '#64748b';
  ctx.font = '600 14px "Segoe UI", sans-serif';
  ctx.fillText('ACKLOG MCP', sx + 178, sy + 30);

  // Top-right status pill
  const pillW = 248;
  const pillH = 40;
  const pillX = WIDTH - pillW - 64;
  const pillY = 44;
  roundRect(ctx, pillX, pillY, pillW, pillH, 20);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Pulsing dot
  const pulse = 0.55 + 0.45 * Math.sin(globalT * 5);
  ctx.beginPath();
  ctx.arc(pillX + 24, pillY + 20, 6, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(52, 211, 153, ${pulse})`;
  ctx.fill();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 15px Consolas, monospace';
  ctx.fillText('MCP SERVER: AKTİF', pillX + 42, pillY + 25);

  // Bottom progress bar
  const barY = HEIGHT - 8;
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(0, barY, WIDTH, 8);
  const progress = clamp(globalT / totalDuration);
  const barGrad = ctx.createLinearGradient(0, 0, WIDTH, 0);
  barGrad.addColorStop(0, '#0ea5e9');
  barGrad.addColorStop(1, '#6366f1');
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, barY, WIDTH * progress, 8);

  ctx.restore();
}

function drawSubtitle(ctx, narration, localT, speechDuration) {
  // Split narration into clean readable subtitle segments (~9-11 words per chunk)
  const cleanText = narration
    .replace(/ACKLOG a/g, "ACKLOG'a")
    .replace(/ACKLOG u/g, "ACKLOG'u")
    .replace(/regex lerle/g, "regex'lerle")
    .replace(/logsiem nokta com/g, 'logsiem.com');

  const words = cleanText.split(' ');
  const chunkSize = 11;
  const chunks = [];
  for (let i = 0; i < words.length; i += chunkSize) {
    chunks.push(words.slice(i, i + chunkSize).join(' '));
  }
  const frac = clamp(localT / Math.max(0.1, speechDuration), 0, 0.999);
  const idx = Math.floor(frac * chunks.length);
  const text = chunks[idx] || '';
  if (!text) return;

  ctx.save();
  ctx.font = '600 28px "Segoe UI", sans-serif';
  const textW = ctx.measureText(text).width;
  const padX = 32;
  const boxW = Math.min(WIDTH - 160, textW + padX * 2);
  const boxH = 58;
  const boxX = (WIDTH - boxW) / 2;
  const boxY = HEIGHT - 96;

  roundRect(ctx, boxX, boxY, boxW, boxH, 14);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.84)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'center';
  ctx.fillText(text, WIDTH / 2, boxY + 38);
  ctx.restore();
}

function drawBadge(ctx, text, cx, y, color = '#38bdf8') {
  ctx.save();
  ctx.font = '700 18px Consolas, monospace';
  const w = ctx.measureText(text).width + 44;
  const h = 40;
  roundRect(ctx, cx - w / 2, y, w, h, 20);
  ctx.fillStyle = 'rgba(14, 165, 233, 0.14)';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, y + 26);
  ctx.restore();
}

// === SCENE RENDERERS ===

function renderHook(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.7);
  // Subtle red/amber noisy log lines in background
  ctx.save();
  ctx.font = '500 17px Consolas, monospace';
  const rawLogs = [
    '[ERROR] 03:14:02 DB-PROD-02 VSS Snapshot timeout — EventID 8193',
    '[WARN]  03:14:05 FW-BRANCH-04 Rule #42 unmatched traffic flood (42,190/s)',
    '[CRIT]  03:14:09 DC-PRIMARY 4625 Brute Force from 185.220.x.x -> admin',
    '[PERF]  03:14:11 SQL-CLUSTER-01 Disk read latency 54ms threshold exceeded',
    '[ERROR] 03:14:14 APP-GATEWAY-01 HTTP 503 ConnectionPoolExhaustedException',
    '[WARN]  03:14:19 ESXI-HOST-03 Memory ballooning active (94% used)',
    '[CRIT]  03:14:22 FILE-SRV-01 Backup job failed: Access Denied 0x80070005',
  ];
  for (let i = 0; i < 12; i++) {
    const line = rawLogs[i % rawLogs.length];
    const y = 160 + i * 68 + ((localT * 28) % 68);
    ctx.fillStyle = line.includes('[CRIT]') || line.includes('[ERROR]')
      ? 'rgba(248, 113, 113, 0.14)'
      : 'rgba(251, 191, 36, 0.11)';
    ctx.fillText(line, 110 + (i % 3) * 140, y);
  }
  ctx.restore();

  // Center card glow
  ctx.save();
  ctx.globalAlpha = enter;
  const offsetY = (1 - enter) * 35;
  drawBadge(ctx, scene.badge, WIDTH / 2, 260 + offsetY, '#f87171');

  ctx.textAlign = 'center';
  ctx.font = '900 74px "Segoe UI", sans-serif';
  const lines = wrapText(ctx, scene.headline, 1380);
  lines.forEach((l, i) => {
    ctx.fillStyle = i === lines.length - 1 ? '#38bdf8' : '#ffffff';
    ctx.fillText(l, WIDTH / 2, 395 + i * 92 + offsetY);
  });

  const subEnter = easeOutCubic((localT - 0.5) / 0.6);
  ctx.globalAlpha = subEnter;
  ctx.font = '600 34px "Segoe UI", sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(scene.subline, WIDTH / 2, 620 + (1 - subEnter) * 20);

  // Strikethrough fake query pill
  const qEnter = easeOutCubic((localT - 1.1) / 0.6);
  ctx.globalAlpha = qEnter;
  const qw = 980;
  const qx = (WIDTH - qw) / 2;
  const qy = 680;
  roundRect(ctx, qx, qy, qw, 74, 16);
  ctx.fillStyle = 'rgba(239, 68, 68, 0.10)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.40)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '500 22px Consolas, monospace';
  ctx.fillStyle = '#fca5a5';
  ctx.fillText('index=sec | rex "(?<ip>\\d+\\.\\d+)" | stats count by host | where err>5', WIDTH / 2, qy + 45);

  // Animated red slash across query
  const slashP = easeOutCubic((localT - 2.2) / 0.5);
  if (slashP > 0) {
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(qx + 40, qy + 37);
    ctx.lineTo(qx + 40 + (qw - 80) * slashP, qy + 37);
    ctx.stroke();
  }
  ctx.restore();
}

function renderMcpIntro(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.7);
  ctx.save();
  ctx.globalAlpha = enter;
  drawBadge(ctx, scene.badge, WIDTH / 2, 165, '#38bdf8');

  // Huge gradient title
  ctx.textAlign = 'center';
  ctx.font = '900 104px "Segoe UI", sans-serif';
  const grad = ctx.createLinearGradient(420, 260, 1500, 360);
  grad.addColorStop(0, '#67e8f9');
  grad.addColorStop(0.5, '#38bdf8');
  grad.addColorStop(1, '#818cf8');
  ctx.fillStyle = grad;
  ctx.fillText(scene.headline, WIDTH / 2, 325 + (1 - enter) * 28);

  ctx.font = '600 32px "Segoe UI", sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(scene.subline, WIDTH / 2, 388);

  // Architecture Flow Diagram: AI Assistant <-> ACKLOG MCP <-> Logs
  const diagEnter = easeOutCubic((localT - 0.6) / 0.7);
  ctx.globalAlpha = diagEnter;
  const nodes = [
    { x: 240, title: 'Doğal Türkçe Soru', sub: 'Claude • Cursor • AI Asistan', color: '#818cf8' },
    { x: 760, title: 'ACKLOG MCP', sub: 'Model Context Protocol Motoru', color: '#38bdf8', main: true },
    { x: 1280, title: 'Derin Analitik', sub: 'Güvenlik + IT Operasyon Logları', color: '#34d399' },
  ];

  // Animated connector lines + traveling dots
  const cy = 585;
  for (const [x1, x2] of [[640, 760], [1160, 1280]]) {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, cy);
    ctx.lineTo(x2, cy);
    ctx.stroke();

    const dotP = (localT * 1.4) % 1;
    const dx = x1 + (x2 - x1) * dotP;
    ctx.beginPath();
    ctx.arc(dx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#67e8f9';
    ctx.fill();
  }

  for (const n of nodes) {
    const w = 400;
    const h = 210;
    const y = 480;
    roundRect(ctx, n.x, y, w, h, 24);
    ctx.fillStyle = n.main ? 'rgba(14, 165, 233, 0.16)' : 'rgba(15, 23, 42, 0.85)';
    ctx.fill();
    ctx.strokeStyle = n.color;
    ctx.lineWidth = n.main ? 3 : 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = n.color;
    ctx.font = '800 30px "Segoe UI", sans-serif';
    ctx.fillText(n.title, n.x + w / 2, y + 95);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 21px "Segoe UI", sans-serif';
    ctx.fillText(n.sub, n.x + w / 2, y + 145);
  }

  // Bottom highlight strip
  ctx.font = '600 24px Consolas, monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  ctx.fillText('Sorgu dili yok  •  Regex yok  •  Konuşur gibi anında yanıt', WIDTH / 2, 790);
  ctx.restore();
}

function renderComparison(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.6);
  ctx.save();
  ctx.globalAlpha = enter;
  drawBadge(ctx, scene.badge, WIDTH / 2, 130, '#38bdf8');

  ctx.textAlign = 'center';
  ctx.font = '900 58px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(scene.headline, WIDTH / 2, 240);

  // Left card: Old Way
  const lx = 120;
  const cy = 300;
  const cw = 800;
  const ch = 530;
  const leftAlpha = localT > 3.5 ? 0.55 : 1;

  ctx.save();
  ctx.globalAlpha = enter * leftAlpha;
  roundRect(ctx, lx, cy, cw, ch, 26);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f87171';
  ctx.font = '800 26px "Segoe UI", sans-serif';
  ctx.fillText('✕  ESKİ YÖNTEM: KARMAŞIK SORGULAR', lx + 40, cy + 62);

  // Time pill
  roundRect(ctx, lx + cw - 220, cy + 32, 180, 42, 21);
  ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
  ctx.fill();
  ctx.fillStyle = '#fca5a5';
  ctx.textAlign = 'center';
  ctx.font = '700 18px Consolas, monospace';
  ctx.fillText('25–45 dk', lx + cw - 130, cy + 59);

  // Code box
  roundRect(ctx, lx + 40, cy + 100, cw - 80, 215, 16);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.font = '500 22px Consolas, monospace';
  ctx.fillStyle = '#94a3b8';
  const codeLines = wrapText(ctx, scene.oldQuery, cw - 130);
  codeLines.forEach((l, i) => ctx.fillText(l, lx + 65, cy + 150 + i * 36));

  ctx.font = '600 22px "Segoe UI", sans-serif';
  ctx.fillStyle = '#fca5a5';
  ctx.fillText('•  Karmaşık sözdizimi ve alan adı ezberleme', lx + 45, cy + 385);
  ctx.fillText('•  SIEM uzmanına bağımlı yavaş inceleme', lx + 45, cy + 435);
  ctx.restore();

  // Right card: ACKLOG MCP
  const rEnter = easeOutCubic((localT - 1.8) / 0.7);
  const rx = 1000;
  ctx.save();
  ctx.globalAlpha = rEnter;
  roundRect(ctx, rx, cy, cw, ch, 26);
  const rGrad = ctx.createLinearGradient(rx, cy, rx + cw, cy + ch);
  rGrad.addColorStop(0, 'rgba(8, 51, 68, 0.72)');
  rGrad.addColorStop(1, 'rgba(30, 27, 75, 0.72)');
  ctx.fillStyle = rGrad;
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#67e8f9';
  ctx.font = '800 26px "Segoe UI", sans-serif';
  ctx.fillText('✦  YENİ YÖNTEM: ACKLOG MCP', rx + 40, cy + 62);

  // Time pill
  roundRect(ctx, rx + cw - 200, cy + 32, 160, 42, 21);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
  ctx.fill();
  ctx.fillStyle = '#6ee7b7';
  ctx.textAlign = 'center';
  ctx.font = '700 18px Consolas, monospace';
  ctx.fillText('< 1 sn', rx + cw - 120, cy + 59);

  // Typewriter prompt box
  roundRect(ctx, rx + 40, cy + 100, cw - 80, 215, 16);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const typedChars = Math.floor(clamp((localT - 2.3) / 3.0) * scene.newPrompt.length);
  const shownPrompt = scene.newPrompt.slice(0, typedChars);
  ctx.textAlign = 'left';
  ctx.font = '700 28px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  const promptLines = wrapText(ctx, shownPrompt, cw - 130);
  promptLines.forEach((l, i) => ctx.fillText(l, rx + 65, cy + 165 + i * 44));

  ctx.font = '600 22px "Segoe UI", sans-serif';
  ctx.fillStyle = '#6ee7b7';
  ctx.fillText('✓  Doğal Türkçe ile anında derin korelasyon', rx + 45, cy + 385);
  ctx.fillText('✓  Kök neden ve çözüm önerisi saniyeler içinde', rx + 45, cy + 435);
  ctx.restore();

  ctx.restore();
}

function renderDualRole(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.7);
  ctx.save();
  ctx.globalAlpha = enter;
  drawBadge(ctx, scene.badge, WIDTH / 2, 130, '#818cf8');

  ctx.textAlign = 'center';
  ctx.font = '900 68px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(scene.headline, WIDTH / 2, 250);

  ctx.font = '600 28px "Segoe UI", sans-serif';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText(scene.subline, WIDTH / 2, 305);

  const cards = [
    {
      x: 150,
      title: 'Siber Güvenlik (SIEM)',
      color: '#818cf8',
      items: ['Gerçek Zamanlı Tehdit Avcılığı', 'MITRE ATT&CK & UEBA Korelasyon', 'KVKK & 5651 Yasal Uyumluluk', 'Otomatik Olay Müdahalesi (SOAR)'],
    },
    {
      x: 1010,
      title: 'IT Operasyon Asistanı',
      color: '#38bdf8',
      items: ['Sistem Hataları & Kök Neden', 'Konfigürasyon Eksikleri & Drift', 'Yedekleme (Backup) Takibi', 'CPU / RAM / Disk Performans Analizi'],
    },
  ];

  cards.forEach((c, idx) => {
    const cEnter = easeOutCubic((localT - 0.5 - idx * 0.4) / 0.7);
    ctx.save();
    ctx.globalAlpha = cEnter;
    const y = 365 + (1 - cEnter) * 30;
    const w = 760;
    const h = 470;
    roundRect(ctx, c.x, y, w, h, 28);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.fill();
    ctx.strokeStyle = c.color;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = c.color;
    ctx.font = '800 36px "Segoe UI", sans-serif';
    ctx.fillText(c.title, c.x + 48, y + 80);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 26px "Segoe UI", sans-serif';
    c.items.forEach((it, j) => {
      ctx.fillStyle = c.color;
      ctx.fillText('●', c.x + 48, y + 165 + j * 70);
      ctx.fillStyle = '#f1f5f9';
      ctx.fillText(it, c.x + 86, y + 165 + j * 70);
    });
    ctx.restore();
  });

  // Plus badge in center
  const pEnter = easeOutCubic((localT - 1.2) / 0.5);
  ctx.globalAlpha = pEnter;
  ctx.beginPath();
  ctx.arc(WIDTH / 2, 600, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#0ea5e9';
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '900 48px "Segoe UI", sans-serif';
  ctx.fillText('+', WIDTH / 2, 616);

  ctx.restore();
}

function renderDemoCard(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.55);
  ctx.save();
  ctx.globalAlpha = enter;

  // Header
  drawBadge(ctx, scene.category, WIDTH / 2, 112, scene.accent);
  ctx.textAlign = 'center';
  ctx.font = '900 56px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(scene.title, WIDTH / 2, 220);

  // Console Frame
  const wx = 170;
  const wy = 260;
  const ww = WIDTH - 340;
  const wh = 655;

  roundRect(ctx, wx, wy, ww, wh, 26);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Window header bar
  ctx.save();
  roundRect(ctx, wx, wy, ww, 58, 26);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
  ctx.fill();
  // Traffic lights
  [
    ['#ef4444', wx + 32],
    ['#eab308', wx + 56],
    ['#22c55e', wx + 80],
  ].forEach(([col, cx]) => {
    ctx.beginPath();
    ctx.arc(cx, wy + 29, 7, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });
  ctx.textAlign = 'left';
  ctx.font = '600 18px Consolas, monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('ACKLOG MCP Asistanı — Örnek Senaryo (temsili veriler)', wx + 115, wy + 35);
  ctx.restore();

  // 1. User Prompt Bubble (Typewriter)
  const typedLen = Math.floor(clamp((localT - 0.25) / 1.8) * scene.prompt.length);
  const shownQ = `"${scene.prompt.slice(0, typedLen)}"`;
  roundRect(ctx, wx + 44, wy + 84, ww - 88, 96, 18);
  ctx.fillStyle = 'rgba(37, 99, 235, 0.26)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 15px "Segoe UI", sans-serif';
  ctx.fillText('KULLANICI SORUSU (DOĞAL DİL)', wx + 72, wy + 114);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Segoe UI", sans-serif';
  ctx.fillText(shownQ, wx + 72, wy + 156);

  // 2. MCP Tool Call Bar
  const toolP = easeOutCubic((localT - 1.3) / 0.5);
  ctx.save();
  ctx.globalAlpha = toolP;
  roundRect(ctx, wx + 44, wy + 200, ww - 88, 54, 12);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.font = '600 20px Consolas, monospace';
  ctx.fillStyle = '#818cf8';
  ctx.fillText('mcp://', wx + 70, wy + 234);
  ctx.fillStyle = '#67e8f9';
  ctx.fillText(scene.tool, wx + 150, wy + 234);
  ctx.restore();

  // 3. Analytical Answer Box
  const ansP = easeOutCubic((localT - 1.9) / 0.6);
  ctx.save();
  ctx.globalAlpha = ansP;
  roundRect(ctx, wx + 44, wy + 276, ww - 88, 344, 18);
  ctx.fillStyle = 'rgba(30, 41, 59, 0.62)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = scene.accent;
  ctx.font = '800 24px "Segoe UI", sans-serif';
  ctx.fillText(`✦  ${scene.resultTitle}`, wx + 72, wy + 322);

  // Finding Rows
  scene.rows.forEach((r, idx) => {
    const rowP = easeOutCubic((localT - 2.3 - idx * 0.45) / 0.5);
    ctx.save();
    ctx.globalAlpha = rowP;
    const ry = wy + 346 + idx * 94;
    roundRect(ctx, wx + 72, ry, ww - 144, 78, 14);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px Consolas, monospace';
    ctx.fillText(r.host, wx + 96, ry + 34);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 21px "Segoe UI", sans-serif';
    ctx.fillText(r.detail, wx + 96, ry + 64);

    // Severity tag
    const isCrit = r.tag === 'KRİTİK';
    const tagW = 112;
    roundRect(ctx, wx + ww - 96 - tagW, ry + 20, tagW, 38, 10);
    ctx.fillStyle = isCrit ? 'rgba(239, 68, 68, 0.22)' : 'rgba(245, 158, 11, 0.22)';
    ctx.fill();
    ctx.fillStyle = isCrit ? '#fca5a5' : '#fcd34d';
    ctx.textAlign = 'center';
    ctx.font = '800 16px "Segoe UI", sans-serif';
    ctx.fillText(r.tag, wx + ww - 96 - tagW / 2, ry + 45);
    ctx.restore();
  });

  // Action recommendation
  const actP = easeOutCubic((localT - 3.3) / 0.5);
  ctx.save();
  ctx.globalAlpha = actP;
  ctx.fillStyle = '#6ee7b7';
  ctx.font = '700 22px "Segoe UI", sans-serif';
  ctx.fillText(`✓  ${scene.action}`, wx + 72, wy + 586);
  ctx.restore();

  ctx.restore();
  ctx.restore();
}

function renderImpact(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.65);
  ctx.save();
  ctx.globalAlpha = enter;
  drawBadge(ctx, scene.badge, WIDTH / 2, 145, '#34d399');

  ctx.textAlign = 'center';
  ctx.font = '900 62px "Segoe UI", sans-serif';
  const lines = wrapText(ctx, scene.headline, 1400);
  lines.forEach((l, i) => {
    ctx.fillStyle = i === lines.length - 1 ? '#38bdf8' : '#ffffff';
    ctx.fillText(l, WIDTH / 2, 275 + i * 78);
  });

  const cardW = 460;
  const gap = 50;
  const startX = (WIDTH - (cardW * 3 + gap * 2)) / 2;

  scene.stats.forEach((st, i) => {
    const p = easeOutQuart((localT - 0.5 - i * 0.35) / 0.65);
    ctx.save();
    ctx.globalAlpha = p;
    const x = startX + i * (cardW + gap);
    const y = 480 + (1 - p) * 40;
    roundRect(ctx, x, y, cardW, 290, 26);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fill();
    ctx.strokeStyle = i === 1 ? '#34d399' : '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = '900 84px "Segoe UI", sans-serif';
    ctx.fillStyle = i === 1 ? '#34d399' : '#38bdf8';
    ctx.fillText(st.value, x + cardW / 2, y + 150);

    ctx.font = '700 28px "Segoe UI", sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(st.label, x + cardW / 2, y + 225);
    ctx.restore();
  });

  ctx.restore();
}

function renderCta(ctx, scene, localT) {
  const enter = easeOutCubic(localT / 0.7);
  ctx.save();
  ctx.globalAlpha = enter;

  drawBadge(ctx, scene.badge, WIDTH / 2, 180, '#38bdf8');

  ctx.textAlign = 'center';
  ctx.font = '900 78px "Segoe UI", sans-serif';
  ctx.fillStyle = '#ffffff';
  const lines = wrapText(ctx, scene.headline, 1450);
  lines.forEach((l, i) => ctx.fillText(l, WIDTH / 2, 325 + i * 94));

  // Glowing CTA pill
  const p = easeOutCubic((localT - 0.5) / 0.6);
  ctx.globalAlpha = p;
  const bw = 640;
  const bh = 112;
  const bx = (WIDTH - bw) / 2;
  const by = 560;
  roundRect(ctx, bx, by, bw, bh, 56);
  const bGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
  bGrad.addColorStop(0, '#0284c7');
  bGrad.addColorStop(1, '#4f46e5');
  ctx.fillStyle = bGrad;
  ctx.fill();
  ctx.strokeStyle = '#67e8f9';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 48px Consolas, monospace';
  ctx.fillText(scene.url, WIDTH / 2, by + 72);

  ctx.font = '600 30px "Segoe UI", sans-serif';
  ctx.fillStyle = '#cbd5e1';
  ctx.fillText(scene.subline, WIDTH / 2, 748);

  ctx.restore();
}

function buildFullAudioAndSrt() {
  // 1. Write SRT subtitles
  const fmtSrt = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.round((sec - Math.floor(sec)) * 1000);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
  };

  let srt = '';
  manifest.scenes.forEach((ms, i) => {
    const sc = video01.scenes[i];
    const clean = (sc.subtitle || sc.narration).replace(/\[ES\]/g, '');
    srt += `${i + 1}\n${fmtSrt(ms.startTime)} --> ${fmtSrt(ms.startTime + ms.speechDuration)}\n${clean}\n\n`;
  });
  const srtPath = path.join(baseOutDir, 'video-01-acklog-mcp.srt');
  fs.writeFileSync(srtPath, srt, 'utf8');

  // 2. Build combined voiceover + subtle dark-tech ambient synth bed
  const inputs = [];
  const filterParts = [];
  manifest.scenes.forEach((ms, i) => {
    inputs.push('-i', ms.mp3Path);
    const delayMs = Math.round(ms.startTime * 1000);
    filterParts.push(`[${i}:a]adelay=${delayMs}|${delayMs},aformat=sample_fmts=fltp:sample_rates=44100:channel_layouts=stereo[a${i}]`);
  });

  const mixInputs = manifest.scenes.map((_, i) => `[a${i}]`).join('');
  const totalSec = manifest.totalDuration.toFixed(2);
  // Ambient soft harmonic dark-tech drone at low volume (-25dB) so voice stays crystal clear
  const filterComplex =
    filterParts.join(';') +
    `;${mixInputs}amix=inputs=${manifest.scenes.length}:normalize=0[voice];` +
    `aevalsrc=0.04*(sin(2*PI*110*t)+0.6*sin(2*PI*164.81*t)+0.4*sin(2*PI*220*t))*(0.7+0.3*sin(2*PI*0.25*t)):s=44100:d=${totalSec},lowpass=f=420,afade=t=in:st=0:d=1.5,afade=t=out:st=${Math.max(0, manifest.totalDuration - 2).toFixed(2)}:d=2[bed];` +
    `[voice][bed]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11[outa]`;

  const mixedAudioPath = path.join(baseOutDir, 'master-audio.m4a');
  execFileSync('ffmpeg', [
    '-y',
    ...inputs,
    '-filter_complex', filterComplex,
    '-map', '[outa]',
    '-c:a', 'aac',
    '-ar', '48000',
    '-b:a', '192k',
    mixedAudioPath,
  ], { stdio: 'inherit' });

  return { srtPath, mixedAudioPath };
}

async function main() {
  console.log('Step 1: Mastering audio & generating SRT subtitles...');
  const { srtPath, mixedAudioPath } = buildFullAudioAndSrt();

  const finalMp4 = path.join(baseOutDir, 'video-01-acklog-mcp.mp4');
  const totalFrames = Math.ceil(manifest.totalDuration * FPS);
  console.log(`Step 2: Rendering ${totalFrames} frames (${manifest.totalDuration.toFixed(2)}s @ ${FPS}fps, 1920x1080)...`);

  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  const ffmpeg = spawn('ffmpeg', [
    '-y',
    '-f', 'rawvideo',
    '-vcodec', 'rawvideo',
    '-pix_fmt', 'rgba',
    '-s', `${WIDTH}x${HEIGHT}`,
    '-r', String(FPS),
    '-i', 'pipe:0',
    '-i', mixedAudioPath,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'copy',
    '-shortest',
    '-movflags', '+faststart',
    finalMp4,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });

  let ffmpegExited = false;
  ffmpeg.on('exit', () => { ffmpegExited = true; });

  for (let frame = 0; frame < totalFrames; frame++) {
    const globalT = frame / FPS;

    // Find active scene
    let activeIdx = manifest.scenes.length - 1;
    for (let i = 0; i < manifest.scenes.length; i++) {
      const ms = manifest.scenes[i];
      if (globalT >= ms.startTime && globalT < ms.startTime + ms.duration) {
        activeIdx = i;
        break;
      }
    }

    const ms = manifest.scenes[activeIdx];
    const scene = video01.scenes[activeIdx];
    const localT = globalT - ms.startTime;

    drawBackground(ctx, globalT);

    // Subtle fade-out in last 0.25s of scene (except final scene)
    const remaining = ms.duration - localT;
    const fadeOut = activeIdx < manifest.scenes.length - 1 ? clamp(remaining / 0.22) : 1;

    ctx.save();
    ctx.globalAlpha = fadeOut;
    if (scene.type === 'hook') renderHook(ctx, scene, localT);
    else if (scene.type === 'mcp-intro') renderMcpIntro(ctx, scene, localT);
    else if (scene.type === 'comparison') renderComparison(ctx, scene, localT);
    else if (scene.type === 'dual-role') renderDualRole(ctx, scene, localT);
    else if (scene.type === 'demo-card') renderDemoCard(ctx, scene, localT);
    else if (scene.type === 'impact') renderImpact(ctx, scene, localT);
    else if (scene.type === 'cta') renderCta(ctx, scene, localT);
    ctx.restore();

    drawChrome(ctx, globalT, manifest.totalDuration, scene);
    drawSubtitle(ctx, scene.subtitle || scene.narration, localT, ms.speechDuration);

    // Grab raw RGBA pixels and write to ffmpeg stdin
    const imgData = ctx.getImageData(0, 0, WIDTH, HEIGHT);
    const buf = Buffer.from(imgData.data.buffer, imgData.data.byteOffset, imgData.data.byteLength);
    if (!ffmpegExited) {
      const ok = ffmpeg.stdin.write(buf);
      if (!ok) {
        await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
      }
    }

    if (frame % 150 === 0 || frame === totalFrames - 1) {
      console.log(`  Rendered frame ${frame + 1}/${totalFrames} (${Math.round(((frame + 1) / totalFrames) * 100)}%)`);
    }
  }

  ffmpeg.stdin.end();
  await new Promise((resolve, reject) => {
    ffmpeg.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited with code ${code}`))));
  });

  console.log(`\nSUCCESS! Final video ready at: ${finalMp4}`);
  console.log(`SRT subtitles ready at: ${srtPath}`);
}

main().catch((err) => {
  console.error('RENDER_ERROR:', err);
  process.exit(1);
});
