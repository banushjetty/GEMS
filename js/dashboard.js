const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    localStorage.removeItem(key);
  }
};

const DEFAULT_API_BASE = 'http://localhost:4000';

const els = {
  apiBaseUrl: document.getElementById('apiBaseUrl'),
  saveApiBaseUrl: document.getElementById('saveApiBaseUrl'),
  menu: document.getElementById('menu'),
  userBadge: document.getElementById('userBadge'),
  logoutBtn: document.getElementById('logoutBtn'),
  refreshBtn: document.getElementById('refreshBtn'),
  viewTitle: document.getElementById('viewTitle'),

  sidebar: document.getElementById('sidebar'),
  sidebarToggle: document.getElementById('sidebarToggle'),
  searchInput: document.getElementById('searchInput'),
  notificationsBtn: document.getElementById('notificationsBtn'),
  notificationBadge: document.getElementById('notificationBadge'),
  profileBtn: document.getElementById('profileBtn'),
  profileMenu: document.getElementById('profileMenu'),
  themeToggle: document.getElementById('themeToggle'),

  loginView: document.getElementById('loginView'),
  loginForm: document.getElementById('loginForm'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),

  dashboardView: document.getElementById('dashboardView'),

  view: document.getElementById('view'),
  viewHeading: document.getElementById('viewHeading'),
  viewMeta: document.getElementById('viewMeta'),
  output: document.getElementById('output'),

  submissionView: document.getElementById('submissionView'),
  submissionForm: document.getElementById('submissionForm'),
  assignmentId: document.getElementById('assignmentId'),
  fileUrl: document.getElementById('fileUrl'),
  submissionOutput: document.getElementById('submissionOutput')
};

let state = {
  apiBaseUrl: storage.get('portal.apiBaseUrl', DEFAULT_API_BASE),
  token: storage.get('portal.token', null),
  user: storage.get('portal.user', null),
  menus: null,
  activeKey: null,
  lastViewRunner: null,
  theme: storage.get('portal.theme', 'dark'),
  sidebarCollapsed: false
};

function roleName(roleId) {
  return roleId === 1 ? 'Admin' : roleId === 2 ? 'Teacher' : roleId === 3 ? 'Student' : roleId === 4 ? 'Parent' : 'Unknown';
}

function setVisible(el, visible) {
  if (visible) el.removeAttribute('hidden');
  else el.setAttribute('hidden', 'hidden');
}

function setTitle(title) {
  els.viewTitle.textContent = title;
}

function jsonPretty(value) {
  return JSON.stringify(value, null, 2);
}

async function apiFetch(path, { method = 'GET', body = null } = {}) {
  const url = state.apiBaseUrl.replace(/\/$/, '') + path;
  const headers = { 'Content-Type': 'application/json' };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;

  const resp = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null
  });

  const text = await resp.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }

  if (!resp.ok) {
    const message = data && data.error ? data.error : `HTTP ${resp.status}`;
    throw new Error(message);
  }
  return data;
}

async function loadMenus() {
  if (state.menus) return state.menus;
  const resp = await fetch('./config/sidebar-menus.json');
  const data = await resp.json();
  state.menus = data && data.roles ? data.roles : null;
  return state.menus;
}

function menuItemsForRole(roleId) {
  const roles = state.menus || {};
  const entry = roles[String(roleId)];
  const list = entry && Array.isArray(entry.sidebar) ? entry.sidebar : [];

  // Only show keys implemented for each role (avoid dead links).
  const allowedByRole = {
    1: new Set(['dashboard', 'users']),
    2: new Set(['dashboard', 'classes', 'grades']),
    3: new Set(['dashboard', 'grades', 'assignments', 'submissions']),
    4: new Set(['dashboard', 'grades', 'attendance'])
  };

  const allowed = allowedByRole[roleId] || new Set(['dashboard']);
  return list.filter((x) => x && allowed.has(x.key));
}

