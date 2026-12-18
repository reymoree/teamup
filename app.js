// TeamUp — client-side data layer (localStorage)

const STORAGE = {
  users: 'teamup_users',
  session: 'teamup_session',
  teams: 'teamup_teams',
  applications: 'teamup_applications',   // applications TO teams
  lookingPosts: 'teamup_looking_posts', // "I'm looking for a team" posts
};

// ---------- helpers ----------
function load(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function avatarColor(name) {
  const colors = [
    'from-pink-400 to-rose-500',
    'from-cyan-400 to-blue-500',
    'from-amber-400 to-orange-500',
    'from-violet-400 to-purple-500',
    'from-emerald-400 to-teal-500',
    'from-rose-400 to-pink-500',
    'from-blue-400 to-indigo-500',
    'from-teal-400 to-cyan-500',
  ];
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function initials(firstName, lastName) {
  return ((firstName?.[0] || '') + (lastName?.[0] || '')).toUpperCase() || '?';
}

// ---------- seed data (once) ----------
function ensureSeed() {
  if (localStorage.getItem('teamup_seeded')) return;

  const seedUsers = [
    {
      id: 'u1',
      email: 'anna@example.com',
      password: 'demo123',
      firstName: 'Анна',
      lastName: 'Ковалёва',
      role: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'UI/UX'],
      experience: '3 года',
      bio: '3 года коммерческого опыта. Люблю делать красивые интерфейсы. Открыта к хакатонам по AI и EdTech.',
      github: 'annakov',
      lookingForTeam: true,
      rating: 1840,
      createdAt: Date.now() - 86400000 * 30,
    },
    {
      id: 'u2',
      email: 'dmitry@example.com',
      password: 'demo123',
      firstName: 'Дмитрий',
      lastName: 'Морозов',
      role: 'Backend / ML',
      skills: ['Python', 'FastAPI', 'PyTorch', 'PostgreSQL', 'Docker'],
      experience: '5 лет',
      bio: '5 лет опыта. Сильный бэкенд + production ML. Участвовал в 12+ хакатонах, 3 призовых места.',
      github: 'dmorozov',
      lookingForTeam: true,
      rating: 2210,
      createdAt: Date.now() - 86400000 * 45,
    },
    {
      id: 'u3',
      email: 'elena@example.com',
      password: 'demo123',
      firstName: 'Елена',
      lastName: 'Соколова',
      role: 'Design / UX',
      skills: ['Figma', 'UX Research', 'Prototyping', 'Design System'],
      experience: '4 года',
      bio: 'Дизайнер с продуктовым мышлением. Делаю от исследования до готового UI.',
      github: 'esokolova',
      lookingForTeam: false,
      rating: 1950,
      createdAt: Date.now() - 86400000 * 20,
    },
    {
      id: 'u4',
      email: 'igor@example.com',
      password: 'demo123',
      firstName: 'Игорь',
      lastName: 'Смирнов',
      role: 'Fullstack',
      skills: ['Go', 'Kubernetes', 'React', 'AWS'],
      experience: '4 года',
      bio: 'Fullstack с уклоном в инфраструктуру. Быстро поднимаю окружения и CI/CD.',
      github: 'ismirnov',
      lookingForTeam: true,
      rating: 1680,
      createdAt: Date.now() - 86400000 * 15,
    },
  ];

  const seedTeams = [
    {
      id: 't1',
      name: 'Neural Ninjas',
      event: 'AI Product Hack',
      description: 'Ищем frontend и дизайнера для AI-продукта в треке HealthTech. Есть сильный бэкенд и ML-инженер.',
      skills: ['Python', 'PyTorch', 'FastAPI'],
      lookingFor: ['React', 'Figma'],
      maxSize: 5,
      captainId: 'u2',
      members: ['u2'],
      status: 'open',
      createdAt: Date.now() - 86400000 * 5,
    },
    {
      id: 't2',
      name: 'ByteForce',
      event: 'CyberSec League',
      description: 'CTF-команда. Нужны web и pwn. Опыт на CTFtime приветствуется, но не обязателен.',
      skills: ['Web', 'Crypto'],
      lookingFor: ['Pwn', 'Reverse'],
      maxSize: 4,
      captainId: 'u4',
      members: ['u4'],
      status: 'open',
      createdAt: Date.now() - 86400000 * 3,
    },
    {
      id: 't3',
      name: 'Pixel & Code',
      event: 'AI Product Hack',
      description: 'Дизайнер + frontend. Ищем бэкенд и product-мышление. Хотим делать красивый и полезный продукт.',
      skills: ['Figma', 'React', 'Next.js'],
      lookingFor: ['Backend', 'Product'],
      maxSize: 4,
      captainId: 'u3',
      members: ['u3', 'u1'],
      status: 'open',
      createdAt: Date.now() - 86400000 * 2,
    },
  ];

  const seedLooking = [
    {
      id: 'lp1',
      userId: 'u1',
      event: 'AI Product Hack',
      message: 'Ищу команду на AI Product Hack. Могу взять frontend + лёгкий дизайн.',
      roles: ['Frontend', 'UI'],
      createdAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'lp2',
      userId: 'u2',
      event: 'Любое',
      message: 'Готов к любому хакатону. Сильный бэкенд + базовый ML. Ищу сильный frontend и design.',
      roles: ['Backend', 'ML'],
      createdAt: Date.now() - 86400000,
    },
  ];

  save(STORAGE.users, seedUsers);
  save(STORAGE.teams, seedTeams);
  save(STORAGE.lookingPosts, seedLooking);
  save(STORAGE.applications, []);
  localStorage.setItem('teamup_seeded', '1');
}

// ---------- auth ----------
function getSession() {
  return load(STORAGE.session, null);
}

function setSession(userId) {
  save(STORAGE.session, userId);
}

function logout() {
  localStorage.removeItem(STORAGE.session);
}

function getCurrentUser() {
  const session = getSession();
  if (!session) return null;
  return getUsers().find((u) => u.id === session) || null;
}

function getUsers() {
  return load(STORAGE.users, []);
}

function getUserById(id) {
  return getUsers().find((u) => u.id === id) || null;
}

function registerUser({ email, password, firstName, lastName, role, skills = [], experience = '', bio = '', github = '' }) {
  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'Пользователь с таким email уже зарегистрирован' };
  }
  const user = {
    id: uid(),
    email,
    password,
    firstName,
    lastName,
    role,
    skills: Array.isArray(skills) ? skills : String(skills).split(',').map((s) => s.trim()).filter(Boolean),
    experience,
    bio,
    github,
    lookingForTeam: true,
    rating: 1000,
    createdAt: Date.now(),
  };
  users.push(user);
  save(STORAGE.users, users);
  setSession(user.id);
  return { ok: true, user };
}

