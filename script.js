/* ================================================================
   WellPath AI – Dashboard JavaScript
   ================================================================ */

// ── Navigation ────────────────────────────────────────────────
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const sectionId = item.dataset.section;
    if (!sectionId) return;

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');

    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('section-' + sectionId);
    if (target) target.classList.add('active');
  });
});

// Sidebar toggle (mobile)
document.getElementById('sidebarToggle')?.addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── Date ──────────────────────────────────────────────────────
(function() {
  const el = document.getElementById('currentDate');
  if (!el) return;
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = new Date().toLocaleDateString('en-US', opts);
})();

// ── Time filter buttons ───────────────────────────────────────
document.querySelectorAll('.tf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.time-filter').querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── Filter tabs ───────────────────────────────────────────────
document.querySelectorAll('.ftab').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.closest('.filter-tabs').querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── Circular Progress (Burnout) ───────────────────────────────
function setCircularProgress(circleEl, value, max) {
  const r = 32;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (value / max) * circumference;
  circleEl.style.strokeDasharray = circumference;
  circleEl.style.strokeDashoffset = circumference;
  setTimeout(() => { circleEl.style.strokeDashoffset = offset; }, 300);
}

const burnoutCircle = document.getElementById('burnoutCircle');
if (burnoutCircle) setCircularProgress(burnoutCircle, 72, 100);

// ── Sparkline Chart ───────────────────────────────────────────
function drawSparkline(canvasId, data, color) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  new Chart(canvas, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
        fill: true,
        backgroundColor: color.replace(')', ', 0.08)').replace('rgb', 'rgba')
      }]
    },
    options: {
      responsive: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      animation: { duration: 1000 }
    }
  });
}

drawSparkline('productivitySparkline', [78, 80, 77, 83, 81, 85, 84], 'rgb(59, 130, 246)');

// ── Burnout Chart ─────────────────────────────────────────────
function initBurnoutChart() {
  const ctx = document.getElementById('burnoutChart');
  if (!ctx) return;
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Team Avg',
          data: [52, 55, 58, 61, 64, 60, 67],
          borderColor: '#7C3AED',
          backgroundColor: 'rgba(124,58,237,0.06)',
          borderWidth: 2.5,
          pointBackgroundColor: '#7C3AED',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Alex',
          data: [58, 60, 65, 67, 70, 66, 72],
          borderColor: '#EC4899',
          backgroundColor: 'rgba(236,72,153,0.05)',
          borderWidth: 2.5,
          pointBackgroundColor: '#EC4899',
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: 'rgba(255,255,255,0.95)',
          titleColor: '#0F172A',
          bodyColor: '#64748B',
          borderColor: '#E8EDF2',
          borderWidth: 1,
          padding: 12,
          cornerRadius: 10,
          boxPadding: 5
        },
        annotation: {
          annotations: {
            threshold: {
              type: 'line',
              yMin: 65, yMax: 65,
              borderColor: 'rgba(239,68,68,0.4)',
              borderWidth: 1.5,
              borderDash: [5, 5],
              label: {
                content: 'Burnout Threshold',
                display: true,
                position: 'end',
                color: '#EF4444',
                font: { size: 10, weight: '600' }
              }
            }
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(232,237,242,0.6)', drawBorder: false },
          ticks: { font: { size: 12 }, color: '#94A3B8' }
        },
        y: {
          min: 40, max: 100,
          grid: { color: 'rgba(232,237,242,0.6)', drawBorder: false },
          ticks: { font: { size: 12 }, color: '#94A3B8' }
        }
      },
      interaction: { mode: 'nearest', axis: 'x', intersect: false }
    }
  });
}

// ── Burnout Donut ─────────────────────────────────────────────
function initBurnoutDonut() {
  const ctx = document.getElementById('burnoutDonut');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['High Risk', 'Moderate', 'Healthy'],
      datasets: [{
        data: [24, 41, 35],
        backgroundColor: ['rgba(239,68,68,0.8)', 'rgba(245,158,11,0.8)', 'rgba(34,197,94,0.8)'],
        borderWidth: 0,
        borderRadius: 4,
        spacing: 3
      }]
    },
    options: {
      responsive: true,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(255,255,255,0.95)',
          titleColor: '#0F172A',
          bodyColor: '#64748B',
          borderColor: '#E8EDF2',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8
        }
      },
      animation: { animateRotate: true, duration: 1200 }
    }
  });
}

