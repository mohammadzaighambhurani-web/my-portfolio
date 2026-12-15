/* ============================================================
   Mohammad Zaigham Bhurani — Futuristic Portfolio
   script.js  (chatbot, loader, nav, sound, particles)
   ============================================================ */
"use strict";

/* ============================================================
   1. KNOWLEDGE BASE — the only approved facts about Mohammad
   ============================================================ */
const KB = {
  fallback:
    "I don't have that information yet. Try one of the suggested questions, or explore the sections of the site above.",
  greeting:
    "Hello! I'm the Ask About Me assistant. I can tell you about Mohammad's interests, skills, projects and ambitions. What would you like to know?",
};

const CHAT_ENTRIES = [
  {
    topic: "Who is Mohammad?",
    keywords: [
      "who is mohammad", "who is zaigham", "who are you", "who is he", "who is this",
      "tell me about mohammad", "tell me about yourself", "tell me about him",
      "about mohammad", "about you", "about him", "introduce", "bio", "who's mohammad",
      "mohammad zaigham", "zaigham bhurani", "who is mohammad zaigham bhurani",
    ],
    answer:
      "Mohammad Zaigham Bhurani is a curious and ambitious student interested in technology, creativity and innovation. He enjoys exploring new ideas, learning new skills, and discovering how technology can shape the future. He believes in continuously improving himself and turning creative ideas into reality.",
  },
  {
    topic: "Interests",
    keywords: [
      "interest", "hobb", "what does he like", "what do you like", "passion",
      "what are his interests", "what are your interests", "into", "free time",
    ],
    answer:
      "Mohammad's interests include coding and programming, artificial intelligence, technology, gaming (especially EA SPORTS FC Mobile) and football. He loves exploring how all of these worlds connect.",
  },
  {
    topic: "Football clubs",
    keywords: [
      "club", "team", "favourite team", "favorite team", "teams", "clubs",
      "real madrid", "bayern", "psg", "paris saint", "which football", "which soccer",
      "football club", "soccer club", "supports",
    ],
    answer:
      "His favourite football clubs are Real Madrid, Bayern Munich and Paris Saint-Germain (PSG).",
  },
  {
    topic: "Football players",
    keywords: [
      "player", "players", "favourite player", "favorite player", "ronaldo", "cr7",
      "mbappe", "neymar", "r9", "footballer", "who does he support", "idol", "legend",
    ],
    answer:
      "His favourite football players are Cristiano Ronaldo, Kylian Mbappé, Neymar Jr. and Ronaldo Nazário (R9).",
  },
  {
    topic: "Gaming",
    keywords: [
      "game", "gaming", "plays", "play", "ea", "fc mobile", "fifa", "esports",
      "console", "what games", "which games",
    ],
    answer:
      "Mohammad enjoys gaming — especially EA SPORTS FC Mobile and football games — and he's fascinated by gaming technology itself.",
  },
  {
    topic: "Technology",
    keywords: [
      "tech", "technology", "computer", "robot", "robotics", "cyber", "security",
      "ai", "a.i", "artificial intelligence", "machine learning", "innovation",
      "future tech", "gadget",
    ],
    answer:
      "Mohammad loves technology: computers, robotics, cybersecurity and future innovations. He's especially excited about artificial intelligence — exploring AI tools, discovering future AI technology and learning how AI works.",
  },
  {
    topic: "Skills",
    keywords: [
      "skill", "skills", "good at", "strength", "talent", "abilities", "ability",
      "what can he do", "what can you do", "creative thinking", "problem",
    ],
    answer:
      "Mohammad is building skills in creative thinking, problem-solving, technology exploration, coding, innovation and learning new things. He's always improving — there are no official levels or titles, just constant progress.",
  },
  {
    topic: "Ambitions",
    keywords: [
      "ambition", "ambitions", "goal", "goals", "dream", "dreams", "vision",
      "future", "want to be", "plans", "plan", "aspiration", "aspirations", "aim",
    ],
    answer:
      "His future vision: exploring future technologies, building innovative projects, learning advanced AI and coding, becoming successful in multiple fields — and turning creative ideas into reality. As he says: \"The future is something I want to create.\"",
  },
  {
    topic: "Projects",
    keywords: [
      "project", "projects", "building", "working on", "portfolio", "website",
      "what is he making", "showcase", "work",
    ],
    answer:
      "Mohammad is working on new projects right now — the Projects section of this site is a placeholder that will soon showcase his real builds. This very portfolio website is one of his creations!",
  },
  {
    topic: "Coding",
    keywords: [
      "code", "coding", "program", "programming", "developer", "develop",
      "html", "css", "javascript", "learn to code", "build websites",
    ],
    answer:
      "Mohammad is learning to code, building websites and exploring programming. Coding is one of his main creative outlets.",
  },
  {
    topic: "Greetings",
    keywords: [
      "hello", "hi", "hey", "hola", "salam", "assalam", "good morning", "good evening",
      "good afternoon", "yo", "sup", "greetings", "namaste",
    ],
    answer: KB.greeting,
    greeting: true,
  },
  {
    topic: "Thanks",
    keywords: ["thank", "thanks", "thx", "appreciated", "shukria", "great", "awesome", "cool", "nice"],
    answer:
      "You're welcome! Feel free to ask more about Mohammad — or explore the site to discover his world.",
  },
];

