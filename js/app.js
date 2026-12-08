/* =========================================================
   Wave To Meditate — 화면 전환 · 상태 · 인터랙션
   서버 없이 동작하는 목업입니다. 계정·설정값은 localStorage에 저장합니다.
   (비밀번호는 저장하지 않습니다.)
   ========================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'wtm.v1';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- 상태 ---------------- */
  const DEFAULT_STATE = {
    user: null,
    settings: {
      notify: true,
      breathGuide: true,
      haptic: false,
      alarm: { ampm: 'pm', hour: 10, minute: 0, days: [0, 1, 2, 3, 4, 5, 6] },
      sound: 'wave',
      volume: 60,
    },
  };

  const SOUNDS = {
    wave: { name: '잔잔한 파도', desc: '호흡을 따라 소리가 잔잔해져요' },
    wind: { name: '숲속의 바람', desc: '나뭇잎 사이로 바람이 지나가요' },
    rain: { name: '포근한 빗소리', desc: '창가에 조용히 비가 내려요' },
    night: { name: '고요한 밤', desc: '은은한 밤의 소리가 감싸줘요' },
    none: { name: '사운드 없음', desc: '소리 없이 호흡에만 집중해요' },
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved) return structuredClone(DEFAULT_STATE);
      return {
        user: saved.user || null,
        settings: {
          ...DEFAULT_STATE.settings,
          ...saved.settings,
          alarm: { ...DEFAULT_STATE.settings.alarm, ...(saved.settings && saved.settings.alarm) },
        },
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }
  const state = loadState();
  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* 저장 불가 환경 */ }
  };

  /* ---------------- 라우팅 ---------------- */
  const ROUTES = {
    start: 'start', login: 'login', signup: 'signup',
    home: 'home', routine: 'routine', settings: 'settings',
    'settings/alarm': 'alarm', 'settings/sound': 'sound',
    'settings/help': 'help', 'settings/about': 'about',
    meditate: 'meditate',
  };
  const AUTH = new Set(['start', 'login', 'signup']);
  const DETAILS = new Set(['alarm', 'sound', 'help', 'about']);
  const TITLES = {
    start: '시작', login: '로그인', signup: '회원가입', home: '홈', routine: '루틴',
    settings: '설정', alarm: '알림 시간', sound: '배경 사운드', help: '도움말 및 문의', about: '앱 정보',
    meditate: '명상',
  };
  const TAB_ORDER = { // 활성 탭이 가운데(곡선 위)로 옵니다 — Figma 프레임 기준
    home: ['routine', 'home', 'settings'],
    routine: ['home', 'routine', 'settings'],
    settings: ['routine', 'settings', 'home'],
  };

  const pcQuery = window.matchMedia('(min-width: 1024px)');
  const screens = $$('.screen');
  let currentScreen = null;

  function parseHash() {
    const key = location.hash.replace(/^#\/?/, '');
    if (ROUTES[key]) return ROUTES[key];
    return state.user ? 'home' : 'start';
  }

  function render(isNavigation) {
    const route = parseHash();
    const isPC = pcQuery.matches;
    const inSettings = route === 'settings' || DETAILS.has(route);
    const tab = inSettings ? 'settings' : route;

    // 보이는 화면 결정
    const visible = new Set([route]);
    if (isPC && inSettings) {
      visible.add('settings');
      visible.add(route === 'settings' ? 'alarm' : route);
    }
    const detail = isPC && inSettings ? (route === 'settings' ? 'alarm' : route) : (DETAILS.has(route) ? route : null);

    screens.forEach((el) => el.classList.toggle('is-active', visible.has(el.dataset.screen)));

    // 상세 화면에 들어올 때 저장된 값으로 초기화
    if (detail && detail !== currentScreen) prepareDetail(detail);

    // 명상 화면: 들어오면 세션 시작, 다른 화면으로 나가면 정지
    if (route === 'meditate' && !session) startSession();
    if (route !== 'meditate' && session) stopSession();

    document.body.dataset.route = route;
    document.body.dataset.shell = AUTH.has(route) ? 'auth' : (route === 'meditate' ? 'focus' : 'app');
    document.body.dataset.layout = isPC && inSettings ? 'split' : 'single';
    document.title = `${TITLES[route]} · Wave To Meditate`;

    // 탭 상태
    $$('[data-tab]').forEach((a) => {
      const active = a.dataset.tab === tab;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (TAB_ORDER[tab]) {
      TAB_ORDER[tab].forEach((name, i) => { $(`.tabbar [data-tab="${name}"]`).style.order = i; });
    }

    // PC 분할 화면에서 선택된 설정 행 표시
    $$('[data-detail]').forEach((a) => {
      if (isPC && a.dataset.detail === detail) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (route === 'home') updateGreeting();

    if (isNavigation) {
      const prevInSettings = currentScreen === 'settings' || DETAILS.has(currentScreen);
      if (!(isPC && inSettings && prevInSettings)) window.scrollTo(0, 0);
      const target = $(`.screen[data-screen="${isPC && inSettings ? detail : route}"] h1`);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
    currentScreen = route;
  }

  const go = (path) => { location.hash = `#/${path}`; };

  window.addEventListener('hashchange', () => render(true));
  pcQuery.addEventListener('change', () => render(false));

  /* ---------------- 시간대별 인사말 ---------------- */
  function updateGreeting() {
    const h = new Date().getHours();
    let lines;
    if (h >= 5 && h < 11) lines = ['좋은 아침이에요,', '오늘도 천천히 시작해요.'];
    else if (h >= 11 && h < 17) lines = ['좋은 오후예요,', '잠시 숨을 골라볼까요.'];
    else if (h >= 17 && h < 21) lines = ['좋은 저녁이에요,', '오늘도 수고했어요.'];
    else lines = ['편안한 밤 되세요,', '잠들 준비를 해볼까요'];
    $('[data-greeting="1"]').textContent = lines[0];
    $('[data-greeting="2"]').textContent = lines[1];
  }

  /* ---------------- Toast ---------------- */
  const toastEl = $('.toast');
  let toastTimer;
  function toast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    requestAnimationFrame(() => toastEl.classList.add('is-show'));
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-show');
      toastTimer = setTimeout(() => { toastEl.hidden = true; }, 200);
    }, 2400);
  }

  /* ---------------- 공통 클릭 ---------------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toast]');
    if (t) { toast(t.dataset.toast); return; }

    const action = e.target.closest('[data-action]');
    if (!action) return;
    switch (action.dataset.action) {
      case 'start-meditation':
        openMeditation('home', 'start');
        break;
      case 'resume-meditation':
        openMeditation('routine', 'resume');
        break;
      case 'toggle-meditation':
        toggleSession();
        break;
      case 'end-meditation':
        endSession(false);
        break;
      case 'save-alarm':
        saveAlarm();
        break;
      case 'save-sound':
        saveSound();
        break;
      case 'logout':
        state.user = null;
        save();
        go('start');
        toast('로그아웃했어요.');
        break;
      default:
    }
  });

  /* ---------------- 인증 폼 ---------------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PW_RE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

  function setError(form, name, message) {
    const field = $(`[data-field="${name}"]`, form);
    if (!field) return;
    field.classList.toggle('is-invalid', Boolean(message));
    $('.field__error', field).textContent = message || '';
    const input = $('input', field);
    if (message) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }

  $$('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.togglePassword);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.textContent = show ? '숨김' : '표시';
      btn.setAttribute('aria-pressed', String(show));
    });
  });

  const loginForm = $('#login-form');
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.email.value.trim();
    const password = loginForm.password.value;
    const emailErr = !email ? '이메일을 입력해 주세요.' : (!EMAIL_RE.test(email) ? '이메일 형식을 확인해 주세요.' : '');
    const pwErr = !password ? '비밀번호를 입력해 주세요.' : '';
    setError(loginForm, 'email', emailErr);
    setError(loginForm, 'password', pwErr);
    if (emailErr || pwErr) { $(`[aria-invalid="true"]`, loginForm).focus(); return; }
    const known = state.user && state.user.email === email ? state.user : null;
    state.user = known || { name: email.split('@')[0], email };
    save();
    loginForm.reset();
    go('home');
    toast(`${state.user.name}님, 다시 만나 반가워요.`);
  });
  loginForm.addEventListener('input', (e) => {
    const field = e.target.closest('[data-field]');
    if (field && field.classList.contains('is-invalid')) setError(loginForm, field.dataset.field, '');
  });

  const signupForm = $('#signup-form');
  const signupSubmit = $('#signup-submit');
  signupForm.agree.addEventListener('change', () => { signupSubmit.disabled = !signupForm.agree.checked; });
  signupForm.addEventListener('input', (e) => {
    const field = e.target.closest('[data-field]');
    if (field && field.classList.contains('is-invalid')) setError(signupForm, field.dataset.field, '');
  });
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = signupForm.name.value.trim();
    const email = signupForm.email.value.trim();
    const password = signupForm.password.value;
    const errs = {
      name: name ? '' : '이름을 입력해 주세요.',
      email: !email ? '이메일을 입력해 주세요.' : (!EMAIL_RE.test(email) ? '이메일 형식을 확인해 주세요.' : ''),
      password: PW_RE.test(password) ? '' : '8자 이상, 영문과 숫자를 함께 써 주세요.',
    };
    Object.entries(errs).forEach(([k, v]) => setError(signupForm, k, v));
    if (Object.values(errs).some(Boolean)) { $(`[aria-invalid="true"]`, signupForm).focus(); return; }
    state.user = { name, email };
    save();
    signupForm.reset();
    signupSubmit.disabled = true;
    go('home');
    toast(`${name}님, 환영해요.`);
  });

  /* ---------------- 설정: 토글 ---------------- */
  $$('.switch[data-setting]').forEach((sw) => {
    const key = sw.dataset.setting;
    sw.setAttribute('aria-checked', String(Boolean(state.settings[key])));
    sw.addEventListener('click', () => {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
      state.settings[key] = next;
      save();
      if (key === 'haptic' && next && navigator.vibrate) navigator.vibrate(12);
    });
  });

  /* ---------------- 알림 시간 ---------------- */
  const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];
  const ampmSel = $('[data-alarm="ampm"]');
  const hourSel = $('[data-alarm="hour"]');
  const minuteSel = $('[data-alarm="minute"]');
  for (let h = 1; h <= 12; h += 1) hourSel.add(new Option(`${h}시`, String(h)));
  for (let m = 0; m < 60; m += 5) minuteSel.add(new Option(`${String(m).padStart(2, '0')}분`, String(m)));

  let alarmDraft = structuredClone(state.settings.alarm);

  const fmtTime = (a) => `${a.ampm === 'am' ? '오전' : '오후'} ${a.hour}:${String(a.minute).padStart(2, '0')}`;

  function daysPhrase(days) {
    const set = new Set(days);
    if (set.size === 7) return '매일';
    if (set.size === 5 && [1, 2, 3, 4, 5].every((d) => set.has(d))) return '평일마다';
    if (set.size === 2 && set.has(0) && set.has(6)) return '주말마다';
    return [1, 2, 3, 4, 5, 6, 0].filter((d) => set.has(d)).map((d) => DAY_NAMES[d]).join('·');
  }

  function renderAlarm() {
    const a = alarmDraft;
    ampmSel.value = a.ampm;
    hourSel.value = String(a.hour);
    minuteSel.value = String(a.minute);
    $('[data-bind="ampm"]').textContent = a.ampm === 'am' ? '오전' : '오후';
    $('[data-bind="clock"]').textContent = `${a.hour} : ${String(a.minute).padStart(2, '0')}`;
    $$('.day').forEach((b) => b.setAttribute('aria-pressed', String(a.days.includes(Number(b.dataset.day)))));
    $('[data-bind="alarm-summary"]').textContent = a.days.length
      ? `${daysPhrase(a.days)} ${fmtTime(a)}에 알려드려요.`
      : '알림을 받을 요일을 골라주세요.';
  }

  [ampmSel, hourSel, minuteSel].forEach((sel) => sel.addEventListener('change', () => {
    alarmDraft = { ...alarmDraft, ampm: ampmSel.value, hour: Number(hourSel.value), minute: Number(minuteSel.value) };
    renderAlarm();
  }));
  $$('.day').forEach((b) => b.addEventListener('click', () => {
    const d = Number(b.dataset.day);
    const days = new Set(alarmDraft.days);
    if (days.has(d)) days.delete(d); else days.add(d);
    alarmDraft = { ...alarmDraft, days: Array.from(days) };
    renderAlarm();
  }));

  function saveAlarm() {
    if (!alarmDraft.days.length) { toast('알림을 받을 요일을 하나 이상 골라주세요.'); return; }
    state.settings.alarm = structuredClone(alarmDraft);
    save();
    renderSettingLabels();
    toast(`${daysPhrase(alarmDraft.days)} ${fmtTime(alarmDraft)}에 알려드릴게요.`);
    if (!pcQuery.matches) go('settings');
  }

  /* ---------------- 배경 사운드 ---------------- */
  const volume = $('#volume');
  let soundDraft = { sound: state.settings.sound, volume: state.settings.volume };

  function renderSound() {
    $$('input[name="sound"]').forEach((r) => { r.checked = r.value === soundDraft.sound; });
    volume.value = String(soundDraft.volume);
    volume.style.setProperty('--_val', `${soundDraft.volume}%`);
    $('[data-bind="volume"]').textContent = `${soundDraft.volume}%`;
  }
  $$('input[name="sound"]').forEach((r) => r.addEventListener('change', () => { soundDraft.sound = r.value; }));
  volume.addEventListener('input', () => {
    soundDraft.volume = Number(volume.value);
    renderSound();
  });

  function saveSound() {
    state.settings.sound = soundDraft.sound;
    state.settings.volume = soundDraft.volume;
    save();
    renderSettingLabels();
    toast(`${SOUNDS[soundDraft.sound].name}(으)로 정했어요.`);
    if (!pcQuery.matches) go('settings');
  }

  /* ---------------- 문의하기 ---------------- */
  const inquiry = $('#inquiry-form');
  inquiry.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!inquiry.type.value) { toast('문의 유형을 선택해 주세요.'); inquiry.type.focus(); return; }
    if (!inquiry.body.value.trim()) { toast('문의 내용을 입력해 주세요.'); inquiry.body.focus(); return; }
    inquiry.reset();
    toast('문의를 보냈어요. 확인 후 답변드릴게요.');
  });

  /* ---------------- 상세 화면 준비 · 라벨 ---------------- */
  function prepareDetail(name) {
    if (name === 'alarm') { alarmDraft = structuredClone(state.settings.alarm); renderAlarm(); }
    if (name === 'sound') { soundDraft = { sound: state.settings.sound, volume: state.settings.volume }; renderSound(); }
  }

  function renderSettingLabels() {
    $('[data-bind="alarm-label"]').textContent = fmtTime(state.settings.alarm);
    $('[data-bind="sound-label"]').textContent = SOUNDS[state.settings.sound].name;
    $('[data-sound-desc]').textContent = SOUNDS[state.settings.sound].desc;
  }

  /* ---------------- 명상 진행 (08 구성안) ----------------
     10분 카운트다운 · 호흡 4초 들이쉬기 / 6초 내쉬기.
     세션은 메모리에만 둡니다(저장 안 함). 남은 시간은 performance.now() 기준이라
     탭이 백그라운드에 있어도 맞습니다. */
  const MED_TOTAL_MS = 10 * 60 * 1000;
  const BREATH_IN_S = 4;
  const BREATH_OUT_S = 6;
  const medScreen = $('[data-screen="meditate"]');
  const med = (name) => $(`[data-med="${name}"]`, medScreen);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let session = null;
  let pendingEntry = null;

  const ease = (x) => (1 - Math.cos(Math.PI * x)) / 2;
  const fmtClock = (ms) => {
    const s = Math.ceil(ms / 1000);
    return `${String(Math.floor(s / 60)).padStart(2, '0')} : ${String(s % 60).padStart(2, '0')}`;
  };
  const sessionElapsed = () => session.elapsed + (session.startedAt === null ? 0 : performance.now() - session.startedAt);

  function openMeditation(from, mode) {
    pendingEntry = { from, mode };
    go('meditate');
  }

  function setStatus() {
    const s = SOUNDS[state.settings.sound];
    med('status').textContent = `${session.startedAt === null ? '일시정지' : '진행 중'} · ${s.name}`;
  }

  function startSession() {
    const entry = pendingEntry || { from: state.user ? 'home' : 'start', mode: 'start' };
    pendingEntry = null;
    session = { ...entry, elapsed: 0, startedAt: performance.now(), raf: 0, phase: null, shownSec: -1 };
    med('title').textContent = entry.mode === 'resume' ? '숨결 명상 이어하기' : '심박에 맞춘 파도 패턴 명상';
    med('desc').textContent = SOUNDS[state.settings.sound].desc;
    med('breath').hidden = !state.settings.breathGuide;
    med('toggle').textContent = '일시정지';
    setStatus();
    tick();
  }

  function tick() {
    if (!session) return;
    const el = sessionElapsed();
    if (el >= MED_TOTAL_MS) { endSession(true); return; }

    const sec = Math.floor(el / 1000);
    if (sec !== session.shownSec) {
      session.shownSec = sec;
      med('clock').textContent = fmtClock(MED_TOTAL_MS - el);
      med('meta').textContent = `10분 명상 · ${Math.floor(el / 60000)}/10분`;
    }

    const t = (el / 1000) % (BREATH_IN_S + BREATH_OUT_S);
    const phase = t < BREATH_IN_S ? 'in' : 'out';
    const level = phase === 'in' ? ease(t / BREATH_IN_S) : 1 - ease((t - BREATH_IN_S) / BREATH_OUT_S);
    medScreen.style.setProperty('--breath', reducedMotion.matches ? '1' : level.toFixed(3));
    if (phase !== session.phase) {
      const first = session.phase === null;
      session.phase = phase;
      med('phase').textContent = phase === 'in' ? '들이쉬어요' : '내쉬어요';
      if (!first && state.settings.haptic && navigator.vibrate) navigator.vibrate(20);
    }

    if (session.startedAt !== null) session.raf = requestAnimationFrame(tick);
  }

  function toggleSession() {
    if (!session) return;
    if (session.startedAt === null) {
      session.startedAt = performance.now();
      med('toggle').textContent = '일시정지';
      setStatus();
      tick();
    } else {
      session.elapsed += performance.now() - session.startedAt;
      session.startedAt = null;
      cancelAnimationFrame(session.raf);
      med('toggle').textContent = '다시 시작';
      setStatus();
    }
  }

  function stopSession() {
    if (!session) return;
    cancelAnimationFrame(session.raf);
    session = null;
  }

  function endSession(completed) {
    if (!session) return;
    const { from } = session;
    const el = sessionElapsed();
    stopSession();
    go(from);
    if (completed) toast('오늘의 명상을 마쳤어요.');
    else if (el >= 60000) toast(`명상을 끝냈어요 · ${Math.floor(el / 60000)}분 함께했어요.`);
    else toast('명상을 끝냈어요.');
  }

  /* ---------------- 시작 ---------------- */
  renderSettingLabels();
  renderAlarm();
  renderSound();
  render(false);
})();