function renderMenu(items) {
  els.menu.innerHTML = '';
  if (!items.length) {
    const div = document.createElement('div');
    div.className = 'menu__hint';
    div.textContent = state.user ? 'No menu items for this role yet.' : 'Login to see menu.';
    els.menu.appendChild(div);
    return;
  }

  for (const item of items) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'menu__item';
    btn.dataset.key = item.key;
    btn.textContent = item.label;
    btn.setAttribute('aria-current', item.key === state.activeKey ? 'page' : 'false');
    btn.addEventListener('click', () => setActiveView(item.key));
    els.menu.appendChild(btn);
  }
}

function updateMenuCurrent() {
  const nodes = els.menu.querySelectorAll('.menu__item');
  nodes.forEach((n) => n.setAttribute('aria-current', n.dataset.key === state.activeKey ? 'page' : 'false'));
}

function setAuth({ token, user }) {
  state.token = token;
  state.user = user;
  storage.set('portal.token', token);
  storage.set('portal.user', user);
}

function clearAuth() {
  state.token = null;
  state.user = null;
  storage.remove('portal.token');
  storage.remove('portal.user');
}

function logout() {
  clearAuth();
  renderMenu([]);
  setVisible(els.userBadge, false);
  setVisible(els.logoutBtn, false);
  setVisible(els.refreshBtn, false);
  setVisible(els.view, false);
  setVisible(els.dashboardView, false);
  setVisible(els.loginView, true);
  setTitle('Login');
  hideProfileMenu();
}

async function setActiveView(key) {
  state.activeKey = key;
  updateMenuCurrent();
  setVisible(els.submissionView, false);
  setVisible(els.view, false);
  setVisible(els.dashboardView, false);
  setVisible(els.loginView, false);
  setVisible(els.refreshBtn, true);

  if (key === 'dashboard') {
    setVisible(els.dashboardView, true);
    setTitle('Dashboard');
    renderDashboard(Number(state.user.roleId));
    // TODO: Load dashboard data from API
  } else {
    setVisible(els.view, true);
    const runner = viewRunner(key);
    state.lastViewRunner = runner;
    await runner();
  }
}

function showOutput(title, meta, data) {
  els.viewHeading.textContent = title;
  els.viewMeta.textContent = meta || '';
  els.output.textContent = jsonPretty(data);
}

function setTheme(theme) {
  state.theme = theme;
  storage.set('portal.theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
}

function toggleTheme() {
  const newTheme = state.theme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

function toggleSidebar() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  if (state.sidebarCollapsed) {
    els.sidebar.classList.add('collapsed');
  } else {
    els.sidebar.classList.remove('collapsed');
  }
}

function toggleProfileMenu() {
  const isHidden = els.profileMenu.hasAttribute('hidden');
  setVisible(els.profileMenu, isHidden);
}

function hideProfileMenu() {
  setVisible(els.profileMenu, false);
}

function filterMenu(query) {
  const items = els.menu.querySelectorAll('.menu__item');
  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    const visible = text.includes(query.toLowerCase());
    item.style.display = visible ? '' : 'none';
  });
}

function renderDashboard(roleId) {
  els.dashboardView.innerHTML = '';
  const cards = getDashboardCards(roleId);
  cards.forEach(card => {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.innerHTML = `
      <h3 class="card__title">${card.title}</h3>
      <p class="card__hint">${card.description}</p>
      <div class="card__content">${card.content}</div>
    `;
    els.dashboardView.appendChild(cardEl);
  });
  loadDashboardData(roleId);
}