/* ============================================================
   2. UTILITIES
   ============================================================ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* ============================================================
   3. SOUND ENGINE (WebAudio — off by default)
   ============================================================ */
const Sound = {
  enabled: false,
  ctx: null,

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },

  tone(freq, duration = 0.08, type = "sine", volume = 0.04, delay = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  },

  click() {
    this.tone(660, 0.07, "sine", 0.05);
    this.tone(990, 0.06, "sine", 0.03, 0.03);
  },
  hover() {
    this.tone(420, 0.04, "sine", 0.015);
  },
  open() {
    this.tone(440, 0.08, "sine", 0.04);
    this.tone(660, 0.1, "sine", 0.04, 0.07);
    this.tone(880, 0.12, "sine", 0.04, 0.14);
  },
  close() {
    this.tone(660, 0.08, "sine", 0.035);
    this.tone(440, 0.1, "sine", 0.035, 0.07);
  },
  send() {
    this.tone(740, 0.06, "triangle", 0.045);
  },
  receive() {
    this.tone(520, 0.07, "triangle", 0.04);
    this.tone(780, 0.09, "triangle", 0.035, 0.06);
  },
};

function initSoundToggle() {
  const btn = $("#soundToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    Sound.enabled = !Sound.enabled;
    btn.classList.toggle("on", Sound.enabled);
    btn.setAttribute("aria-pressed", String(Sound.enabled));
    btn.setAttribute("aria-label", Sound.enabled ? "Disable sound effects" : "Enable sound effects");
    if (Sound.enabled) Sound.open();
  });
}

/* Attach subtle click sounds to interactive elements */
function initGlobalClickSound() {
  document.addEventListener("click", (e) => {
    if (!Sound.enabled) return;
    if (e.target.closest("a, button")) Sound.click();
  });
}

/* ============================================================
   4. LOADING SCREEN
   ============================================================ */
function initLoader() {
  const loader = $("#loader");
  const fill = $("#loaderFill");
  const pct = $("#loaderPct");
  let progress = 0;

  const tick = setInterval(() => {
    progress = Math.min(100, progress + Math.random() * 14 + 5);
    if (fill) fill.style.width = progress + "%";
    if (pct) pct.textContent = Math.round(progress) + "%";
    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add("done");
        loader.addEventListener("transitionend", () => loader.remove(), { once: true });
      }, 350);
    }
  }, 130);
}

/* ============================================================
   5. NAVIGATION
   ============================================================ */
function initNav() {
  const navbar = $("#navbar");
  const toggle = $("#navToggle");
  const menu = $("#navMenu");
  const progress = $("#navProgress");

  const onScroll = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    menu.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  $$("#navMenu a").forEach((link) =>
    link.addEventListener("click", closeMenu)
  );
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });

  /* Active link highlighting */
  const links = $$("#navMenu a[href^='#']");
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + entry.target.id
          )
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ============================================================
   6. SCROLL REVEAL + CARD GLOW TRACKING
   ============================================================ */
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => observer.observe(el));
}

