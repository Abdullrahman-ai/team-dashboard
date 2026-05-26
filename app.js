// ── Data ────────────────────────────────────────────────
const teamData = [
  { name: 'أحمد الغامدي',   role: 'مطور خلفية',    pct: 92, color: '#22d3ee',  initials: 'أغ', tasks: 28 },
  { name: 'سارة الشمري',   role: 'مصممة UX',       pct: 85, color: '#818cf8',  initials: 'سش', tasks: 22 },
  { name: 'خالد القحطاني', role: 'مطور واجهة',     pct: 78, color: '#fbbf24',  initials: 'خق', tasks: 19 },
  { name: 'منال الزهراني', role: 'مهندسة DevOps',  pct: 95, color: '#34d399',  initials: 'مز', tasks: 31 },
  { name: 'فهد العتيبي',   role: 'محلل بيانات',    pct: 71, color: '#fb7185',  initials: 'فع', tasks: 16 },
];

const activityData = [
  { text: '<strong>أحمد</strong> أكمل مهمة "تكامل API البوابة"',   time: 'منذ 12 دقيقة', color: '#22d3ee' },
  { text: '<strong>سارة</strong> رفعت تصاميم شاشة لوحة القيادة',   time: 'منذ 34 دقيقة', color: '#818cf8' },
  { text: '<strong>منال</strong> أطلقت النسخة v2.4.1 على الإنتاج', time: 'منذ 1 ساعة',   color: '#34d399' },
  { text: '<strong>خالد</strong> فتح issue #347 في وحدة الدفع',    time: 'منذ 2 ساعة',   color: '#fbbf24' },
  { text: '<strong>فهد</strong> أنشأ تقرير الأداء الأسبوعي',       time: 'منذ 3 ساعات',  color: '#fb7185' },
];

const modulesData = [
  { name: 'واجهة المستخدم',         pct: 88, color: '#22d3ee',  status: 'قيد المراجعة' },
  { name: 'بوابة API الأساسية',     pct: 76, color: '#818cf8',  status: 'قيد التطوير' },
  { name: 'قاعدة البيانات والبنية', pct: 95, color: '#34d399',  status: 'مكتمل' },
  { name: 'نظام المصادقة',          pct: 60, color: '#fbbf24',  status: 'قيد الاختبار' },
  { name: 'لوحة التحليلات',         pct: 42, color: '#fb7185',  status: 'في البداية' },
];

const weeklyVelocity = {
  labels: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4', 'الأسبوع 5', 'الأسبوع 6'],
  completed: [28, 35, 30, 42, 38, 46],
  planned:   [32, 32, 36, 36, 44, 44],
};

// ── Helpers ─────────────────────────────────────────────
function animateCount(el, target, suffix = '') {
  const duration = 1400;
  const start = performance.now();
  const update = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 4);
    el.textContent = Math.round(ease * target).toLocaleString('ar') + suffix;
    if (t < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

// ── Date ────────────────────────────────────────────────
function updateDate() {
  const el = document.getElementById('currentDate');
  const d = new Date();
  el.textContent = d.toLocaleDateString('ar-SA', {
    weekday: 'short', day: 'numeric', month: 'long', year: 'numeric'
  });
}
updateDate();
setInterval(updateDate, 60000);

// ── KPI Counters ─────────────────────────────────────────
document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  animateCount(el, target, suffix);
});

// ── Team List ─────────────────────────────────────────────
const teamListEl = document.getElementById('teamList');
teamData.forEach(m => {
  const div = document.createElement('div');
  div.className = 'team-member';
  div.innerHTML = `
    <div class="member-avatar" style="background:${m.color}20;color:${m.color}">${m.initials}</div>
    <div class="member-info">
      <div class="member-name">${m.name}</div>
      <div class="member-role">${m.role}</div>
    </div>
    <div class="member-stats">
      <div class="member-pct" style="color:${m.color}">${m.pct}%</div>
      <div class="member-bar-wrap">
        <div class="member-bar" style="width:${m.pct}%;background:${m.color}"></div>
      </div>
    </div>
  `;
  teamListEl.appendChild(div);
});

// ── Activity Feed ─────────────────────────────────────────
const actListEl = document.getElementById('activityList');
activityData.forEach((a, i) => {
  const div = document.createElement('div');
  div.className = 'activity-item';
  div.innerHTML = `
    <div class="activity-dot-wrap">
      <div class="activity-dot" style="background:${a.color}"></div>
      ${i < activityData.length - 1 ? '<div class="activity-line"></div>' : ''}
    </div>
    <div class="activity-body">
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>
  `;
  actListEl.appendChild(div);
});