async function loadDashboardData(roleId) {
  try {
    if (roleId === 1) { // Admin
      // Placeholder: Fetch admin data
      // const users = await apiFetch('/v1/admin/users');
      // const revenue = await apiFetch('/v1/admin/revenue');
      // const health = await apiFetch('/v1/health');
      document.getElementById('admin-users-count').textContent = 'Placeholder: 150 users';
      document.getElementById('admin-revenue').textContent = 'Placeholder: $12,000';
      document.getElementById('admin-health').textContent = 'Placeholder: All systems operational';
    } else if (roleId === 3) { // Student
      // Placeholder: Fetch student data
      // const progress = await apiFetch('/v1/student/progress');
      // const deadlines = await apiFetch('/v1/student/deadlines');
      // const grades = await apiFetch('/v1/student/grades');

      // Course Progress
      const progressPercent = 75; // Placeholder
      document.getElementById('course-progress-bar').style.width = `${progressPercent}%`;
      document.getElementById('course-progress-text').textContent = `${progressPercent}% Complete`;

      // Upcoming Deadlines
      const deadlines = [
        { title: 'Math Assignment', due: 'Tomorrow' },
        { title: 'Science Exam', due: 'In 3 days' },
        { title: 'History Essay', due: 'Next week' }
      ]; // Placeholder
      const deadlineList = document.getElementById('upcoming-deadlines');
      if (deadlines.length === 0) {
        deadlineList.innerHTML = '<li>No upcoming deadlines!</li>';
      } else {
        deadlineList.innerHTML = deadlines.map(d => `<li><strong>${d.title}</strong> - Due ${d.due}</li>`).join('');
      }

      // Grade Summary Chart
      const ctx = document.getElementById('grade-chart').getContext('2d');
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Math', 'Science', 'History', 'English'],
          datasets: [{
            label: 'Grades',
            data: [85, 92, 78, 88], // Placeholder grades
            backgroundColor: 'rgba(79, 140, 255, 0.6)',
            borderColor: 'rgba(79, 140, 255, 1)',
            borderWidth: 1
          }]
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
              max: 100
            }
          },
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });
    } else if (roleId === 4) { // Parent
      // Placeholder: Fetch parent data
      // const children = await apiFetch('/v1/parent/children');
      // const attendance = await apiFetch('/v1/parent/attendance');
      // const fees = await apiFetch('/v1/parent/fees');
      document.getElementById('parent-children').textContent = 'Placeholder: Select child: John Doe';
      document.getElementById('parent-attendance').textContent = 'Placeholder: 95% attendance';
      document.getElementById('parent-fees').textContent = 'Placeholder: Paid';
    } else { // Teacher
      // Placeholder: Fetch teacher data
      // const classes = await apiFetch('/v1/teacher/classes');
      // const activities = await apiFetch('/v1/teacher/activities');
      document.getElementById('teacher-classes').textContent = 'Placeholder: Teaching 3 classes';
      document.getElementById('teacher-activities').textContent = 'Placeholder: 5 new submissions';
    }
  } catch (err) {
    console.error('Failed to load dashboard data:', err);
    // Show error in cards
  }
}

function getDashboardCards(roleId) {
  const cards = [];
  if (roleId === 1) { // Admin
    cards.push({
      title: 'Total Users',
      description: 'Overview of all users in the system',
      content: '<div id="admin-users-count">Loading...</div>' // Placeholder for API call
    });
    cards.push({
      title: 'Revenue',
      description: 'Monthly revenue statistics',
      content: '<div id="admin-revenue">Loading...</div>' // Placeholder
    });
    cards.push({
      title: 'System Health',
      description: 'Current system status',
      content: '<div id="admin-health">Loading...</div>' // Placeholder
    });
  } else if (roleId === 3) { // Student
    cards.push({
      title: 'Course Progress',
      description: 'Your current course completion status',
      content: '<div class="progress-container"><div class="progress-bar" id="course-progress-bar"></div><span id="course-progress-text">Loading...</span></div>'
    });
    cards.push({
      title: 'Upcoming Deadlines',
      description: 'Assignments and exams due soon',
      content: '<ul id="upcoming-deadlines" class="deadline-list"><li>Loading...</li></ul>'
    });
    cards.push({
      title: 'Grade Summary',
      description: 'Your latest grades overview',
      content: '<canvas id="grade-chart" width="400" height="200"></canvas>'
    });
  } else if (roleId === 4) { // Parent
    cards.push({
      title: 'Children Overview',
      description: 'Select a child to view details',
      content: '<div id="parent-children">Loading...</div>' // Placeholder
    });
    cards.push({
      title: 'Recent Attendance',
      description: 'Attendance records for your children',
      content: '<div id="parent-attendance">Loading...</div>' // Placeholder
    });
    cards.push({
      title: 'Fee Payment Status',
      description: 'Current payment status and options',
      content: '<div id="parent-fees">Loading...</div><button class="btn" id="pay-now-btn">Pay Now</button>' // Placeholder
    });
  } else { // Teacher or General
    cards.push({
      title: 'My Classes',
      description: 'Classes you are teaching',
      content: '<div id="teacher-classes">Loading...</div>' // Placeholder
    });
    cards.push({
      title: 'Recent Activities',
      description: 'Latest updates and notifications',
      content: '<div id="teacher-activities">Loading...</div>' // Placeholder
    });
  }
  return cards;
}