function initCardGlow() {
  $$(".interest-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    });
  });
}

/* ============================================================
   7. HERO PARTICLES
   ============================================================ */
function initParticles() {
  const canvas = $("#particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w, h, particles;
  const COUNT = 60;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.08),
      hue: Math.random() > 0.5 ? 197 : 275,
      a: Math.random() * 0.5 + 0.2,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${p.a})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  resize();
  seed();
  window.addEventListener("resize", () => { resize(); seed(); });
  if (!reduceMotion) frame();
}

/* ============================================================
   8. CHATBOT
   ============================================================ */
const SUGGESTED_QUESTIONS = [
  "Who is Mohammad?",
  "What are his interests?",
  "What are his favourite football clubs?",
  "Who are his favourite football players?",
  "What games does he play?",
  "What technology does he like?",
  "What are his ambitions?",
  "What projects is he working on?",
];

function findAnswer(userText) {
  const norm = " " + normalize(userText) + " ";
  if (!norm.trim() || norm.trim() === "'") return KB.fallback;

  /* Greetings first so "hi" alone doesn't fall through */
  const greetings = CHAT_ENTRIES.find((e) => e.greeting);
  const greetHit = greetings.keywords.some((k) =>
    norm.includes(" " + k) || norm === " " + k + " " || norm.trim() === k
  );

  let best = null;
  let bestScore = 0;

  for (const entry of CHAT_ENTRIES) {
    if (entry.greeting) continue;
    let score = 0;
    for (const kw of entry.keywords) {
      if (norm.includes(kw)) score += kw.length + kw.split(" ").length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  /* A pure greeting (very short input matching greeting keywords) */
  const isShortGreeting =
    bestScore < 12 && greetings.keywords.some((k) => norm.includes(k));

  if (greetHit && isShortGreeting) return greetings.answer;
  if (best) return best.answer;
  if (greetHit) return greetings.answer;
  return KB.fallback;
}

function initChatbot() {
  const fab = $("#chatFab");
  const win = $("#chatWindow");
  const body = $("#chatBody");
  const chips = $("#chatChips");
  const form = $("#chatForm");
  const input = $("#chatInput");
  const closeBtn = $("#chatClose");
  let botReplyTimer = null;

  const scrollDown = () => {
    body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
  };

  function addMsg(text, who) {
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.textContent = text;
    body.appendChild(div);
    scrollDown();
    return div;
  }

  function showTyping() {
    const div = document.createElement("div");
    div.className = "msg bot";
    div.innerHTML = '<span class="typing-dots"><i></i><i></i><i></i></span>';
    body.appendChild(div);
    scrollDown();
    return div;
  }

  function botSay(text, delay = 700) {
    const typing = showTyping();
    botReplyTimer = setTimeout(() => {
      typing.remove();
      addMsg(text, "bot");
      Sound.receive();
    }, delay);
  }

  function renderChips() {
    chips.innerHTML = "";
    SUGGESTED_QUESTIONS.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn";
      b.textContent = q;
      b.addEventListener("click", () => handleUserMessage(q));
      chips.appendChild(b);
    });
  }

  function handleUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    addMsg(clean, "user");
    Sound.send();
    input.value = "";
    clearTimeout(botReplyTimer);
    const answer = findAnswer(clean);
    botSay(answer, 650 + Math.min(1200, answer.length * 4));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserMessage(input.value);
  });

  const setOpen = (open) => {
    win.classList.toggle("open", open);
    fab.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
    win.setAttribute("aria-hidden", String(!open));
    if (open) {
      if (!body.children.length) {
        renderChips();
        botSay(KB.greeting, 500);
      }
      setTimeout(() => input.focus(), 380);
    }
  };

  fab.addEventListener("click", () => {
    const opening = !win.classList.contains("open");
    if (opening) Sound.open(); else Sound.close();
    setOpen(opening);
  });
  closeBtn.addEventListener("click", () => {
    Sound.close();
    setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && win.classList.contains("open")) setOpen(false);
  });
}

/* ============================================================
   9. INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initLoader();
  initNav();
  initReveal();
  initCardGlow();
  initParticles();
  initChatbot();
  initSoundToggle();
  initGlobalClickSound();
});