function loginUser(email, password) {
  const user = getUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return { ok: false, error: 'Неверный email или пароль' };
  setSession(user.id);
  return { ok: true, user };
}

function updateUser(userId, patch) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...patch };
  // don't overwrite password if empty
  if (patch.password === '' || patch.password === undefined) {
    users[idx].password = users[idx].password;
  }
  save(STORAGE.users, users);
  return users[idx];
}

// ---------- teams ----------
function getTeams() {
  return load(STORAGE.teams, []);
}

function getTeamById(id) {
  return getTeams().find((t) => t.id === id) || null;
}

function createTeam({ name, event, description, skills, lookingFor, maxSize }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Нужно войти в аккаунт' };

  const teams = getTeams();
  // check if user already in a team for same event
  const already = teams.find(
    (t) => t.event === event && t.members.includes(user.id) && t.status === 'open'
  );
  if (already) {
    return { ok: false, error: 'Вы уже состоите в команде на это мероприятие' };
  }

  const team = {
    id: uid(),
    name,
    event,
    description,
    skills: Array.isArray(skills) ? skills : String(skills).split(',').map((s) => s.trim()).filter(Boolean),
    lookingFor: Array.isArray(lookingFor) ? lookingFor : String(lookingFor).split(',').map((s) => s.trim()).filter(Boolean),
    maxSize: Number(maxSize) || 5,
    captainId: user.id,
    members: [user.id],
    status: 'open',
    createdAt: Date.now(),
  };
  teams.push(team);
  save(STORAGE.teams, teams);

  // mark user as not looking
  updateUser(user.id, { lookingForTeam: false });
  return { ok: true, team };
}