function viewRunner(key) {
  if (key === 'users') {
    return async () => {
      try {
        const data = await apiFetch('/v1/admin/users');
        showOutput('User Management', 'GET /v1/admin/users', data);
      } catch (err) {
        showError('User Management', err);
      }
    };
  }

  if (key === 'classes') {
    return async () => {
      try {
        const roleId = state.user && Number(state.user.roleId);
        if (roleId === 2) {
          const data = await apiFetch('/v1/teacher/classes');
          showOutput('My Classes', 'GET /v1/teacher/classes', data);
          return;
        }
        showOutput('Classes', 'Not implemented for this role yet.', { ok: true });
      } catch (err) {
        showError('Classes', err);
      }
    };
  }

  if (key === 'grades') {
    return async () => {
      try {
        const roleId = state.user && Number(state.user.roleId);
        if (roleId === 3) {
          const data = await apiFetch('/v1/student/grades');
          showOutput('My Grades', 'GET /v1/student/grades', data);
          return;
        }
        if (roleId === 2) {
          const cls = await apiFetch('/v1/teacher/classes');
          const first = cls.classes && cls.classes[0];
          if (!first) return showOutput('Gradebook', 'No classes assigned', cls);
          const data = await apiFetch(`/v1/teacher/classes/${first.class_id}/grades`);
          showOutput('Gradebook', `GET /v1/teacher/classes/${first.class_id}/grades`, data);
          return;
        }
        if (roleId === 4) {
          const kids = await apiFetch('/v1/parent/children');
          const child = kids.children && kids.children[0];
          if (!child) return showOutput('Child Grades', 'No linked child', kids);
          const data = await apiFetch(`/v1/parent/children/${child.user_id}/grades`);
          showOutput('Child Grades', `GET /v1/parent/children/${child.user_id}/grades`, data);
          return;
        }
        showOutput('Grades', 'Not implemented for this role yet.', { ok: true });
      } catch (err) {
        showError('Grades', err);
      }
    };
  }

  if (key === 'assignments') {
    return async () => {
      try {
        const roleId = state.user && Number(state.user.roleId);
        if (roleId !== 3) return showOutput('Assignments', 'Only available for Students.', { ok: true });
        const data = await apiFetch('/v1/student/assignments');
        showOutput('Assignments', 'GET /v1/student/assignments', data);
      } catch (err) {
        showError('Assignments', err);
      }
    };
  }

  if (key === 'submissions') {
    return async () => {
      const roleId = state.user && Number(state.user.roleId);
      if (roleId !== 3) {
        showOutput('Submissions', 'Only available for Students.', { ok: true });
        return;
      }
      setVisible(els.view, false);
      setVisible(els.submissionView, true);
      els.submissionOutput.textContent = '';
      setTitle('Upload Submission');
    };
  }

  if (key === 'attendance') {
    return async () => {
      try {
        const roleId = state.user && Number(state.user.roleId);
        if (roleId !== 4) return showOutput('Attendance', 'Only available for Parents.', { ok: true });
        const kids = await apiFetch('/v1/parent/children');
        const child = kids.children && kids.children[0];
        if (!child) return showOutput('Child Attendance', 'No linked child', kids);
        const data = await apiFetch(`/v1/parent/children/${child.user_id}/attendance`);
        showOutput('Child Attendance', `GET /v1/parent/children/${child.user_id}/attendance`, data);
      } catch (err) {
        showError('Attendance', err);
      }
    };
  }

  return async () => showOutput('View', 'Not implemented.', { key });
}