// ── Modules List ─────────────────────────────────────────
const modulesListEl = document.getElementById('modulesList');
modulesData.forEach(m => {
  const div = document.createElement('div');
  div.className = 'module-item';
  div.innerHTML = `
    <div class="module-header">
      <span class="module-name">${m.name}</span>
      <span class="module-pct" style="color:${m.color}">${m.pct}%</span>
    </div>
    <div class="module-bar-wrap">
      <div class="module-bar" style="width:${m.pct}%;background:${m.color}"></div>
    </div>
    <div class="module-status">${m.status}</div>
  `;
  modulesListEl.appendChild(div);
});

// ── Velocity Chart (Canvas) ────────────────────────────────
function drawVelocityChart() {
  const canvas = document.getElementById('velocityChart');
  const ctx = canvas.getContext('2d');

  // HiDPI
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width  = rect.width  * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const W = rect.width;
  const H = rect.height;

  const padL = 10, padR = 20, padT = 20, padB = 32;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const n = weeklyVelocity.labels.length;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  const maxVal = 50;
  const gridLines = [0, 10, 20, 30, 40, 50];
  ctx.font = '10px IBM Plex Mono, monospace';
  ctx.textAlign = 'right';

  gridLines.forEach(v => {
    const y = padT + chartH - (v / maxVal) * chartH;
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + chartW, y);
    ctx.stroke();
  });

  // X Labels
  ctx.fillStyle = '#6b6b8a';
  ctx.textAlign = 'center';
  weeklyVelocity.labels.forEach((lbl, i) => {
    const x = padL + (i / (n - 1)) * chartW;
    ctx.fillText(lbl, x, H - 6);
  });

  function getPoints(data) {
    return data.map((v, i) => ({
      x: padL + (i / (n - 1)) * chartW,
      y: padT + chartH - (v / maxVal) * chartH,
    }));
  }

  function drawArea(pts, color) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, padT + chartH);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, padT + chartH);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, padT, 0, padT + chartH);
    grad.addColorStop(0, color + '30');
    grad.addColorStop(1, color + '00');
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawLine(pts, color) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      const mx = (pts[i-1].x + pts[i].x) / 2;
      ctx.bezierCurveTo(mx, pts[i-1].y, mx, pts[i].y, pts[i].x, pts[i].y);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }

  function drawDots(pts, color) {
    pts.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#09090f';
      ctx.fill();
    });
  }

  const planned   = getPoints(weeklyVelocity.planned);
  const completed = getPoints(weeklyVelocity.completed);

  drawArea(planned, '#fbbf24');
  drawArea(completed, '#22d3ee');
  drawLine(planned, '#fbbf24');
  drawLine(completed, '#22d3ee');
  drawDots(planned, '#fbbf24');
  drawDots(completed, '#22d3ee');
}

// Animate in after DOM paint
requestAnimationFrame(() => {
  requestAnimationFrame(drawVelocityChart);
});
window.addEventListener('resize', drawVelocityChart);

// ── Menu Toggle ──────────────────────────────────────────
document.getElementById('menuToggle').addEventListener('click', () => {
  const sidebar = document.querySelector('.sidebar');
  sidebar.style.display = sidebar.style.display === 'flex' ? 'none' : 'flex';
});

// ── Live clock update ─────────────────────────────────────
setInterval(() => {
  // Refresh activity timestamps every 60s (simulated)
}, 60000);

// ── Theme Toggle (develop branch) ─────────────────────────
(function() {
  const btn = document.createElement('button');
  btn.innerHTML = '☀️';
  btn.title = 'تبديل المظهر';
  btn.style.cssText = 'position:fixed;bottom:24px;left:24px;z-index:999;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:10px 14px;cursor:pointer;font-size:18px;transition:all .25s';
  btn.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.style.getPropertyValue('--bg') !== '#ffffff';
    if (isDark) {
      root.style.setProperty('--bg', '#ffffff');
      root.style.setProperty('--surface', '#f4f4f8');
      root.style.setProperty('--surface2', '#e8e8f0');
      root.style.setProperty('--text', '#0f0f1a');
      root.style.setProperty('--muted', '#888899');
      root.style.setProperty('--border', 'rgba(0,0,0,0.08)');
      btn.innerHTML = '🌙';
    } else {
      root.style.setProperty('--bg', '#09090f');
      root.style.setProperty('--surface', '#10101a');
      root.style.setProperty('--surface2', '#16162a');
      root.style.setProperty('--text', '#e2e2f0');
      root.style.setProperty('--muted', '#6b6b8a');
      root.style.setProperty('--border', 'rgba(255,255,255,0.07)');
      btn.innerHTML = '☀️';
    }
    setTimeout(drawVelocityChart, 50);
  });
  document.body.appendChild(btn);
})();