function getApplications() {
  return load(STORAGE.applications, []);
}

function applyToTeam(teamId, message = '') {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Нужно войти в аккаунт' };

  const team = getTeamById(teamId);
  if (!team) return { ok: false, error: 'Команда не найдена' };
  if (team.status !== 'open') return { ok: false, error: 'Команда закрыта' };
  if (team.members.includes(user.id)) return { ok: false, error: 'Вы уже в этой команде' };
  if (team.members.length >= team.maxSize) return { ok: false, error: 'Команда заполнена' };

  const apps = getApplications();
  if (apps.some((a) => a.teamId === teamId && a.userId === user.id && a.status === 'pending')) {
    return { ok: false, error: 'Вы уже подали заявку в эту команду' };
  }

  const app = {
    id: uid(),
    teamId,
    userId: user.id,
    message,
    status: 'pending', // pending | accepted | rejected
    createdAt: Date.now(),
  };
  apps.push(app);
  save(STORAGE.applications, apps);
  return { ok: true, application: app };
}

function getApplicationsForTeam(teamId) {
  return getApplications().filter((a) => a.teamId === teamId);
}

function getMyApplications() {
  const user = getCurrentUser();
  if (!user) return [];
  return getApplications().filter((a) => a.userId === user.id);
}

function respondToApplication(appId, accept) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Нужно войти' };

  const apps = getApplications();
  const app = apps.find((a) => a.id === appId);
  if (!app) return { ok: false, error: 'Заявка не найдена' };

  const team = getTeamById(app.teamId);
  if (!team || team.captainId !== user.id) {
    return { ok: false, error: 'Только капитан может отвечать на заявки' };
  }

  if (app.status !== 'pending') return { ok: false, error: 'Заявка уже обработана' };

  if (accept) {
    if (team.members.length >= team.maxSize) {
      return { ok: false, error: 'Команда уже заполнена' };
    }
    app.status = 'accepted';
    const teams = getTeams();
    const t = teams.find((x) => x.id === team.id);
    if (t && !t.members.includes(app.userId)) {
      t.members.push(app.userId);
      if (t.members.length >= t.maxSize) t.status = 'full';
      save(STORAGE.teams, teams);
    }
    updateUser(app.userId, { lookingForTeam: false });
  } else {
    app.status = 'rejected';
  }

  save(STORAGE.applications, apps);
  return { ok: true, application: app };
}

// ---------- looking for team posts ----------
function getLookingPosts() {
  return load(STORAGE.lookingPosts, []);
}

function createLookingPost({ event, message, roles }) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Нужно войти в аккаунт' };

  const posts = getLookingPosts();
  // remove previous post by same user for same event (keep one active)
  const filtered = posts.filter((p) => !(p.userId === user.id && p.event === event));

  const post = {
    id: uid(),
    userId: user.id,
    event,
    message,
    roles: Array.isArray(roles) ? roles : String(roles).split(',').map((s) => s.trim()).filter(Boolean),
    createdAt: Date.now(),
  };
  filtered.push(post);
  save(STORAGE.lookingPosts, filtered);
  updateUser(user.id, { lookingForTeam: true });
  return { ok: true, post };
}