async function init() {
  // Ensure we start with a sane API base URL (avoid stale stored URLs)
  if (!state.apiBaseUrl || state.apiBaseUrl.includes('4000')) {
    state.apiBaseUrl = DEFAULT_API_BASE;
    storage.set('portal.apiBaseUrl', state.apiBaseUrl);
  }

  els.apiBaseUrl.value = state.apiBaseUrl;
  els.saveApiBaseUrl.addEventListener('click', () => {
    state.apiBaseUrl = (els.apiBaseUrl.value || '').trim() || DEFAULT_API_BASE;
    storage.set('portal.apiBaseUrl', state.apiBaseUrl);
  });

  els.refreshBtn.addEventListener('click', async () => {
    if (state.lastViewRunner) await state.lastViewRunner();
  });

  els.loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = (els.email.value || '').trim();
    const password = els.password.value || '';

    try {
      const data = await apiFetch('/v1/auth/login', { method: 'POST', body: { email, password } });
      setAuth({ token: data.token, user: data.user });

      await loadMenus();
      const items = menuItemsForRole(Number(data.user.roleId));
      renderMenu(items);
      els.userBadge.textContent = `${data.user.name} • ${roleName(Number(data.user.roleId))} • ${data.user.email}`;
      els.userBadge.removeAttribute('hidden');
      els.logoutBtn.removeAttribute('hidden');

      setTitle('Dashboard');
      setVisible(els.loginView, false);

      state.activeKey = items[0] ? items[0].key : 'dashboard';
      await setActiveView(state.activeKey);
    } catch (err) {
      alert(err && err.message ? err.message : 'Login failed');
    }
  });

  els.submissionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const assignmentId = Number(els.assignmentId.value);
    const fileUrl = (els.fileUrl.value || '').trim();

    if (!Number.isFinite(assignmentId) || assignmentId <= 0) return alert('Invalid Assignment ID');
    if (!fileUrl) return alert('Missing File URL');

    try {
      const data = await apiFetch('/v1/student/submissions', {
        method: 'POST',
        body: { assignmentId, fileUrl }
      });
      els.submissionOutput.textContent = jsonPretty(data);
    } catch (err) {
      els.submissionOutput.textContent = jsonPretty({ error: err && err.message ? err.message : String(err) });
    }
  });

  els.logoutBtn.addEventListener('click', logout);

  // New event listeners
  els.sidebarToggle.addEventListener('click', toggleSidebar);
  els.themeToggle.addEventListener('click', toggleTheme);
  els.profileBtn.addEventListener('click', toggleProfileMenu);
  document.addEventListener('click', (e) => {
    if (!els.profileBtn.contains(e.target) && !els.profileMenu.contains(e.target)) {
      hideProfileMenu();
    }
  });
  els.searchInput.addEventListener('input', (e) => {
    filterMenu(e.target.value);
  });
  els.notificationsBtn.addEventListener('click', () => {
    alert('Notifications feature coming soon!');
  });
  els.profileMenu.addEventListener('click', (e) => {
    if (e.target.id === 'logoutItem') {
      logout();
    } else if (e.target.id === 'profileItem') {
      alert('Profile page coming soon!');
    } else if (e.target.id === 'settingsItem') {
      alert('Settings page coming soon!');
    }
  });

  // Initialize theme
  setTheme(state.theme);

  await loadMenus();

  if (state.token && state.user) {
    try {
      const me = await apiFetch('/v1/me');
      const items = menuItemsForRole(Number(me.user.roleId));
      renderMenu(items);
      els.userBadge.textContent = `${state.user.name} • ${roleName(Number(state.user.roleId))} • ${state.user.email}`;
      els.userBadge.removeAttribute('hidden');
      els.logoutBtn.removeAttribute('hidden');
      setVisible(els.loginView, false);
      state.activeKey = items[0] ? items[0].key : 'dashboard';
      await setActiveView(state.activeKey);
    } catch {
      clearAuth();
      renderMenu([]);
    }
  } else {
    renderMenu([]);
  }
}

init();