// ── Weekly Bar Chart ──────────────────────────────────────────
function initWeeklyBar() {
  const ctx = document.getElementById('weeklyBar');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      datasets: [{
        label: 'Burnout Index',
        data: [58, 63, 70, 72, 67],
        backgroundColor: [
          'rgba(99,102,241,0.7)', 'rgba(99,102,241,0.7)',
          'rgba(239,68,68,0.7)', 'rgba(239,68,68,0.85)',
          'rgba(245,158,11,0.7)'
        ],
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(255,255,255,0.95)',
          titleColor: '#0F172A',
          bodyColor: '#64748B',
          borderColor: '#E8EDF2',
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8
        }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 }, color: '#94A3B8' } },
        y: { min: 40, max: 90, grid: { color: 'rgba(232,237,242,0.5)' }, ticks: { font: { size: 11 }, color: '#94A3B8' } }
      }
    }
  });
}

// Lazy-init charts when sections become visible
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', () => {
    const sec = item.dataset.section;
    if (sec === 'analytics') {
      setTimeout(() => {
        initBurnoutChart();
        initBurnoutDonut();
        initWeeklyBar();
      }, 100);
    }
  });
});

// ── Sentiment Data ────────────────────────────────────────────
const sentimentData = [
  {
    name: 'Sarah K.', avatar: 'S', avatarBg: '#E8F4FD', avatarColor: '#3B82F6',
    type: '📧 Email', time: '10:30 AM',
    text: '"The new project roadmap looks great! Really excited about where this is heading."',
    sentiment: 'positive', sentimentLabel: '😊 Positive'
  },
  {
    name: 'Marcus J.', avatar: 'M', avatarBg: '#FEF3C7', avatarColor: '#D97706',
    type: '💬 Slack', time: '11:45 AM',
    text: '"I\'ll review the specs by EOD. No major concerns so far."',
    sentiment: 'neutral', sentimentLabel: '😐 Neutral'
  },
  {
    name: 'Priya S.', avatar: 'P', avatarBg: '#FCE7F3', avatarColor: '#EC4899',
    type: '📧 Email', time: '1:15 PM',
    text: '"I\'m really overwhelmed with the Q2 deadlines. Can we extend the timeline by a week?"',
    sentiment: 'stressed', sentimentLabel: '😰 Stressed'
  },
  {
    name: 'David L.', avatar: 'D', avatarBg: '#ECFDF5', avatarColor: '#10B981',
    type: '🎥 Meeting', time: '2:00 PM',
    text: '"The campaign results exceeded expectations. Team morale is high right now."',
    sentiment: 'positive', sentimentLabel: '😊 Positive'
  }
];

function renderSentiment() {
  const list = document.getElementById('sentimentList');
  if (!list) return;
  list.innerHTML = sentimentData.map(item => `
    <div class="sentiment-item">
      <div class="si-avatar" style="background:${item.avatarBg};color:${item.avatarColor}">${item.avatar}</div>
      <div class="si-content">
        <div class="si-top">
          <span class="si-name">${item.name}</span>
          <span class="si-type">${item.type}</span>
          <span class="si-time">${item.time}</span>
        </div>
        <div class="si-text">${item.text}</div>
        <span class="si-tag ${item.sentiment}">${item.sentimentLabel}</span>
      </div>
    </div>
  `).join('');
}

// Init sentiment when section loads
document.querySelector('[data-section="sentiment"]')?.addEventListener('click', () => {
  setTimeout(renderSentiment, 50);
});

// ── Task Manager ──────────────────────────────────────────────
const defaultTasks = [
  { id: 1, title: 'Submit Q2 OKR review', priority: 'fixed',    done: false },
  { id: 2, title: 'Review Priya\'s design handoff', priority: 'fixed',    done: false },
  { id: 3, title: 'Weekly team sync prep',  priority: 'flexible', done: false },
  { id: 4, title: 'Update project roadmap', priority: 'flexible', done: true  },
  { id: 5, title: 'Read AI ethics article', priority: 'low',      done: false },
];

let tasks = [...defaultTasks];