function deleteLookingPost(postId) {
  const user = getCurrentUser();
  if (!user) return { ok: false, error: 'Нужно войти' };
  let posts = getLookingPosts();
  const post = posts.find((p) => p.id === postId);
  if (!post || post.userId !== user.id) return { ok: false, error: 'Нет доступа' };
  posts = posts.filter((p) => p.id !== postId);
  save(STORAGE.lookingPosts, posts);
  return { ok: true };
}

// ---------- UI helpers ----------
function requireAuth(redirectTo = 'login.html') {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = redirectTo + '?redirect=' + encodeURIComponent(location.pathname.split('/').pop());
    return null;
  }
  return user;
}

function showEl(el) {
  if (!el) return;
  el.classList.remove('hidden');
  el.style.display = '';
}
function hideEl(el) {
  if (!el) return;
  el.classList.add('hidden');
  el.style.display = 'none';
}

function updateNavAuth() {
  const user = getCurrentUser();
  const loginLinks = document.querySelectorAll('[data-auth="login"]');
  const registerLinks = document.querySelectorAll('[data-auth="register"]');
  const profileLinks = document.querySelectorAll('[data-auth="profile"]');
  const logoutBtns = document.querySelectorAll('[data-auth="logout"]');
  const userNameEls = document.querySelectorAll('[data-auth="username"]');
  const userMenus = document.querySelectorAll('[data-auth="user-menu"]');
  const guestMenus = document.querySelectorAll('[data-auth="guest-menu"]');

  if (user) {
    loginLinks.forEach(hideEl);
    registerLinks.forEach(hideEl);
    guestMenus.forEach((el) => {
      el.classList.add('hidden');
      el.style.display = 'none';
    });
    profileLinks.forEach((el) => {
      showEl(el);
      if (el.tagName === 'A') el.href = 'profile.html?id=' + user.id;
    });
    logoutBtns.forEach((el) => {
      showEl(el);
      el.onclick = (e) => {
        e.preventDefault();
        logout();
        location.href = 'index.html';
      };
    });
    userNameEls.forEach((el) => {
      el.textContent = user.firstName;
      showEl(el);
    });
    userMenus.forEach((el) => {
      el.classList.remove('hidden');
      el.style.display = 'flex';
      const nameEl = el.querySelector('[data-user-name]');
      const avatarEl = el.querySelector('[data-user-avatar]');
      if (nameEl) nameEl.textContent = user.firstName + ' ' + (user.lastName || '');
      if (avatarEl) {
        const color = avatarColor((user.firstName || '') + (user.lastName || ''));
        avatarEl.textContent = initials(user.firstName, user.lastName);
        // reset gradient classes
        avatarEl.className = 'w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold bg-gradient-to-br ' + color;
      }
      const profileA = el.querySelector('[data-user-profile]');
      if (profileA) profileA.href = 'profile.html?id=' + user.id;
    });
  } else {
    loginLinks.forEach(showEl);
    registerLinks.forEach(showEl);
    guestMenus.forEach((el) => {
      el.classList.remove('hidden');
      el.style.display = 'flex';
    });
    profileLinks.forEach(hideEl);
    logoutBtns.forEach(hideEl);
    userNameEls.forEach(hideEl);
    userMenus.forEach(hideEl);
  }
}

function toast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-[100] flex flex-col gap-2';
    document.body.appendChild(container);
  }
  const el = document.createElement('div');
  const bg =
    type === 'success'
      ? 'bg-green-600'
      : type === 'error'
      ? 'bg-red-600'
      : 'bg-slate-800';
  el.className = `${bg} text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium max-w-sm animate-[fadeIn_0.2s_ease]`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.3s';
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'только что';
  if (mins < 60) return mins + ' мин. назад';
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours + ' ч. назад';
  const days = Math.floor(hours / 24);
  return days + ' дн. назад';
}

// init seed on every page load
ensureSeed();
document.addEventListener('DOMContentLoaded', updateNavAuth);
