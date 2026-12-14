(() => {
  'use strict';

  /* =========================================================
     Ícones (SVG inline)
     ========================================================= */

  const ICONS = {
    home: '<path d="M3 10.7 12 3l9 7.7"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4"/><path d="M12 17h.01"/>',
    notes: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    pause: '<rect x="6.5" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
    rotate: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>',
    skip: '<path d="m5 5 9 7-9 7V5Z"/><path d="M19 5v14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 11v5M14 11v5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M4 3h16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame: '<path d="M12 22c4.4 0 7-3 7-6.5C19 11 15 8 14 3c-1.5 3-3 4.5-4.5 6.5C8 11.5 5 13 5 15.5 5 19 7.6 22 12 22Z"/><path d="M9.5 17.5c0 1.7 1.1 2.5 2.5 2.5s2.5-.8 2.5-2.5c0-1.5-1.2-2.4-2.5-4-1.3 1.6-2.5 2.5-2.5 4Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    sparkles: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    folder: '<path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
    arrowLeft: '<path d="m15 18-6-6 6-6"/>',
    arrowRight: '<path d="m9 18 6-6-6-6"/>',
    rotateLeft: '<path d="M3 12a9 9 0 1 1 3 6.7"/><path d="M3 20v-5h5"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    logout: '<path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>'
  };

  function icon(name, extra = '') {
    return `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function hydrateIcons(root = document) {
    root.querySelectorAll('[data-icon]').forEach((el) => {
      el.innerHTML = icon(el.dataset.icon);
    });
  }

  /* =========================================================
     Utilidades
     ========================================================= */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  const pad2 = (n) => String(n).padStart(2, '0');

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const escAttr = esc;

  function isoOfDate(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function todayISO() {
    return isoOfDate(new Date());
  }

  function addDaysISO(days, base = new Date()) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    d.setDate(d.getDate() + days);
    return isoOfDate(d);
  }

  function parseISO(iso) {
    const [y, m, d] = String(iso).split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function daysUntil(iso) {
    const a = parseISO(todayISO());
    const b = parseISO(iso);
    return Math.round((b - a) / 86400000);
  }

  function capitalize(text) {
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }

  function plural(n, singular, pluralForm) {
    return `${n} ${n === 1 ? singular : pluralForm}`;
  }

  function formatMinutes(seconds) {
    const total = Math.max(0, Math.round(seconds / 60));
    if (total < 60) return `${total} min`;
    const h = Math.floor(total / 60);
    const m = total % 60;
    return m ? `${h}h ${m}min` : `${h}h`;
  }

  function formatClock(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    return `${pad2(Math.floor(total / 60))}:${pad2(total % 60)}`;
  }

  function isTyping(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function formatUpdated(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (isoOfDate(d) === todayISO()) {
      return `Hoje, ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
    }
    return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(d);
  }

  function dueLabel(card) {
    if (!card.due) return 'Revisar hoje';
    const diff = daysUntil(card.due);
    if (diff <= 0) return 'Revisar hoje';
    if (diff === 1) return 'Amanhã';
    return `Em ${diff} dias`;
  }

  /* =========================================================
     Estado e persistência
     ========================================================= */

  const STORAGE_KEY = 'estuda-mais:v1';
  const INTERVALS = [0, 1, 3, 7, 14, 30, 60]; // dias por caixa de revisão

  function createDefaultState() {
    return {
      version: 1,
      theme: 'light',
      area: 'owner',
      ownerPin: '',
      settings: { focus: 25, short: 5, long: 15, goal: 120 },
      decks: [
        {
          id: 'deck-demo',
          name: 'Biologia · Células',
          cards: [
            {
              id: 'card-demo-1',
              front: 'O que é a membrana plasmática?',
              back: 'É a camada que envolve a célula e controla o que entra e sai dela.',
              box: 0, due: todayISO(), reviews: 0
            },
            {
              id: 'card-demo-2',
              front: 'Qual organela é conhecida como a "usina de energia" da célula?',
              back: 'A mitocôndria, responsável pela respiração celular e pela produção de ATP.',
              box: 0, due: todayISO(), reviews: 0
            },
            {
              id: 'card-demo-3',
              front: 'Qual é a função do núcleo celular?',
              back: 'Guardar o material genético (DNA) e coordenar as atividades da célula.',
              box: 0, due: todayISO(), reviews: 0
            }
          ]
        }
      ],
      quizzes: [
        {
          id: 'quiz-demo',
          title: 'Quiz de exemplo · Ciências',
          questions: [
            {
              text: 'Qual organela produz a maior parte da energia da célula?',
              options: ['Ribossomo', 'Mitocôndria', 'Lisossomo', 'Complexo de Golgi'],
              correct: 1
            },
            {
              text: 'O que o núcleo celular armazena?',
              options: ['Água e sais', 'Proteínas recém-formadas', 'Material genético', 'Lipídios'],
              correct: 2
            },
            {
              text: 'A membrana plasmática é responsável por...',
              options: ['Produzir energia', 'Digerir substâncias', 'Armazenar DNA', 'Controlar o que entra e sai da célula'],
              correct: 3
            }
          ],
          attempts: []
        }
      ],
      notes: [
        {
          id: 'note-demo',
          title: 'Como estudar melhor',
          subject: 'Métodos de estudo',
          content: '1. Estude em blocos de 25 minutos (técnica Pomodoro) e faça pausas curtas.\n2. Revise os flashcards todos os dias, mesmo que por 10 minutos.\n3. Explique o conteúdo em voz alta, como se estivesse ensinando alguém.\n4. Teste-se com quizzes em vez de só reler — lembrar é mais eficaz que reconhecer.\n5. Anote as dúvidas no resumo e volte a elas na próxima sessão.\n\nDica: constância vale mais que maratonas. 💪',
          updatedAt: Date.now()
        }
      ],
      daily: {}
    };
  }

  function normalizeCard(card) {
    return {
      id: card.id || uid(),
      front: String(card.front || ''),
      back: String(card.back || ''),
      box: Number.isFinite(card.box) ? card.box : 0,
      due: card.due || todayISO(),
      reviews: Number.isFinite(card.reviews) ? card.reviews : 0
    };
  }

  function normalizeDeck(deck) {
    return {
      id: deck.id || uid(),
      name: String(deck.name || 'Baralho sem nome'),
      cards: Array.isArray(deck.cards) ? deck.cards.map(normalizeCard) : []
    };
  }

  function normalizeQuiz(quiz) {
    const questions = Array.isArray(quiz.questions) ? quiz.questions : [];
    return {
      id: quiz.id || uid(),
      title: String(quiz.title || 'Quiz sem título'),
      questions: questions.map((q) => {
        const options = Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : [];
        while (options.length < 4) options.push('');
        return {
          text: String(q.text || ''),
          options,
          correct: Number.isInteger(q.correct) ? Math.min(3, Math.max(0, q.correct)) : 0
        };
      }),
      attempts: Array.isArray(quiz.attempts) ? quiz.attempts : []
    };
  }

  function normalizeNote(note) {
    return {
      id: note.id || uid(),
      title: String(note.title || ''),
      subject: String(note.subject || ''),
      content: String(note.content || ''),
      updatedAt: Number(note.updatedAt) || Date.now()
    };
  }

  function normalizeState(raw) {
    const def = createDefaultState();
    const data = raw && typeof raw === 'object' ? raw : {};
    return {
      version: 1,
      theme: data.theme === 'dark' ? 'dark' : 'light',
      area: data.area === 'student' ? 'student' : 'owner',
      ownerPin: /^\d{4,8}$/.test(String(data.ownerPin || '')) ? String(data.ownerPin) : '',
      settings: { ...def.settings, ...(data.settings || {}) },
      decks: Array.isArray(data.decks) ? data.decks.map(normalizeDeck) : def.decks,
      quizzes: Array.isArray(data.quizzes) ? data.quizzes.map(normalizeQuiz) : def.quizzes,
      notes: Array.isArray(data.notes) ? data.notes.map(normalizeNote) : def.notes,
      daily: data.daily && typeof data.daily === 'object' ? data.daily : {}
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch (err) {
      console.warn('Não foi possível carregar os dados salvos.', err);
      return createDefaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Não foi possível salvar os dados.', err);
      toast('Não consegui salvar. Verifique o espaço do navegador.');
    }
  }

  let state = loadState();
  let selectedDeckId = state.decks[0]?.id ?? null;
  let currentNoteId = state.notes[0]?.id ?? null;
  let flash = { active: false, deckId: null, queue: [], index: 0, flipped: false, correct: 0, wrong: 0, done: false };
  let quizRun = null;
  let noteSaveTimer = 0;

  /* =========================================================
     Dia atual / estatísticas
     ========================================================= */

  function getDay(iso = todayISO()) {
    return state.daily[iso] || { focusSeconds: 0, reviews: 0, quizzes: 0, sessions: 0 };
  }

  function ensureDay(iso = todayISO()) {
    if (!state.daily[iso]) {
      state.daily[iso] = { focusSeconds: 0, reviews: 0, quizzes: 0, sessions: 0 };
    }
    const day = state.daily[iso];
    day.focusSeconds = Number(day.focusSeconds) || 0;
    day.reviews = Number(day.reviews) || 0;
    day.quizzes = Number(day.quizzes) || 0;
    day.sessions = Number(day.sessions) || 0;
    return day;
  }

  function dayHasActivity(iso) {
    const day = state.daily[iso];
    if (!day) return false;
    return (Number(day.focusSeconds) || 0) > 0 || (Number(day.reviews) || 0) > 0 || (Number(day.quizzes) || 0) > 0;
  }

  function calcStreak() {
    let count = 0;
    const cursor = new Date();
    if (!dayHasActivity(isoOfDate(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (dayHasActivity(isoOfDate(cursor))) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
      if (count > 3650) break;
    }
    return count;
  }

  function isCardDue(card) {
    return !card.due || card.due <= todayISO();
  }

  function totalDue() {
    return state.decks.reduce((sum, deck) => sum + deck.cards.filter(isCardDue).length, 0);
  }

  /* =========================================================
     Tema
     ========================================================= */

  function applyTheme(theme, persist = true) {
    const value = theme === 'dark' ? 'dark' : 'light';
    state.theme = value;
    document.documentElement.dataset.theme = value;

    const dark = value === 'dark';
    const side = $('#themeToggle');
    if (side) {
      side.innerHTML = `${icon(dark ? 'sun' : 'moon')}<span class="theme-label">${dark ? 'Tema claro' : 'Tema escuro'}</span>`;
    }
    const text = $('#themeToggleText');
    if (text) text.textContent = dark ? 'Tema claro' : 'Tema escuro';

    if (persist) save();
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  /* =========================================================
     Áreas: professor(a) (configurar) e aluno(a) (estudar)
     ========================================================= */

  let authSession = false; // acesso à área de configuração liberado nesta sessão

  function isOwnerArea() {
    return state.area === 'student' ? authSession : true;
  }

  function areaIsLocked() {
    return state.area === 'student' && !authSession;
  }

  function applyArea() {
    const owner = isOwnerArea();
    document.body.dataset.area = owner ? 'owner' : 'student';

    $$('.owner-only').forEach((el) => {
      el.hidden = !owner;
    });

    const side = $('#areaToggle');
    if (side) {
      side.innerHTML = owner
        ? `${icon('user')}<span class="theme-label">Área do aluno(a)</span>`
        : `${icon('lock')}<span class="theme-label">Área do professor(a)</span>`;
      side.setAttribute('aria-label', owner ? 'Ir para a área do aluno(a)' : 'Ir para a área do professor(a)');
    }
    const pill = $('#areaPill');
    if (pill) {
      pill.textContent = owner ? 'Área do professor(a)' : 'Área do aluno(a)';
      pill.setAttribute('aria-label', owner ? 'Ir para a área do aluno(a)' : 'Ir para a área do professor(a)');
    }

    const pinBtn = $('#createPinBtn');
    if (pinBtn) pinBtn.hidden = !!state.ownerPin;
    const pinHint = $('#pinHint');
    if (pinHint) {
      pinHint.textContent = state.ownerPin
        ? 'Senha criada. Ela vale para este navegador e não pode ser criada de novo aqui.'
        : 'Crie uma senha de 4 a 8 dígitos para proteger sua área. Só pode ser criada uma vez.';
    }

    const modal = $('.modal');
    if (modal && !$('#modalOverlay')?.hidden && !owner) {
      const title = $('#modalTitle')?.textContent || '';
      if (!title.startsWith('Área do professor(a)')) closeModal();
    }
  }

  function gotoStudentArea() {
    if (flash.active) exitStudy();
    if (quizRun) exitQuiz();
    state.area = 'student';
    authSession = false;
    save();
    applyArea();
    go('home');
    toast('Área do aluno(a): foco em estudar. ✨');
  }

  function enterOwnerArea(message) {
    authSession = true;
    state.area = 'owner';
    save();
    applyArea();
    go('home');
    toast(message || 'Área do professor(a): configure o conteúdo de estudo.');
  }

  function requestOwnerArea() {
    if (state.area === 'owner' || authSession || !state.ownerPin) {
      enterOwnerArea();
      return;
    }

    openModal({
      title: 'Área do professor(a)',
      body: `
        <form class="form" id="ownerForm">
          <p class="muted">Digite a senha para voltar à área de configuração.</p>
          <label class="field">
            <span>Senha de 4 a 8 dígitos</span>
            <input class="input" id="ownerPinInput" type="password" inputmode="numeric" maxlength="8" autocomplete="current-password" placeholder="Digite sua senha" required>
          </label>
        </form>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
        <button class="btn btn-primary" type="submit" form="ownerForm">${icon('shield')} Entrar</button>`
    });

    $('.modal')?.setAttribute('data-area-modal', 'true');

    const form = $('#ownerForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const typed = ($('#ownerPinInput')?.value || '').trim();

      if (typed !== state.ownerPin) {
        toast('Senha incorreta.');
        const input = $('#ownerPinInput');
        input?.focus();
        input?.select();
        return;
      }

      closeModal();
      enterOwnerArea('Bem-vindo(a) de volta à área do professor(a).');
    });
  }

  function openCreatePinModal() {
    if (state.ownerPin) {
      toast('A senha já foi criada e só pode ser criada uma vez.');
      return;
    }
    if (!requireOwner()) return;

    openModal({
      title: 'Criar senha',
      body: `
        <form class="form" id="createPinForm">
          <p class="muted">Crie uma senha de 4 a 8 dígitos para proteger a área do professor(a). Depois de criada, ela não pode ser trocada por aqui.</p>
          <label class="field">
            <span>Senha</span>
            <input class="input" id="newPinInput" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password" placeholder="4 a 8 dígitos" required>
          </label>
          <label class="field">
            <span>Repita a senha</span>
            <input class="input" id="newPinConfirm" type="password" inputmode="numeric" maxlength="8" autocomplete="new-password" placeholder="Digite de novo" required>
          </label>
          <p class="hint">Anote em algum lugar seguro: não é possível recuperar pela tela. Guardamos só neste navegador.</p>
        </form>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
        <button class="btn btn-primary" type="submit" form="createPinForm">${icon('lock')} Criar senha</button>`
    });

    const form = $('#createPinForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const pin = ($('#newPinInput')?.value || '').trim();
      const confirm = ($('#newPinConfirm')?.value || '').trim();

      if (!/^\d{4,8}$/.test(pin)) {
        toast('Use de 4 a 8 dígitos.');
        return;
      }
      if (pin !== confirm) {
        toast('As senhas não conferem.');
        return;
      }
      if (state.ownerPin) {
        toast('A senha já foi criada.');
        closeModal();
        return;
      }

      state.ownerPin = pin;
      save();
      closeModal();
      applyArea();
      toast('Senha criada! Ela vale para este navegador.');
    });
  }

  function toggleArea() {
    if (isOwnerArea()) gotoStudentArea();
    else requestOwnerArea();
  }

  function requireOwner() {
    if (isOwnerArea()) return true;
    requestOwnerArea();
    toast('Abra a área do professor(a) para configurar.');
    return false;
  }

  /* =========================================================
     Toast e som
     ========================================================= */

  let toastTimer = 0;

  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  function chime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const now = ctx.currentTime;
      [880, 1108.73, 1318.51].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.18 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 0.65);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.18);
        osc.stop(now + i * 0.18 + 0.7);
      });
      window.setTimeout(() => ctx.close().catch(() => {}), 1600);
    } catch (err) {
      /* som é opcional */
    }
  }

  /* =========================================================
     Navegação
     ========================================================= */

  const TITLES = {
    home: 'Início',
    timer: 'Timer',
    flashcards: 'Flashcards',
    quiz: 'Quiz',
    notes: 'Resumos'
  };

  function go(view) {
    if (!TITLES[view]) view = 'home';
    $$('.view').forEach((v) => v.classList.toggle('is-active', v.dataset.view === view));
    $$('.nav-item').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === view));
    const title = $('#pageTitle');
    if (title) title.textContent = TITLES[view];
    if (location.hash !== `#${view}`) history.replaceState(null, '', `#${view}`);

    if (view === 'home') renderHome();
    if (view === 'timer') updateTimerUI();
    if (view === 'flashcards') renderFlashcards();
    if (view === 'quiz') renderQuiz();
    if (view === 'notes') renderNotes();

    window.scrollTo(0, 0);
  }

  function isView(view) {
    const el = $(`.view[data-view="${view}"]`);
    return !!el && el.classList.contains('is-active');
  }

  /* =========================================================
     Início
     ========================================================= */

  function renderHome() {
    const day = getDay();
    const goalMin = Math.max(1, Number(state.settings.goal) || 120);
    const focusMin = day.focusSeconds / 60;
    const pct = Math.min(100, Math.round((focusMin / goalMin) * 100));
    const streak = calcStreak();

    const setText = (id, text) => {
      const el = $(`#${id}`);
      if (el) el.textContent = text;
    };

    setText('statFocus', formatMinutes(day.focusSeconds));
    setText('statFocusSub', `Meta: ${formatMinutes(goalMin * 60)}`);
    setText('statStreak', plural(streak, 'dia', 'dias'));
    setText('statStreakSub', streak === 0 ? 'Comece hoje' : streak === 1 ? 'Primeiro dia! Continue' : `${streak} dias seguidos`);
    setText('statReviews', String(day.reviews || 0));
    setText('statReviewsSub', 'cartões revisados');
    setText('statQuiz', String(day.quizzes || 0));
    setText('statQuizSub', 'quizzes concluídos');

    setText('goalPercent', `${pct}%`);
    setText('goalSummary', `${formatMinutes(day.focusSeconds)} de ${formatMinutes(goalMin * 60)}`);
    setText('chartGoalPill', `Meta ${goalMin} min`);

    const ring = $('#goalRing');
    if (ring) {
      const c = 2 * Math.PI * 56;
      ring.setAttribute('stroke-dasharray', c.toFixed(2));
      ring.setAttribute('stroke-dashoffset', (c * (1 - pct / 100)).toFixed(2));
    }

    renderChart(goalMin);

    const due = totalDue();
    const dueTitle = $('#dueTitle');
    const dueText = $('#dueText');
    const dueBtn = $('#dueBtn');
    if (dueTitle && dueText && dueBtn) {
      if (due > 0) {
        dueTitle.textContent = `${plural(due, 'cartão esperando', 'cartões esperando')} revisão`;
        dueText.textContent = 'A revisão espaçada ajuda a memória de longo prazo. Que tal começar agora?';
        dueBtn.textContent = 'Revisar agora';
      } else {
        dueTitle.textContent = 'Tudo em dia por aqui';
        dueText.textContent = 'Crie cartões e volte amanhã para fixar o conteúdo de verdade.';
        dueBtn.textContent = 'Ver baralhos';
      }
    }
  }

  function renderChart(goalMin) {
    const chart = $('#weekChart');
    const goalLine = $('#chartGoalLine');
    if (!chart) return;

    const days = [];
    for (let i = 6; i >= 0; i -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const iso = isoOfDate(date);
      days.push({
        iso,
        weekday: new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(date).replace('.', ''),
        minutes: Math.round((getDay(iso).focusSeconds || 0) / 60)
      });
    }

    const maxVal = Math.max(goalMin, ...days.map((d) => d.minutes), 30);
    const today = todayISO();

    chart.innerHTML = days.map((d) => {
      const height = d.minutes > 0 ? Math.max(4, Math.round((d.minutes / maxVal) * 100)) : 0;
      const isToday = d.iso === today;
      return `
        <div class="chart-col ${isToday ? 'is-today' : ''}">
          <span class="chart-val">${d.minutes > 0 ? d.minutes : ''}</span>
          <div class="chart-bar-wrap">
            <div class="chart-bar" style="height:${height}%" title="${d.minutes} min"></div>
          </div>
          <span class="chart-day">${esc(d.weekday)}</span>
        </div>`;
    }).join('');

    if (goalLine) {
      const bottom = 24 + (goalMin / maxVal) * 162;
      goalLine.style.bottom = `${Math.min(186, Math.max(24, bottom))}px`;
    }
  }

  function goToDueDeck() {
    const deck = state.decks.find((d) => d.cards.some(isCardDue)) || state.decks[0];
    if (!deck) {
      go('flashcards');
      toast('Crie seu primeiro baralho para começar.');
      return;
    }
    selectedDeckId = deck.id;
    flash.active = false;
    go('flashcards');
    if (totalDue() > 0) startStudy(deck);
    else toast('Nada pendente por hoje. Você pode praticar todos os cartões.');
  }

  /* =========================================================
     Timer Pomodoro
     ========================================================= */

  const TIMER_MODES = { focus: 'Foco', short: 'Pausa curta', long: 'Pausa longa' };
  const TIMER_CIRC = 2 * Math.PI * 112;

  const timer = {
    mode: 'focus',
    durationMs: 25 * 60000,
    remainingMs: 25 * 60000,
    running: false,
    endAt: 0,
    interval: 0,
    segStartedAt: 0,
    segBudgetMs: 0
  };

  function durationFor(mode) {
    const s = state.settings;
    const minutes = mode === 'focus' ? s.focus : mode === 'short' ? s.short : s.long;
    return Math.max(1, Number(minutes) || 1) * 60000;
  }

  function configureMode(mode) {
    timer.mode = mode;
    timer.durationMs = durationFor(mode);
    timer.remainingMs = timer.durationMs;
    timer.endAt = 0;
    timer.segStartedAt = 0;
    timer.segBudgetMs = 0;
  }

  function addFocus(ms) {
    if (ms < 400) return;
    const day = ensureDay();
    day.focusSeconds += Math.round(ms / 1000);
    save();
  }

  function creditFocusSegment() {
    if (!timer.running || timer.mode !== 'focus' || !timer.segStartedAt) return;
    const elapsed = Math.min(Date.now() - timer.segStartedAt, timer.segBudgetMs);
    timer.segStartedAt = 0;
    addFocus(elapsed);
  }

  function stopTicker() {
    if (timer.interval) {
      clearInterval(timer.interval);
      timer.interval = 0;
    }
  }

  function updateDocumentTitle() {
    document.title = timer.running
      ? `${formatClock(timer.remainingMs)} · ${TIMER_MODES[timer.mode]} — Estuda+`
      : 'Estuda+';
  }

  function updateTimerDisplay() {
    const time = $('#timerTime');
    if (time) time.textContent = formatClock(timer.remainingMs);
    const ring = $('#timerDial');
    if (ring) {
      const frac = timer.durationMs > 0 ? timer.remainingMs / timer.durationMs : 0;
      ring.setAttribute('stroke-dasharray', TIMER_CIRC.toFixed(2));
      ring.setAttribute('stroke-dashoffset', (TIMER_CIRC * (1 - frac)).toFixed(2));
    }
    updateDocumentTitle();
  }

  function updateTimerUI() {
    $$('.mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === timer.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    updateTimerDisplay();

    const caption = $('#timerCaption');
    if (caption) {
      const labels = { focus: 'Hora de focar', short: 'Respire um pouco', long: 'Pausa longa' };
      const inProgress = timer.remainingMs < timer.durationMs;
      caption.textContent = timer.running
        ? (timer.mode === 'focus' ? 'Foco em andamento' : 'Pausa em andamento')
        : inProgress ? 'Pausado' : labels[timer.mode];
    }

    const startIcon = $('#timerStartIcon');
    const startLabel = $('#timerStartLabel');
    const inProgress = timer.remainingMs < timer.durationMs;
    if (startIcon) startIcon.innerHTML = icon(timer.running ? 'pause' : 'play');
    if (startLabel) startLabel.textContent = timer.running ? 'Pausar' : inProgress ? 'Continuar' : 'Começar';

    const day = getDay();
    const goalMin = Math.max(1, Number(state.settings.goal) || 120);
    const pct = Math.min(100, Math.round(((day.focusSeconds / 60) / goalMin) * 100));

    const setText = (id, text) => {
      const el = $(`#${id}`);
      if (el) el.textContent = text;
    };

    setText('timerTodayBadge', `${pct}%`);
    setText('timerToday', formatMinutes(day.focusSeconds));
    setText('timerTodayHint', `${Math.round(day.focusSeconds / 60)} de ${goalMin} min da meta`);
    setText('timerSessions', String(day.sessions || 0));
    setText('timerCardsToday', String(day.reviews || 0));

    const bar = $('#timerTodayBar');
    if (bar) bar.style.width = `${pct}%`;

    const dots = $('#sessionDots');
    if (dots) {
      const sessions = day.sessions || 0;
      let filled = sessions % 4;
      if (sessions > 0 && filled === 0) filled = 4;
      dots.innerHTML = Array.from({ length: 4 }, (_, i) =>
        `<span class="session-dot ${i < filled ? 'is-filled' : ''}"></span>`
      ).join('');
    }
    setText('cycleLabel', `${plural(day.sessions || 0, 'ciclo concluído', 'ciclos concluídos')} hoje`);

    const inputs = [
      ['#cfgFocus', state.settings.focus],
      ['#cfgShort', state.settings.short],
      ['#cfgLong', state.settings.long],
      ['#cfgGoal', state.settings.goal]
    ];
    inputs.forEach(([sel, value]) => {
      const input = $(sel);
      if (input && document.activeElement !== input) input.value = value;
    });
  }

  function tickTimer() {
    timer.remainingMs = Math.max(0, timer.endAt - Date.now());
    updateTimerDisplay();
    if (timer.remainingMs <= 0) completeTimer();
  }

  function startTimer() {
    if (timer.running) {
      pauseTimer();
      return;
    }
    if (timer.remainingMs <= 300) timer.remainingMs = timer.durationMs;
    timer.running = true;
    timer.segStartedAt = Date.now();
    timer.segBudgetMs = timer.remainingMs;
    timer.endAt = Date.now() + timer.remainingMs;
    stopTicker();
    timer.interval = window.setInterval(tickTimer, 250);
    updateTimerUI();
  }

  function pauseTimer() {
    if (!timer.running) return;
    creditFocusSegment();
    timer.remainingMs = Math.max(0, timer.endAt - Date.now());
    timer.running = false;
    stopTicker();
    updateTimerUI();
    renderHome();
  }

  function resetTimer() {
    if (timer.running) creditFocusSegment();
    timer.running = false;
    stopTicker();
    configureMode(timer.mode);
    updateTimerUI();
    renderHome();
  }

  function skipTimer() {
    const wasFocus = timer.mode === 'focus';
    if (timer.running) creditFocusSegment();
    timer.running = false;
    stopTicker();
    configureMode(wasFocus ? 'short' : 'focus');
    updateTimerUI();
    renderHome();
    toast(wasFocus ? 'Etapa pulada. Faça uma pausa.' : 'Pausa pulada. De volta ao foco.');
  }

  function completeTimer() {
    const finishedMode = timer.mode;
    creditFocusSegment();
    timer.running = false;
    stopTicker();
    timer.remainingMs = 0;

    let next = 'focus';
    if (finishedMode === 'focus') {
      const day = ensureDay();
      day.sessions += 1;
      save();
      next = day.sessions % 4 === 0 ? 'long' : 'short';
      toast(day.sessions % 4 === 0
        ? 'Ciclo completo! Agora uma pausa mais longa. 🌿'
        : 'Foco concluído! Faça uma pausa. ☕');
    } else {
      toast('Pausa concluída. Bora voltar ao foco? ✨');
    }

    chime();
    configureMode(next);
    updateTimerUI();
    renderHome();
  }

  function setTimerMode(mode) {
    if (!TIMER_MODES[mode]) return;
    if (timer.running) {
      creditFocusSegment();
      timer.running = false;
      stopTicker();
    }
    configureMode(mode);
    updateTimerUI();
  }

  function updateTimerSettings(key, input) {
    if (!requireOwner()) {
      updateTimerUI();
      return;
    }
    const limits = { focus: [1, 180], short: [1, 60], long: [1, 90], goal: [5, 720] };
    const [min, max] = limits[key] || [1, 999];
    const value = Math.min(max, Math.max(min, parseInt(input.value, 10) || min));
    state.settings[key] = value;
    input.value = value;
    save();
    if (timer.mode === key && !timer.running) configureMode(timer.mode);
    updateTimerUI();
    renderHome();
  }

  /* =========================================================
     Modal
     ========================================================= */

  let modalOnClose = null;
  let lastFocused = null;

  function openModal({ title, body, footer = '', size = '' }) {
    const overlay = $('#modalOverlay');
    if (!overlay) return;
    lastFocused = document.activeElement;
    modalOnClose = null;
    $('#modalTitle').textContent = title;
    const bodyEl = $('#modalBody');
    bodyEl.innerHTML = body;
    bodyEl.oninput = null;
    bodyEl.onchange = null;
    bodyEl.onclick = null;
    $('#modalFooter').innerHTML = footer;
    $('.modal', overlay).classList.toggle('modal-lg', size === 'lg');
    $('.modal', overlay).setAttribute('data-area-modal', 'false');
    overlay.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(() => {
      const target = bodyEl.querySelector('input, textarea, select, button');
      if (target) target.focus();
    });
  }

  function closeModal(result = null) {
    const overlay = $('#modalOverlay');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.body.classList.remove('modal-open');
    const bodyEl = $('#modalBody');
    bodyEl.innerHTML = '';
    bodyEl.oninput = null;
    bodyEl.onchange = null;
    bodyEl.onclick = null;
    $('#modalFooter').innerHTML = '';
    $('.modal', overlay).classList.remove('modal-lg');
    $('.modal', overlay).setAttribute('data-area-modal', 'false');
    const cb = modalOnClose;
    modalOnClose = null;
    if (cb) cb(result === true);
    if (lastFocused && typeof lastFocused.focus === 'function' && lastFocused.isConnected) {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  function confirmDialog(title, message, okLabel = 'Confirmar') {
    return new Promise((resolve) => {
      openModal({
        title,
        body: `<p>${esc(message)}</p>`,
        footer: `<button class="btn btn-ghost" type="button" data-close>Cancelar</button><button class="btn btn-danger" type="button" id="confirmOk">${esc(okLabel)}</button>`
      });
      modalOnClose = (ok) => resolve(ok);
      const btn = $('#confirmOk');
      if (btn) btn.addEventListener('click', () => closeModal(true));
    });
  }

  /* =========================================================
     Dados: backup, restauração e reset
     ========================================================= */

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `estuda-backup-${todayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Backup exportado! 📥');
  }

  async function importDataFile(file) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.decks) || !Array.isArray(parsed.quizzes) || !Array.isArray(parsed.notes)) {
        throw new Error('formato inválido');
      }
      const ok = await confirmDialog(
        'Restaurar backup',
        'Isso substitui todos os baralhos, quizzes, resumos e o histórico atuais pelos dados do arquivo. Continuar?',
        'Restaurar'
      );
      if (!ok) return;

      state = normalizeState(parsed);
      save();
      selectedDeckId = state.decks[0]?.id ?? null;
      currentNoteId = state.notes[0]?.id ?? null;
      flash = { active: false, deckId: null, queue: [], index: 0, flipped: false, correct: 0, wrong: 0, done: false };
      quizRun = null;
      applyTheme(state.theme, false);
      timer.running = false;
      stopTicker();
      configureMode('focus');
      updateTimerUI();
      renderHome();
      renderFlashcards();
      renderQuiz();
      renderNotes();
      toast('Backup restaurado com sucesso!');
    } catch (err) {
      console.warn(err);
      toast('Arquivo inválido. Use um backup exportado daqui.');
    }
  }

  async function resetData() {
    const ok = await confirmDialog(
      'Zerar tudo?',
      'Todos os baralhos, quizzes, resumos e o histórico serão apagados deste navegador. Essa ação não pode ser desfeita.',
      'Apagar tudo'
    );
    if (!ok) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      /* ignora */
    }
    location.reload();
  }

  /* =========================================================
     Flashcards
     ========================================================= */

  function emptyStateHtml(emoji, title, text, buttonLabel, buttonAttrs = '') {
    return `
      <div class="empty-state">
        <div class="empty-emoji" aria-hidden="true">${emoji}</div>
        <h3>${esc(title)}</h3>
        <p>${esc(text)}</p>
        <button class="btn btn-primary" type="button" ${buttonAttrs}>${buttonLabel}</button>
      </div>`;
  }

  function renderFlashcards() {
    if (!state.decks.length) {
      selectedDeckId = null;
    } else if (!selectedDeckId || !state.decks.some((d) => d.id === selectedDeckId)) {
      selectedDeckId = state.decks[0].id;
    }
    renderDeckList();
    renderDeckPanel();
  }

  function renderDeckList() {
    const list = $('#deckList');
    const count = $('#deckCount');
    if (count) count.textContent = String(state.decks.length);
    if (!list) return;

    if (!state.decks.length) {
      list.innerHTML = '<p class="hint" style="padding:8px 10px;">Nenhum baralho ainda.</p>';
      return;
    }

    list.innerHTML = state.decks.map((deck) => {
      const due = deck.cards.filter(isCardDue).length;
      return `
        <button class="deck-item ${deck.id === selectedDeckId ? 'is-active' : ''}" type="button" data-deck="${deck.id}">
          <span class="deck-emoji" aria-hidden="true">🗂️</span>
          <span class="deck-meta">
            <strong>${esc(deck.name)}</strong>
            <small>${plural(deck.cards.length, 'cartão', 'cartões')}${due > 0 ? ` · ${due} para revisar` : ''}</small>
          </span>
          ${due > 0 ? `<span class="deck-badge">${due}</span>` : ''}
        </button>`;
    }).join('');
  }

  function renderDeckPanel() {
    const panel = $('#deckPanel');
    if (!panel) return;

    if (!state.decks.length) {
      panel.innerHTML = emptyStateHtml(
        '🗂️',
        'Crie seu primeiro baralho',
        'Organize os cartões por matéria ou assunto. Depois é só revisar um pouquinho por dia.',
        `Criar baralho`,
        'data-create-deck class="owner-only"'
      );
      return;
    }

    const deck = state.decks.find((d) => d.id === selectedDeckId) || state.decks[0];
    selectedDeckId = deck.id;

    if (flash.active && flash.deckId === deck.id) {
      renderStudy(panel, deck);
      return;
    }

    const due = deck.cards.filter(isCardDue).length;

    const header = `
      <div class="deck-head">
        <div class="deck-title">
          <span class="eyebrow">Baralho</span>
          <h3>${esc(deck.name)}</h3>
          <p>${plural(deck.cards.length, 'cartão', 'cartões')} · ${due > 0 ? `${due} para revisar` : 'em dia'}</p>
        </div>
        <div class="deck-actions owner-only">
          <button class="btn btn-soft btn-sm" type="button" data-add-card>${icon('plus')} Cartão</button>
          <button class="icon-btn" type="button" data-edit-deck aria-label="Renomear baralho" title="Renomear">${icon('edit')}</button>
          <button class="icon-btn is-danger" type="button" data-del-deck aria-label="Excluir baralho" title="Excluir">${icon('trash')}</button>
        </div>
      </div>`;

    let body = '';
    if (deck.cards.length) {
      body = `
        <div class="study-cta">
          <span class="study-cta-icon">${icon('layers')}</span>
          <div class="study-cta-copy">
            <strong>${due > 0 ? `${plural(due, 'cartão pronto', 'cartões prontos')} para revisar` : 'Tudo revisado por hoje 👏'}</strong>
            <span>${due > 0 ? 'A revisão espaçada mostra cada cartão na hora certa.' : 'Quer praticar mesmo assim? Todos os cartões estão liberados.'}</span>
          </div>
          <button class="btn btn-primary" type="button" data-start-study>${due > 0 ? 'Estudar agora' : 'Praticar todos'}</button>
        </div>
        <div class="card-rows">
          ${deck.cards.map((card) => `
            <div class="card-row">
              <div class="card-row-main">
                <strong>${esc(card.front)}</strong>
                <span>${esc(card.back)}</span>
              </div>
              <span class="due-chip ${isCardDue(card) ? 'is-due' : ''}">${dueLabel(card)}</span>
              <div class="row-actions owner-only">
                <button class="icon-btn" type="button" data-edit-card="${card.id}" aria-label="Editar cartão" title="Editar">${icon('edit')}</button>
                <button class="icon-btn is-danger" type="button" data-del-card="${card.id}" aria-label="Excluir cartão" title="Excluir">${icon('trash')}</button>
              </div>
            </div>`).join('')}
        </div>`;
    } else {
      body = emptyStateHtml(
        '✏️',
        'Adicione seu primeiro cartão',
        'Uma pergunta na frente, a resposta no verso. Simples assim.',
        'Adicionar cartão',
        'data-add-card class="owner-only"'
      );
    }

    panel.innerHTML = header + body;
    applyArea();
  }

  function startStudy(deck) {
    if (!deck || !deck.cards.length) {
      toast('Adicione cartões antes de estudar.');
      return;
    }
    const due = deck.cards.filter(isCardDue);
    const pool = (due.length ? due : deck.cards).slice();
    pool.sort((a, b) => (Number(a.box) || 0) - (Number(b.box) || 0) || String(a.due || '').localeCompare(String(b.due || '')));

    selectedDeckId = deck.id;
    flash = {
      active: true,
      deckId: deck.id,
      queue: pool.map((c) => c.id),
      index: 0,
      flipped: false,
      correct: 0,
      wrong: 0,
      done: false
    };
    renderFlashcards();
  }

  function renderStudy(panel, deck) {
    if (flash.done) {
      const total = flash.queue.length;
      const pct = total ? Math.round((flash.correct / total) * 100) : 0;
      let emoji = '🌱';
      let title = 'Sessão concluída';
      let text = 'Revisar de novo amanhã é o segredo para não esquecer.';
      if (pct === 100) {
        emoji = '🏆';
        title = 'Gabaritou!';
        text = 'Você acertou tudo. Que tal revisar de novo amanhã para consolidar?';
      } else if (pct >= 70) {
        emoji = '🎉';
        title = 'Muito bem!';
        text = 'Os cartões que você errou voltam logo para a revisão.';
      } else if (pct >= 40) {
        emoji = '💪';
        title = 'Bom caminho!';
        text = 'Errar faz parte. Os cartões difíceis ficam marcados para voltar em breve.';
      }

      panel.innerHTML = `
        <div class="study-summary">
          <div class="summary-emoji" aria-hidden="true">${emoji}</div>
          <h3>${title}</h3>
          <p>${text}</p>
          <div class="summary-stats">
            <div class="summary-stat is-good"><strong>${flash.correct}</strong><span>acertos</span></div>
            <div class="summary-stat is-bad"><strong>${flash.wrong}</strong><span>erros</span></div>
            <div class="summary-stat"><strong>${pct}%</strong><span>aproveitamento</span></div>
          </div>
          <div class="summary-actions">
            <button class="btn btn-primary" type="button" data-study-again>${icon('rotate')} Estudar de novo</button>
            <button class="btn btn-ghost" type="button" data-exit-study>Voltar ao baralho</button>
          </div>
        </div>`;
      return;
    }

    const total = flash.queue.length;
    const card = deck.cards.find((c) => c.id === flash.queue[flash.index]);

    if (!card) {
      flash.active = false;
      renderDeckPanel();
      return;
    }

    const pct = total ? Math.round((flash.index / total) * 100) : 0;

    panel.innerHTML = `
      <div class="study-top">
        <button class="btn btn-ghost btn-sm" type="button" data-exit-study>${icon('arrowLeft')} Voltar</button>
        <span class="study-count">${flash.index + 1} de ${total}</span>
      </div>
      <div class="study-progress"><span style="width:${pct}%"></span></div>
      <div class="flip-card ${flash.flipped ? 'is-flipped' : ''}" id="flipCard" role="button" tabindex="0" aria-label="Cartão de estudo. Clique para virar.">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <span class="face-label">Pergunta</span>
            <p style="white-space:pre-wrap">${esc(card.front)}</p>
            <small>Clique no cartão para ver a resposta</small>
          </div>
          <div class="flip-face flip-back">
            <span class="face-label">Resposta</span>
            <p style="white-space:pre-wrap">${esc(card.back)}</p>
            <small>Como foi? Marque abaixo.</small>
          </div>
        </div>
      </div>
      <div class="study-actions">
        <button class="btn btn-wrong" type="button" data-grade="wrong" ${flash.flipped ? '' : 'disabled'}>${icon('x')} Errei</button>
        <button class="btn btn-right" type="button" data-grade="right" ${flash.flipped ? '' : 'disabled'}>${icon('check')} Acertei</button>
      </div>
      <p class="kbd-hint">Espaço vira o cartão · ← errei · → acertei</p>`;
  }

  function toggleStudyFlip() {
    if (!flash.active || flash.done) return;
    flash.flipped = !flash.flipped;
    const el = $('#flipCard');
    if (el) el.classList.toggle('is-flipped', flash.flipped);
    $$('[data-grade]').forEach((btn) => {
      btn.disabled = !flash.flipped;
    });
  }

  function gradeStudy(grade) {
    if (!flash.active || !flash.flipped || flash.done) return;
    const deck = state.decks.find((d) => d.id === flash.deckId);
    if (!deck) return;
    const card = deck.cards.find((c) => c.id === flash.queue[flash.index]);

    if (card) {
      card.reviews = (Number(card.reviews) || 0) + 1;
      if (grade === 'right') {
        card.box = Math.min(6, (Number(card.box) || 0) + 1);
        card.due = addDaysISO(INTERVALS[card.box] ?? 1);
      } else {
        card.box = 0;
        card.due = todayISO();
      }
      const day = ensureDay();
      day.reviews += 1;
      save();
    }

    if (grade === 'right') flash.correct += 1;
    else flash.wrong += 1;

    flash.index += 1;
    flash.flipped = false;
    if (flash.index >= flash.queue.length) flash.done = true;

    renderDeckList();
    renderDeckPanel();
    renderHome();
  }

  function exitStudy() {
    flash.active = false;
    flash.flipped = false;
    flash.done = false;
    renderDeckList();
    renderDeckPanel();
  }

  function handleDeckPanelClick(event) {
    if (event.target.closest('[data-create-deck]')) {
      if (requireOwner()) openDeckModal();
      return;
    }

    const deck = state.decks.find((d) => d.id === selectedDeckId);
    if (!deck) return;

    if (event.target.closest('[data-add-card]')) {
      if (requireOwner()) openCardModal(deck.id);
      return;
    }
    if (event.target.closest('[data-start-study]')) {
      startStudy(deck);
      return;
    }
    if (event.target.closest('[data-exit-study]')) {
      exitStudy();
      return;
    }
    if (event.target.closest('[data-study-again]')) {
      startStudy(deck);
      return;
    }
    if (event.target.closest('#flipCard')) {
      toggleStudyFlip();
      return;
    }
    const gradeBtn = event.target.closest('[data-grade]');
    if (gradeBtn) {
      gradeStudy(gradeBtn.dataset.grade);
      return;
    }
    if (event.target.closest('[data-edit-deck]')) {
      if (requireOwner()) openDeckModal(deck);
      return;
    }
    if (event.target.closest('[data-del-deck]')) {
      if (requireOwner()) deleteDeck(deck);
      return;
    }
    const editCard = event.target.closest('[data-edit-card]');
    if (editCard) {
      if (requireOwner()) openCardModal(deck.id, editCard.dataset.editCard);
      return;
    }
    const delCard = event.target.closest('[data-del-card]');
    if (delCard && requireOwner()) {
      deleteCard(deck, delCard.dataset.delCard);
    }
  }

  function openDeckModal(deck = null) {
    openModal({
      title: deck ? 'Renomear baralho' : 'Novo baralho',
      body: `
        <form class="form" id="deckForm">
          <label class="field">
            <span>Nome do baralho</span>
            <input class="input" id="deckNameInput" maxlength="60" placeholder="Ex.: História do Brasil" value="${escAttr(deck ? deck.name : '')}" required>
          </label>
          <p class="hint">Dica: use nomes curtos, como "Biologia — Células".</p>
        </form>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
        <button class="btn btn-primary" type="submit" form="deckForm">${deck ? 'Salvar' : 'Criar baralho'}</button>`
    });

    const input = $('#deckNameInput');
    if (input) {
      input.focus();
      input.select();
    }

    const form = $('#deckForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = input.value.trim();
      if (!name) {
        toast('Digite um nome para o baralho.');
        return;
      }
      if (deck) {
        deck.name = name;
        toast('Baralho renomeado.');
      } else {
        const newDeck = { id: uid(), name, cards: [] };
        state.decks.push(newDeck);
        selectedDeckId = newDeck.id;
        toast('Baralho criado! Agora adicione cartões.');
      }
      save();
      closeModal();
      renderFlashcards();
      renderHome();
    });
  }

  function openCardModal(deckId, cardId = null) {
    const deck = state.decks.find((d) => d.id === deckId);
    if (!deck) return;
    const card = cardId ? deck.cards.find((c) => c.id === cardId) : null;

    openModal({
      title: card ? 'Editar cartão' : 'Novo cartão',
      body: `
        <form class="form" id="cardForm">
          <label class="field">
            <span>Frente (pergunta)</span>
            <textarea class="textarea" id="cardFront" maxlength="400" placeholder="Ex.: O que é mitose?" required>${esc(card ? card.front : '')}</textarea>
          </label>
          <label class="field">
            <span>Verso (resposta)</span>
            <textarea class="textarea" id="cardBack" maxlength="600" placeholder="Escreva a resposta com suas palavras." required>${esc(card ? card.back : '')}</textarea>
          </label>
          <p class="hint">Dica: uma ideia por cartão funciona melhor do que parágrafos longos.</p>
        </form>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
        <button class="btn btn-primary" type="submit" form="cardForm">${card ? 'Salvar' : 'Adicionar'}</button>`
    });

    const front = $('#cardFront');
    if (front) {
      front.focus();
      front.select();
    }

    const form = $('#cardForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const frontValue = $('#cardFront').value.trim();
      const backValue = $('#cardBack').value.trim();
      if (!frontValue || !backValue) {
        toast('Preencha a frente e o verso do cartão.');
        return;
      }
      if (card) {
        card.front = frontValue;
        card.back = backValue;
        toast('Cartão atualizado.');
      } else {
        deck.cards.push({
          id: uid(),
          front: frontValue,
          back: backValue,
          box: 0,
          due: todayISO(),
          reviews: 0
        });
        toast('Cartão adicionado!');
      }
      save();
      closeModal();
      renderFlashcards();
      renderHome();
    });
  }

  async function deleteCard(deck, cardId) {
    const card = deck.cards.find((c) => c.id === cardId);
    if (!card) return;
    const ok = await confirmDialog(
      'Excluir cartão',
      `O cartão "${card.front}" será apagado.`,
      'Excluir'
    );
    if (!ok) return;
    deck.cards = deck.cards.filter((c) => c.id !== cardId);
    save();
    renderFlashcards();
    renderHome();
    toast('Cartão excluído.');
  }

  async function deleteDeck(deck) {
    const ok = await confirmDialog(
      'Excluir baralho',
      `O baralho "${deck.name}" e todos os seus cartões serão apagados. Deseja continuar?`,
      'Excluir'
    );
    if (!ok) return;
    state.decks = state.decks.filter((d) => d.id !== deck.id);
    if (selectedDeckId === deck.id) selectedDeckId = state.decks[0]?.id ?? null;
    if (flash.deckId === deck.id) flash.active = false;
    save();
    renderFlashcards();
    renderHome();
    toast('Baralho excluído.');
  }

  /* =========================================================
     Quiz
     ========================================================= */

  function bestScore(quiz) {
    let best = null;
    (quiz.attempts || []).forEach((attempt) => {
      const total = Number(attempt.total) || 0;
      if (!total) return;
      const pct = Math.round(((Number(attempt.score) || 0) / total) * 100);
      if (best === null || pct > best) best = pct;
    });
    return best;
  }

  function renderQuiz() {
    const host = $('#quizContent');
    if (!host) return;

    if (quizRun) {
      renderQuizRunner(host);
      return;
    }

    if (!state.quizzes.length) {
      host.innerHTML = emptyStateHtml(
        '🧠',
        'Teste o que você aprendeu',
        'Crie um quiz com alternativas e descubra o que já está fixado de verdade.',
        'Criar meu primeiro quiz',
        'data-create-quiz class="owner-only"'
      );
      return;
    }

    host.innerHTML = `<div class="quiz-grid">${state.quizzes.map((quiz) => {
      const best = bestScore(quiz);
      const attempts = quiz.attempts?.length || 0;
      return `
        <article class="card quiz-card">
          <div class="quiz-card-top">
            <span class="quiz-card-icon" aria-hidden="true">${icon('quiz')}</span>
            <div class="quiz-card-title">
              <h3>${esc(quiz.title)}</h3>
              <span>${plural(quiz.questions.length, 'pergunta', 'perguntas')}</span>
            </div>
          </div>
          <div class="quiz-meta">
            <span class="quiz-chip">${plural(attempts, 'tentativa', 'tentativas')}</span>
            ${best !== null
              ? `<span class="quiz-chip is-best">${icon('check')} Melhor: ${best}%</span>`
              : '<span class="quiz-chip">Ainda não feito</span>'}
          </div>
          <div class="quiz-card-actions">
            <button class="btn btn-primary btn-sm" type="button" data-start-quiz="${quiz.id}" ${quiz.questions.length ? '' : 'disabled'}>
              ${icon('play')} ${attempts ? 'Refazer' : 'Começar'}
            </button>
            <button class="icon-btn owner-only" type="button" data-edit-quiz="${quiz.id}" aria-label="Editar quiz" title="Editar">${icon('edit')}</button>
            <button class="icon-btn is-danger owner-only" type="button" data-del-quiz="${quiz.id}" aria-label="Excluir quiz" title="Excluir">${icon('trash')}</button>
          </div>
        </article>`;
    }).join('')}</div>`;
    applyArea();
  }

  function startQuiz(id) {
    const quiz = state.quizzes.find((q) => q.id === id);
    if (!quiz || !quiz.questions.length) {
      toast('Este quiz ainda não tem perguntas.');
      return;
    }
    quizRun = { quizId: id, index: 0, selected: null, answers: [], finished: false, score: 0 };
    renderQuiz();
  }

  function renderQuizRunner(host) {
    const quiz = state.quizzes.find((q) => q.id === quizRun.quizId);
    if (!quiz) {
      quizRun = null;
      renderQuiz();
      return;
    }

    if (quizRun.finished) {
      host.innerHTML = quizResultHtml(quiz);
      return;
    }

    const total = quiz.questions.length;
    const question = quiz.questions[quizRun.index];
    if (!question) {
      finishQuizRun(quiz);
      return;
    }

    const answered = quizRun.selected !== null;
    const progress = Math.round(((quizRun.index + (answered ? 1 : 0)) / total) * 100);
    const correct = question.correct;

    const options = question.options.map((option, i) => {
      let cls = 'option';
      if (answered) {
        if (i === correct) cls += ' is-correct';
        else if (i === quizRun.selected) cls += ' is-wrong';
        else cls += ' is-dim';
      }
      return `
        <button class="${cls}" type="button" data-option="${i}" ${answered ? 'disabled' : ''}>
          <span class="option-letter">${String.fromCharCode(65 + i)}</span>
          <span>${esc(option)}</span>
        </button>`;
    }).join('');

    const feedback = answered
      ? `<p class="feedback ${quizRun.selected === correct ? 'is-good' : 'is-bad'}">
          ${quizRun.selected === correct
            ? 'Isso! Resposta certa.'
            : `Quase! A resposta correta é "${esc(question.options[correct])}".`}
        </p>`
      : '';

    host.innerHTML = `
      <article class="card quiz-runner">
        <div class="runner-top">
          <button class="btn btn-ghost btn-sm" type="button" data-exit-quiz>${icon('arrowLeft')} Sair</button>
          <span class="runner-title">${esc(quiz.title)}</span>
          <span class="study-count">${quizRun.index + 1}/${total}</span>
        </div>
        <div class="runner-progress"><span style="width:${progress}%"></span></div>
        <p class="question-count">Pergunta ${quizRun.index + 1}</p>
        <h3 class="question-text">${esc(question.text)}</h3>
        <div class="options">${options}</div>
        ${feedback}
        <div class="runner-foot">
          ${answered ? `<button class="btn btn-primary" type="button" data-next-question>
            ${quizRun.index === total - 1 ? 'Ver resultado' : 'Próxima'} ${icon('arrowRight')}
          </button>` : ''}
        </div>
      </article>`;
  }

  function answerQuizOption(index) {
    if (!quizRun || quizRun.finished || quizRun.selected !== null) return;
    const quiz = state.quizzes.find((q) => q.id === quizRun.quizId);
    if (!quiz) return;
    const question = quiz.questions[quizRun.index];
    if (!question || index < 0 || index >= question.options.length) return;

    quizRun.selected = index;
    quizRun.answers.push({
      qIndex: quizRun.index,
      selected: index,
      correct: index === question.correct
    });
    renderQuiz();
  }

  function nextQuizQuestion() {
    if (!quizRun || quizRun.finished) return;
    const quiz = state.quizzes.find((q) => q.id === quizRun.quizId);
    if (!quiz) return;

    if (quizRun.index < quiz.questions.length - 1) {
      quizRun.index += 1;
      quizRun.selected = null;
      renderQuiz();
    } else {
      finishQuizRun(quiz);
    }
  }

  function finishQuizRun(quiz) {
    quizRun.finished = true;
    quizRun.score = quizRun.answers.filter((a) => a.correct).length;
    const total = quiz.questions.length;

    quiz.attempts = Array.isArray(quiz.attempts) ? quiz.attempts : [];
    quiz.attempts.push({ date: Date.now(), score: quizRun.score, total });

    const day = ensureDay();
    day.quizzes += 1;
    save();
    renderQuiz();
    renderHome();
    toast('Quiz concluído! 🎯');
  }

  function quizResultHtml(quiz) {
    const total = quiz.questions.length;
    const score = quizRun.score;
    const pct = total ? Math.round((score / total) * 100) : 0;

    let emoji = '🌱';
    let title = 'É assim que se aprende';
    let text = 'Revise o conteúdo com calma e tente outra vez. Cada tentativa conta.';
    if (pct === 100) {
      emoji = '🏆';
      title = 'Perfeito!';
      text = 'Você dominou o conteúdo desse quiz. Que tal revisar de novo daqui a alguns dias?';
    } else if (pct >= 80) {
      emoji = '🎉';
      title = 'Mandou muito bem!';
      text = 'Só alguns detalhes escaparam. Dê uma olhada nas respostas e tente de novo.';
    } else if (pct >= 50) {
      emoji = '💪';
      title = 'Bom caminho!';
      text = 'Você já sabe boa parte. Revise as respostas erradas e tente outra vez.';
    }

    const review = quizRun.answers.map((answer) => {
      const question = quiz.questions[answer.qIndex];
      if (!question) return '';
      return `
        <div class="review-row">
          <span class="review-mark ${answer.correct ? 'is-good' : 'is-bad'}">${icon(answer.correct ? 'check' : 'x')}</span>
          <span>
            <strong>${esc(question.text)}</strong>
            ${answer.correct
              ? 'Você acertou.'
              : `Sua resposta: ${esc(question.options[answer.selected])} · Correta: ${esc(question.options[question.correct])}`}
          </span>
        </div>`;
    }).join('');

    return `
      <article class="card quiz-runner result">
        <div class="score-circle" style="--pct:${pct}">
          <div class="score-inner">
            <strong>${pct}%</strong>
            <span>${score} de ${total} acertos</span>
          </div>
        </div>
        <h3>${emoji} ${title}</h3>
        <p>${text}</p>
        ${review ? `<div class="review-list">${review}</div>` : ''}
        <div class="result-actions">
          <button class="btn btn-primary" type="button" data-retry-quiz>${icon('rotate')} Tentar de novo</button>
          <button class="btn btn-ghost" type="button" data-exit-quiz>Voltar aos quizzes</button>
        </div>
      </article>`;
  }

  function exitQuiz() {
    quizRun = null;
    renderQuiz();
  }

  async function deleteQuiz(quiz) {
    const ok = await confirmDialog(
      'Excluir quiz',
      `O quiz "${quiz.title}" e o histórico de tentativas serão apagados.`,
      'Excluir'
    );
    if (!ok) return;
    state.quizzes = state.quizzes.filter((q) => q.id !== quiz.id);
    if (quizRun && quizRun.quizId === quiz.id) quizRun = null;
    save();
    renderQuiz();
    renderHome();
    toast('Quiz excluído.');
  }

  function handleQuizClick(event) {
    if (event.target.closest('[data-create-quiz]')) {
      if (requireOwner()) openQuizEditor();
      return;
    }

    const start = event.target.closest('[data-start-quiz]');
    if (start) {
      startQuiz(start.dataset.startQuiz);
      return;
    }

    const edit = event.target.closest('[data-edit-quiz]');
    if (edit) {
      if (requireOwner()) openQuizEditor(edit.dataset.editQuiz);
      return;
    }

    const del = event.target.closest('[data-del-quiz]');
    if (del) {
      const quiz = state.quizzes.find((q) => q.id === del.dataset.delQuiz);
      if (quiz && requireOwner()) deleteQuiz(quiz);
      return;
    }

    const option = event.target.closest('[data-option]');
    if (option) {
      answerQuizOption(Number(option.dataset.option));
      return;
    }

    if (event.target.closest('[data-next-question]')) {
      nextQuizQuestion();
      return;
    }

    if (event.target.closest('[data-retry-quiz]')) {
      const id = quizRun?.quizId;
      if (id) startQuiz(id);
      return;
    }

    if (event.target.closest('[data-exit-quiz]')) {
      exitQuiz();
    }
  }

  function openQuizEditor(quizId = null) {
    const quiz = quizId ? state.quizzes.find((q) => q.id === quizId) : null;
    let questions = quiz && quiz.questions.length
      ? quiz.questions.map((q) => ({ text: q.text, options: q.options.slice(0, 4), correct: q.correct }))
      : [{ text: '', options: ['', '', '', ''], correct: 0 }];

    openModal({
      title: quiz ? 'Editar quiz' : 'Criar quiz',
      size: 'lg',
      body: `
        <div class="form">
          <label class="field">
            <span>Título do quiz</span>
            <input class="input" id="quizTitleInput" maxlength="80" placeholder="Ex.: Revisão de História" value="${escAttr(quiz ? quiz.title : '')}">
          </label>
          <div id="qEditors"></div>
          <button class="btn btn-ghost editor-add" type="button" id="addQuestionBtn">${icon('plus')} Adicionar pergunta</button>
          <p class="hint">Preencha a pergunta, as 4 alternativas e marque a bolinha da correta.</p>
        </div>`,
      footer: `
        <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
        <button class="btn btn-primary" type="button" id="saveQuizBtn">${quiz ? 'Salvar alterações' : 'Criar quiz'}</button>`
    });

    const body = $('#modalBody');
    if (!body) return;

    const renderEditors = () => {
      const wrap = $('#qEditors');
      if (!wrap) return;
      wrap.innerHTML = questions.map((q, i) => `
        <div class="q-editor" data-q="${i}">
          <div class="q-editor-head">
            <span class="q-num">Pergunta ${i + 1}</span>
            <button class="icon-btn is-danger" type="button" data-remove-q="${i}" aria-label="Remover pergunta" title="Remover pergunta" ${questions.length === 1 ? 'disabled' : ''}>${icon('trash')}</button>
          </div>
          <input class="input" data-q-text maxlength="240" placeholder="Digite a pergunta" value="${escAttr(q.text)}">
          <div class="options-editor">
            ${q.options.map((opt, j) => `
              <div class="opt-row">
                <input type="radio" name="correct-${i}" data-q-correct="${j}" ${q.correct === j ? 'checked' : ''} aria-label="Alternativa ${j + 1} correta">
                <input class="input" data-q-opt="${j}" maxlength="160" placeholder="Alternativa ${j + 1}" value="${escAttr(opt)}">
              </div>`).join('')}
          </div>
          <p class="hint">A bolinha marca a alternativa correta.</p>
        </div>`).join('');
    };

    renderEditors();

    body.oninput = (event) => {
      const qEl = event.target.closest('.q-editor');
      if (!qEl) return;
      const index = Number(qEl.dataset.q);
      if (!questions[index]) return;
      if (event.target.matches('[data-q-text]')) {
        questions[index].text = event.target.value;
      } else if (event.target.matches('[data-q-opt]')) {
        const optIndex = Number(event.target.dataset.qOpt);
        questions[index].options[optIndex] = event.target.value;
      }
    };

    body.onchange = (event) => {
      if (!event.target.matches('[data-q-correct]')) return;
      const qEl = event.target.closest('.q-editor');
      if (!qEl) return;
      const index = Number(qEl.dataset.q);
      if (questions[index]) questions[index].correct = Number(event.target.dataset.qCorrect);
    };

    body.onclick = (event) => {
      if (event.target.closest('#addQuestionBtn')) {
        questions.push({ text: '', options: ['', '', '', ''], correct: 0 });
        renderEditors();
        const inputs = $$('.q-editor [data-q-text]');
        if (inputs.length) inputs[inputs.length - 1].focus();
        return;
      }
      const removeBtn = event.target.closest('[data-remove-q]');
      if (removeBtn) {
        const index = Number(removeBtn.dataset.removeQ);
        if (questions.length > 1) {
          questions.splice(index, 1);
          renderEditors();
        }
      }
    };

    const saveBtn = $('#saveQuizBtn');
    if (!saveBtn) return;
    saveBtn.addEventListener('click', () => {
      const title = $('#quizTitleInput').value.trim();
      const cleaned = questions.map((q) => ({
        text: q.text.trim(),
        options: q.options.map((o) => o.trim()),
        correct: q.correct
      }));

      if (!title) {
        toast('Dê um título ao quiz.');
        return;
      }
      if (!cleaned.length) {
        toast('Adicione pelo menos uma pergunta.');
        return;
      }
      if (cleaned.some((q) => !q.text)) {
        toast('Preencha o texto de todas as perguntas.');
        return;
      }
      if (cleaned.some((q) => q.options.some((o) => !o))) {
        toast('Preencha as 4 alternativas de cada pergunta.');
        return;
      }

      if (quiz) {
        quiz.title = title;
        quiz.questions = cleaned;
        toast('Quiz atualizado.');
      } else {
        state.quizzes.push({ id: uid(), title, questions: cleaned, attempts: [] });
        toast('Quiz criado!');
      }
      save();
      closeModal();
      renderQuiz();
      renderHome();
    });
  }

  /* =========================================================
     Resumos
     ========================================================= */

  function noteSearchQuery() {
    const input = $('#noteSearch');
    return input ? input.value.trim().toLowerCase() : '';
  }

  function filteredNotes() {
    const query = noteSearchQuery();
    const sorted = state.notes.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    if (!query) return sorted;
    return sorted.filter((note) =>
      (note.title || '').toLowerCase().includes(query) ||
      (note.subject || '').toLowerCase().includes(query) ||
      (note.content || '').toLowerCase().includes(query)
    );
  }

  function renderNotes() {
    if (!state.notes.length) {
      currentNoteId = null;
    } else if (!currentNoteId || !state.notes.some((n) => n.id === currentNoteId)) {
      currentNoteId = state.notes[0].id;
    }
    renderNoteList();
    renderNoteEditor();
    applyArea();
  }

  function renderNoteList() {
    const list = $('#noteList');
    if (!list) return;

    if (!state.notes.length) {
      list.innerHTML = '<p class="hint" style="padding:10px;">Nenhum resumo ainda.</p>';
      return;
    }

    const notes = filteredNotes();
    if (!notes.length) {
      list.innerHTML = '<p class="hint" style="padding:10px;">Nada encontrado.</p>';
      return;
    }

    list.innerHTML = notes.map((note) => {
      const title = note.title.trim() || 'Sem título';
      const subject = note.subject.trim();
      return `
        <button class="note-item ${note.id === currentNoteId ? 'is-active' : ''}" type="button" data-note="${note.id}" title="${escAttr(title)}">
          <strong>${esc(title)}</strong>
          <small>${subject ? `<span class="note-subject">${esc(subject)}</span> · ` : ''}${esc(formatUpdated(note.updatedAt))}</small>
        </button>`;
    }).join('');
  }

  function renderNoteEditor() {
    const editor = $('#noteEditor');
    if (!editor) return;

    const note = state.notes.find((n) => n.id === currentNoteId);

    if (!note) {
      const hasNotes = state.notes.length > 0;
      editor.innerHTML = `
        <div class="note-editor-empty">
          <div class="empty-emoji" aria-hidden="true">📝</div>
          <h3>${hasNotes ? 'Escolha um resumo' : 'Seu primeiro resumo começa aqui'}</h3>
          <p>${hasNotes
            ? 'Selecione um resumo na lista ao lado para continuar escrevendo.'
            : 'Anote o que aprendeu com suas próprias palavras. É o jeito mais eficiente de fixar o conteúdo.'}</p>
          ${hasNotes ? '' : `<button class="btn btn-primary owner-only" type="button" data-new-note>${icon('plus')} Criar resumo</button>`}
        </div>`;
      return;
    }

    editor.innerHTML = `
      <div class="note-editor-head">
        <input class="note-title-input" id="noteTitle" maxlength="120" placeholder="Título do resumo" value="${escAttr(note.title)}" ${areaIsLocked() ? 'readonly aria-label="Título do resumo (somente leitura)"' : ''}>
        <button class="icon-btn is-danger owner-only" type="button" data-delete-note aria-label="Excluir resumo" title="Excluir resumo">${icon('trash')}</button>
      </div>
      <div class="note-meta-row">
        <input class="note-subject-input" id="noteSubject" maxlength="60" placeholder="Matéria / assunto" value="${escAttr(note.subject)}" ${areaIsLocked() ? 'readonly aria-label="Matéria (somente leitura)"' : ''}>
        <span class="save-status" id="saveStatus">Editado ${esc(formatUpdated(note.updatedAt))}</span>
      </div>
      <textarea class="note-content" id="noteContent" placeholder="Escreva aqui com suas palavras..." ${areaIsLocked() ? 'readonly aria-label="Resumo (somente leitura)"' : ''}>${esc(note.content)}</textarea>
      <footer class="note-foot">
        <span id="noteWords">0 palavras</span>
        <span>${areaIsLocked() ? 'Somente leitura' : 'Salvo automaticamente'}</span>
      </footer>`;

    updateNoteWordCount();
    applyArea();
  }

  function updateNoteWordCount() {
    const textarea = $('#noteContent');
    const output = $('#noteWords');
    if (!textarea || !output) return;
    const text = textarea.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    output.textContent = `${plural(words, 'palavra', 'palavras')} · ${text.length} caracteres`;
  }

  function handleNoteListClick(event) {
    const item = event.target.closest('[data-note]');
    if (!item) return;
    currentNoteId = item.dataset.note;
    renderNoteList();
    renderNoteEditor();
  }

  function handleNoteSearch() {
    const visible = filteredNotes();
    if (visible.length && !visible.some((n) => n.id === currentNoteId)) {
      currentNoteId = visible[0].id;
      renderNoteEditor();
    }
    renderNoteList();
  }

  function handleNoteEditorInput(event) {
    const note = state.notes.find((n) => n.id === currentNoteId);
    if (!note || areaIsLocked()) return;

    if (event.target.id === 'noteTitle') {
      note.title = event.target.value;
    } else if (event.target.id === 'noteSubject') {
      note.subject = event.target.value;
    } else if (event.target.id === 'noteContent') {
      note.content = event.target.value;
      updateNoteWordCount();
    } else {
      return;
    }

    note.updatedAt = Date.now();
    const status = $('#saveStatus');
    if (status) status.textContent = 'Salvando...';

    clearTimeout(noteSaveTimer);
    noteSaveTimer = window.setTimeout(() => {
      save();
      const label = $('#saveStatus');
      if (label) label.textContent = 'Salvo agora';
      renderNoteList();
    }, 500);
  }

  function handleNoteEditorClick(event) {
    if (event.target.closest('[data-new-note]')) {
      if (requireOwner()) createNote();
      return;
    }
    if (event.target.closest('[data-delete-note]')) {
      if (requireOwner()) deleteCurrentNote();
    }
  }

  function createNote() {
    const note = { id: uid(), title: '', subject: '', content: '', updatedAt: Date.now() };
    state.notes.unshift(note);
    currentNoteId = note.id;
    save();
    renderNoteList();
    renderNoteEditor();
    window.requestAnimationFrame(() => {
      const title = $('#noteTitle');
      if (title) {
        title.focus();
        title.select();
      }
    });
    toast('Novo resumo criado.');
  }

  async function deleteCurrentNote() {
    const note = state.notes.find((n) => n.id === currentNoteId);
    if (!note) return;
    const ok = await confirmDialog(
      'Excluir resumo',
      `O resumo "${note.title.trim() || 'Sem título'}" será apagado.`,
      'Excluir'
    );
    if (!ok) return;

    state.notes = state.notes.filter((n) => n.id !== note.id);
    currentNoteId = state.notes[0]?.id ?? null;
    save();
    renderNotes();
    toast('Resumo excluído.');
  }

  /* =========================================================
     Atalhos de teclado
     ========================================================= */

  function handleGlobalKeydown(event) {
    const overlay = $('#modalOverlay');

    if (event.key === 'Escape' && overlay && !overlay.hidden) {
      event.preventDefault();
      closeModal();
      return;
    }

    if (!flash.active || !isView('flashcards') || (overlay && !overlay.hidden) || isTyping(event.target)) return;

    if (event.code === 'Space' || event.key === ' ') {
      event.preventDefault();
      if (!flash.done) toggleStudyFlip();
      return;
    }

    if ((event.key === 'ArrowRight' || event.key === '2') && flash.flipped && !flash.done) {
      event.preventDefault();
      gradeStudy('right');
      return;
    }

    if ((event.key === 'ArrowLeft' || event.key === '1') && flash.flipped && !flash.done) {
      event.preventDefault();
      gradeStudy('wrong');
    }
  }

  /* =========================================================
     Eventos estáticos
     ========================================================= */

  function bindStaticEvents() {
    $$('[data-nav]').forEach((el) => {
      el.addEventListener('click', (event) => {
        event.preventDefault();
        go(el.dataset.nav);
      });
    });

    $$('[data-goto]').forEach((el) => {
      el.addEventListener('click', () => go(el.dataset.goto));
    });

    $('#themeToggle')?.addEventListener('click', toggleTheme);
    $('#themeToggleText')?.addEventListener('click', toggleTheme);
    $('#areaToggle')?.addEventListener('click', toggleArea);
    $('#areaPill')?.addEventListener('click', toggleArea);
    $('#createPinBtn')?.addEventListener('click', openCreatePinModal);

    $('#dueBtn')?.addEventListener('click', goToDueDeck);
    $('#exportBtn')?.addEventListener('click', () => {
      if (requireOwner()) exportData();
    });
    $('#importBtn')?.addEventListener('click', () => {
      if (requireOwner()) $('#importInput')?.click();
    });
    $('#importInput')?.addEventListener('change', (event) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (file) importDataFile(file);
    });
    $('#resetBtn')?.addEventListener('click', () => {
      if (requireOwner()) resetData();
    });

    $$('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => setTimerMode(btn.dataset.mode));
    });
    $('#timerStart')?.addEventListener('click', startTimer);
    $('#timerReset')?.addEventListener('click', resetTimer);
    $('#timerSkip')?.addEventListener('click', skipTimer);

    [
      ['#cfgFocus', 'focus'],
      ['#cfgShort', 'short'],
      ['#cfgLong', 'long'],
      ['#cfgGoal', 'goal']
    ].forEach(([selector, key]) => {
      const input = $(selector);
      if (input) input.addEventListener('change', () => updateTimerSettings(key, input));
    });

    $('#newDeckBtn')?.addEventListener('click', () => {
      if (requireOwner()) openDeckModal();
    });
    $('#deckList')?.addEventListener('click', (event) => {
      const item = event.target.closest('[data-deck]');
      if (!item) return;
      selectedDeckId = item.dataset.deck;
      flash.active = false;
      flash.deckId = null;
      renderDeckList();
      renderDeckPanel();
    });
    $('#deckPanel')?.addEventListener('click', handleDeckPanelClick);

    $('#newQuizBtn')?.addEventListener('click', () => {
      if (requireOwner()) openQuizEditor();
    });
    $('#quizContent')?.addEventListener('click', handleQuizClick);

    $('#newNoteBtn')?.addEventListener('click', () => {
      if (requireOwner()) createNote();
    });
    $('#noteSearch')?.addEventListener('input', handleNoteSearch);
    $('#noteList')?.addEventListener('click', handleNoteListClick);
    $('#noteEditor')?.addEventListener('input', handleNoteEditorInput);
    $('#noteEditor')?.addEventListener('click', handleNoteEditorClick);

    $('#modalClose')?.addEventListener('click', () => closeModal());
    $('#modalOverlay')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) {
        closeModal();
        return;
      }
      if (event.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', handleGlobalKeydown);

    window.addEventListener('beforeunload', () => {
      if (timer.running) creditFocusSegment();
      if (noteSaveTimer) {
        clearTimeout(noteSaveTimer);
        save();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && timer.running) {
        timer.remainingMs = Math.max(0, timer.endAt - Date.now());
        updateTimerDisplay();
        if (timer.remainingMs <= 0) completeTimer();
      }
    });
  }

  /* =========================================================
     Inicialização
     ========================================================= */

  function init() {
    hydrateIcons();
    applyTheme(state.theme, false);
    applyArea();

    const label = new Intl.DateTimeFormat('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(new Date());
    const todayEl = $('#todayLabel');
    if (todayEl) todayEl.textContent = capitalize(label);

    bindStaticEvents();
    configureMode('focus');
    updateTimerUI();
    renderHome();
    renderFlashcards();
    renderQuiz();
    renderNotes();

    const initial = (location.hash || '').replace('#', '');
    go(TITLES[initial] ? initial : 'home');
  }

  init();
})();