function renderTasks() {
  const cats = { fixed: [], flexible: [], low: [] };
  tasks.forEach(t => cats[t.priority].push(t));

  ['fixed', 'flexible', 'low'].forEach(priority => {
    const listEl = document.getElementById(
      priority === 'fixed' ? 'fixedTasks' :
      priority === 'flexible' ? 'flexibleTasks' : 'lowTasks'
    );
    const countEl = document.getElementById(
      priority === 'fixed' ? 'fixedCount' :
      priority === 'flexible' ? 'flexCount' : 'lowCount'
    );

    if (!listEl) return;
    listEl.innerHTML = cats[priority].map(task => `
      <div class="task-item ${task.done ? 'done' : ''}" data-id="${task.id}">
        <div class="task-check ${task.done ? 'checked' : ''}" onclick="toggleTask(${task.id})"></div>
        <div class="task-body">
          <div class="task-title">${task.title}</div>
          <div class="task-meta">
            <span class="task-priority-tag ${task.priority}">${
              task.priority === 'fixed' ? '🔴 Fixed' :
              task.priority === 'flexible' ? '🟡 Flexible' : '🟢 Low'
            }</span>
          </div>
        </div>
        <button class="task-del" onclick="deleteTask(${task.id})">×</button>
      </div>
    `).join('') || '<div style="padding:16px;text-align:center;font-size:12px;color:var(--text-tertiary);">No tasks here</div>';

    if (countEl) countEl.textContent = cats[priority].filter(t => !t.done).length;
  });
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

document.getElementById('addTaskBtn')?.addEventListener('click', () => {
  const input = document.getElementById('taskInput');
  const priorityEl = document.getElementById('taskPriority');
  const title = input?.value.trim();
  if (!title) return;

  const newTask = {
    id: Date.now(),
    title,
    priority: priorityEl?.value || 'flexible',
    done: false
  };

  tasks.unshift(newTask);
  renderTasks();
  if (input) input.value = '';
});

document.getElementById('taskInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('addTaskBtn')?.click();
});

document.querySelector('[data-section="tasks"]')?.addEventListener('click', () => {
  setTimeout(renderTasks, 50);
});

// ── Chat (Burnout Buddy) ──────────────────────────────────────
const chatResponses = {
  'overwhelmed': [
    "I hear you, Alex. Feeling overwhelmed is a signal worth listening to. 💙\n\nBased on your data: you've had 5 meetings, 12 open tasks, and your stress indicators are elevated. Let's try a 5-minute reset — close non-essential tabs and take 5 deep breaths.\n\nWant me to block 30 minutes of focus time on your calendar?",
    "That's valid. Your workload index is currently at 'High' — that's above your weekly average by 23%.\n\nHere's what I'd suggest:\n→ Defer 2 low-priority tasks\n→ Communicate deadline concerns to your team\n→ Take a 10-minute walk\n\nShall I draft that message for you?"
  ],
  'burnout': [
    "📊 Your burnout score this week is **72/100** — which is in the 'High Risk' zone.\n\nKey contributors:\n→ 18% increase in meeting load\n→ Context switching 67× today\n→ Lower sentiment detected in recent emails\n\nAction plan: schedule a no-meeting afternoon this week. Your score tends to drop 15–20 points after recovery periods.",
    "Burnout trend shows a consistent upward trajectory since Tuesday. The biggest factor? Meeting density.\n\nYou have 5 meetings today vs your weekly average of 2.8. Consider blocking Tuesday and Thursday mornings as deep-work time."
  ],
  'tip': [
    "🌱 Wellness tip for today:\n\n**The 20-20-20 Rule** — every 20 minutes, look at something 20 feet away for 20 seconds. It reduces eye strain significantly.\n\nAlso: you haven't taken a break in 94 minutes. Your data suggests a short walk improves your afternoon productivity by 28%.",
    "💧 Hydration check — are you drinking enough water? Dehydration is one of the most overlooked causes of afternoon fatigue.\n\nAlso, your mood data shows a pattern: you feel most energized after lunch on days you eat away from your desk. Just something to consider! 😊"
  ],
  'tasks': [
    "Let me help you prioritize. Based on your current energy level (Fatigued) and deadline proximity:\n\n🔴 **Do now:** Submit Q2 OKR review (due today)\n🟡 **Do after break:** Review Priya's design handoff\n🟢 **Defer:** Read AI ethics article (flexible deadline)\n\nWant me to auto-sort your task list by energy-weighted priority?",
    "Smart prioritization for the rest of your day:\n\n1. **High energy tasks** → do these first after a break\n2. **Administrative tasks** → group them into a 30-min block\n3. **Learning tasks** → save for low-energy windows\n\nYour peak focus window tomorrow is 9–11 AM. Block it now?"
  ],
  'default': [
    "That's a great question! I'm analyzing your patterns and will have insights for you shortly. In the meantime, remember: your well-being is a priority, not an afterthought. 💙",
    "I understand. Based on your recent activity, I'm noticing some signs of fatigue. Have you considered taking a short break? Even 5–10 minutes can significantly improve focus and reduce stress indicators.",
    "Thanks for sharing that. I'm here to help you navigate your wellness journey. Would you like me to analyze a specific aspect of your productivity or burnout patterns?"
  ]
};

function getResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('overwhelm') || lower.includes('stressed') || lower.includes('stress')) return chatResponses.overwhelmed;
  if (lower.includes('burnout') || lower.includes('trend') || lower.includes('score')) return chatResponses.burnout;
  if (lower.includes('tip') || lower.includes('advice') || lower.includes('wellness') || lower.includes('suggest')) return chatResponses.tip;
  if (lower.includes('task') || lower.includes('prioriti') || lower.includes('todo')) return chatResponses.tasks;
  return chatResponses.default;
}

function addMessage(text, isUser = false) {
  const window_ = document.getElementById('chatWindow');
  if (!window_) return;

  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${isUser ? 'user' : 'assistant'}`;
  bubble.innerHTML = `
    <div class="cb-avatar">${isUser ? 'A' : '🤖'}</div>
    <div class="cb-content">
      <div class="cb-name">${isUser ? 'You' : 'Burnout Buddy'}</div>
      <div class="cb-text">${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</div>
      <div class="cb-time">${time}</div>
    </div>
  `;

  window_.appendChild(bubble);
  window_.scrollTop = window_.scrollHeight;
}

function addTypingIndicator() {
  const window_ = document.getElementById('chatWindow');
  if (!window_) return null;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble assistant typing-bubble';
  bubble.id = 'typingIndicator';
  bubble.innerHTML = `
    <div class="cb-avatar">🤖</div>
    <div class="cb-content">
      <div class="cb-name">Burnout Buddy</div>
      <div class="cb-text">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;

  window_.appendChild(bubble);
  window_.scrollTop = window_.scrollHeight;
  return bubble;
}

function sendMessage(text) {
  if (!text.trim()) return;
  addMessage(text, true);

  const typingBubble = addTypingIndicator();
  const responses = getResponse(text);
  const response = responses[Math.floor(Math.random() * responses.length)];

  const delay = 1200 + Math.random() * 800;

  setTimeout(() => {
    typingBubble?.remove();
    addMessage(response, false);
  }, delay);
}

document.getElementById('chatSend')?.addEventListener('click', () => {
  const input = document.getElementById('chatInput');
  const text = input?.value.trim();
  if (!text) return;
  sendMessage(text);
  if (input) input.value = '';
});

document.getElementById('chatInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const input = e.target;
    const text = input.value.trim();
    if (!text) return;
    sendMessage(text);
    input.value = '';
  }
});

window.sendSuggestion = function(btn) {
  sendMessage(btn.textContent);
  btn.disabled = true;
  btn.style.opacity = '0.5';
  setTimeout(() => { btn.disabled = false; btn.style.opacity = ''; }, 3000);
};

// ── Burnout Score Simulation ──────────────────────────────────
function simulateBurnoutUpdate() {
  const valueEl = document.getElementById('burnoutValue');
  const circle  = document.getElementById('burnoutCircle');
  if (!valueEl || !circle) return;

  let current = 72;
  const drift = () => {
    const delta = (Math.random() - 0.4) * 2;
    current = Math.max(40, Math.min(95, current + delta));
    const rounded = Math.round(current);
    valueEl.textContent = rounded;
    setCircularProgress(circle, rounded, 100);
  };

  setInterval(drift, 8000);
}

// ── Mood Rotation ─────────────────────────────────────────────
const moods = [
  { emoji: '😊', label: 'Energetic',  orb: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)' },
  { emoji: '😐', label: 'Neutral',    orb: 'linear-gradient(135deg,#F8FAFC,#E2E8F0)' },
  { emoji: '😔', label: 'Drained',    orb: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)' },
  { emoji: '😓', label: 'Fatigued',   orb: 'linear-gradient(135deg,#FFFBEB,#FEF9C3)' },
  { emoji: '😤', label: 'Frustrated', orb: 'linear-gradient(135deg,#FFF1F2,#FFE4E6)' },
];

// ── Initialization ────────────────────────────────────────────
(function init() {
  // Animate progress bar on page load
  setTimeout(() => {
    document.querySelectorAll('.progress-bar-fill').forEach(el => {
      const w = el.style.width;
      el.style.width = '0';
      setTimeout(() => { el.style.width = w; }, 100);
    });
  }, 400);

  // Init circular progress
  if (burnoutCircle) setCircularProgress(burnoutCircle, 72, 100);

  // Start burnout simulation
  simulateBurnoutUpdate();

  // Render tasks on load for the tasks section
  renderTasks();
  renderSentiment();
})();
