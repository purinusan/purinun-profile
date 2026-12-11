const toTopButton = document.querySelector(".to-top");

toTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const discordLink = document.querySelector(".discord-link");
discordLink?.addEventListener("click", async () => {
  const detail = discordLink.querySelector(".link-detail");
  if (!detail) return;

  try {
    await navigator.clipboard.writeText("atu_08");
    detail.textContent = "@atu_08 / COPIED";
  } catch {
    detail.textContent = "@atu_08";
  }
});

const revealTargets = document.querySelectorAll(
  [
    ".section-heading",
    ".scrap-grid",
    ".like-card",
    ".games-intro",
    ".world-card",
    ".party-invite",
    ".ad-board",
    ".link-list",
    ".guestbook-layout",
  ].join(", "),
);

revealTargets.forEach((target) => target.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
);

revealTargets.forEach((target) => revealObserver.observe(target));

const revealPassedTargets = () => {
  for (const target of revealTargets) {
    if (
      !target.classList.contains("is-visible") &&
      target.getBoundingClientRect().top < window.innerHeight * 0.94
    ) {
      target.classList.add("is-visible");
      revealObserver.unobserve(target);
    }
  }
};

document.querySelectorAll(".like-card").forEach((card) => {
  card.addEventListener("pointerenter", () => card.classList.add("is-hovered"));
  card.addEventListener("pointerleave", () => card.classList.remove("is-hovered"));
});

const scrollProgressTrack = document.createElement("div");
scrollProgressTrack.className = "scroll-progress-track";
scrollProgressTrack.setAttribute("role", "progressbar");
scrollProgressTrack.setAttribute("aria-label", "ページのスクロール進行状況");
scrollProgressTrack.setAttribute("aria-valuemin", "0");
scrollProgressTrack.setAttribute("aria-valuemax", "100");

const scrollProgress = document.createElement("div");
scrollProgress.className = "scroll-progress";
scrollProgressTrack.appendChild(scrollProgress);
document.body.appendChild(scrollProgressTrack);

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress =
    scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  scrollProgress.style.transform = `scaleX(${progress})`;
  scrollProgressTrack.setAttribute(
    "aria-valuenow",
    String(Math.round(progress * 100)),
  );
  scrollProgressTrack.classList.toggle(
    "is-visible",
    scrollable > 0 && window.scrollY > 12,
  );
  revealPassedTargets();
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const navLinks = [...document.querySelectorAll(".nav a")];
const communityShortcutLinks = [
  ...document.querySelectorAll(".community-shortcut"),
];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const updateActiveNav = () => {
  const activeSection = sections
    .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.42)
    .at(-1);

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${activeSection?.id}`);
  });
  communityShortcutLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${activeSection?.id}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

const profileStatus = document.querySelector("#profile-status");
const profileStatusText = document.querySelector("#profile-status-text");
const statusMessages = {
  online: "ONLINE / ゲーム仲間募集中",
  gaming: "PLAYING / いっしょに遊ぼう",
  away: "AWAY / またあとでね",
};

if (profileStatus && profileStatusText) {
  profileStatusText.textContent =
    statusMessages[profileStatus.dataset.state] ?? statusMessages.online;
}

const dailyMessage = document.querySelector("#daily-message");
const dailyMessages = [
  "今日も、誰かと笑って遊べたら最高。",
  "勝ち負けより、みんなで遊ぶ時間が好き。",
  "新しいゲーム仲間、いつでも募集中！",
  "ひと休みしたら、また冒険に出よう。",
  "好きな音楽を聴きながら、のんびりいこう。",
  "今日のナイスプレイは、きっとこれから！",
  "一緒に遊べば、いつものゲームも特別。",
  "無理せず、自分のペースで楽しもう。",
  "知らない世界を、仲間と探検したい。",
  "遊びに来てくれてありがとう！",
  "楽しいことは、みんなで分け合おう。",
  "今日もよろしくね、相棒！",
];

if (dailyMessage) {
  const today = new Date();
  const dayNumber = Math.floor(
    Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86_400_000,
  );
  dailyMessage.textContent =
    dailyMessages[dayNumber % dailyMessages.length];
}

const partyGame = document.querySelector("#party-game");
const partyInviteMessage = document.querySelector("#party-invite-message");

partyGame?.addEventListener("change", () => {
  if (!partyInviteMessage) return;
  partyInviteMessage.textContent = partyGame.value
    ? `「${partyGame.value}」でいっしょに遊ぼう！`
    : "選ぶと誘い文がここに出るよ！";
});

const portrait = document.querySelector(".portrait");
const secretToast = document.querySelector("#secret-toast");
const arcadeDialog = document.querySelector("#secret-arcade");
const arcadeCloseButton = document.querySelector("#arcade-close");
const arcadeSoundButton = document.querySelector("#arcade-sound-toggle");
const arcadeGate = document.querySelector("#arcade-gate");
const arcadeGateForm = document.querySelector("#arcade-gate-form");
const arcadeGateInput = document.querySelector("#arcade-gate-code");
const arcadeGateStatus = document.querySelector("#arcade-gate-status");
const arcadeHub = document.querySelector("#arcade-hub");
const arcadeGameView = document.querySelector("#arcade-game-view");
const arcadeGameBody = document.querySelector("#arcade-game-body");
const arcadeGameStatus = document.querySelector("#arcade-game-status");
const arcadeHubStatus = document.querySelector("#arcade-hub-status");
const arcadeProgressLabel = document.querySelector("#arcade-progress");
const arcadeBackButton = document.querySelector("#arcade-game-back");
const arcadeGameCards = [...document.querySelectorAll("[data-arcade-game]")];
const arcadeProgressKey = "purinun-secret-arcade-v1";
const arcadeGameOrder = ["reaction", "memory", "cipher", "dodge", "final"];
const arcadeProgress = {
  accessGranted: false,
  completed: Object.fromEntries(arcadeGameOrder.map((game) => [game, false])),
};
let portraitClickCount = 0;
let portraitClickReset = null;
let secretUnlocked = false;
let arcadeSoundEnabled = false;
let arcadeAudioContext = null;
let activeArcadeCleanups = [];
let arcadeProgressSaveFailed = false;

const loadArcadeProgress = () => {
  try {
    const stored = JSON.parse(
      window.localStorage.getItem(arcadeProgressKey) ?? "null",
    );
    if (!stored || typeof stored !== "object") return;
    arcadeProgress.accessGranted = stored.accessGranted === true;
    for (const game of arcadeGameOrder) {
      arcadeProgress.completed[game] = stored.completed?.[game] === true;
    }
  } catch (error) {
    arcadeProgressSaveFailed = true;
    console.error("Could not load saved arcade progress.", error);
  }
};

const saveArcadeProgress = () => {
  try {
    window.localStorage.setItem(arcadeProgressKey, JSON.stringify(arcadeProgress));
    arcadeProgressSaveFailed = false;
  } catch (error) {
    arcadeProgressSaveFailed = true;
    console.error("Could not save arcade progress.", error);
  }
};

loadArcadeProgress();

const setArcadeStatus = (element, message) => {
  if (element) element.textContent = message;
};

const updateArcadeHub = () => {
  const completedCount = arcadeGameOrder.filter(
    (game) => arcadeProgress.completed[game],
  ).length;
  if (arcadeProgressLabel) {
    arcadeProgressLabel.textContent = `BADGES ${completedCount} / ${arcadeGameOrder.length}`;
  }

  arcadeGameCards.forEach((card) => {
    const game = card.dataset.arcadeGame;
    const gameIndex = arcadeGameOrder.indexOf(game);
    const isUnlocked =
      game === "final"
        ? arcadeGameOrder
            .slice(0, -1)
            .every((requiredGame) => arcadeProgress.completed[requiredGame])
        : gameIndex === 0 || arcadeProgress.completed[arcadeGameOrder[gameIndex - 1]];
    const stateLabel = card.querySelector("[data-arcade-state]");
    card.disabled = !isUnlocked;
    card.setAttribute("aria-disabled", String(!isUnlocked));
    if (stateLabel) {
      stateLabel.textContent = arcadeProgress.completed[game]
        ? "✦ CLEAR / バッジ獲得"
        : isUnlocked
          ? "▶ PLAY"
          : game === "final"
            ? "🔒 4つのバッジを集めると解放"
            : "🔒 前のステージをクリアすると解放";
    }
  });

  setArcadeStatus(
    arcadeHubStatus,
    arcadeProgressSaveFailed
      ? "このブラウザーでは進行状況を保存できません。設定を確認してください。"
      : completedCount === arcadeGameOrder.length
        ? "全ステージ制覇！CORE OVERDRIVEの記録も保存されたよ。"
        : "進行状況はこのブラウザーに保存されます。",
  );
};

const stopArcadeGame = () => {
  for (const cleanup of activeArcadeCleanups.splice(0)) cleanup();
};

const addArcadeCleanup = (cleanup) => {
  activeArcadeCleanups.push(cleanup);
};

const scheduleArcadeTimeout = (callback, delay) => {
  const timeout = window.setTimeout(callback, delay);
  addArcadeCleanup(() => window.clearTimeout(timeout));
  return timeout;
};

const scheduleArcadeInterval = (callback, delay) => {
  const interval = window.setInterval(callback, delay);
  addArcadeCleanup(() => window.clearInterval(interval));
  return interval;
};

const playArcadeTone = (frequency = 660, duration = 0.09) => {
  if (!arcadeSoundEnabled) return;
  const AudioContextConstructor =
    window.AudioContext ?? window.webkitAudioContext;
  if (typeof AudioContextConstructor !== "function") return;

  try {
    arcadeAudioContext ??= new AudioContextConstructor();
    if (arcadeAudioContext.state === "suspended") {
      void arcadeAudioContext.resume().catch((error) => {
        console.error("Could not resume arcade audio.", error);
      });
    }
    const oscillator = arcadeAudioContext.createOscillator();
    const gain = arcadeAudioContext.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, arcadeAudioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.07,
      arcadeAudioContext.currentTime + 0.01,
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      arcadeAudioContext.currentTime + duration,
    );
    oscillator.connect(gain);
    gain.connect(arcadeAudioContext.destination);
    oscillator.start();
    oscillator.stop(arcadeAudioContext.currentTime + duration);
  } catch (error) {
    arcadeSoundEnabled = false;
    arcadeSoundButton?.setAttribute("aria-pressed", "false");
    if (arcadeSoundButton) arcadeSoundButton.textContent = "SOUND OFF";
    console.error("Could not play arcade audio.", error);
  }
};

const openArcade = () => {
  if (!arcadeDialog || typeof arcadeDialog.showModal !== "function") {
    setArcadeStatus(secretToast, "このブラウザーはアーケード表示に対応していません");
    secretToast?.classList.add("is-visible");
    return;
  }
  secretUnlocked = true;
  portrait?.classList.add("is-secret-unlocked");
  if (arcadeGate) arcadeGate.hidden = arcadeProgress.accessGranted;
  if (arcadeHub) arcadeHub.hidden = !arcadeProgress.accessGranted;
  if (arcadeGameView) arcadeGameView.hidden = true;
  updateArcadeHub();
  if (!arcadeDialog.open) arcadeDialog.showModal();
  window.dispatchEvent(new Event("profile:arcade-dialog-open"));
  if (!arcadeProgress.accessGranted) {
    window.setTimeout(() => arcadeGateInput?.focus(), 0);
  } else {
    arcadeCloseButton?.focus();
  }
  window.setTimeout(() => portrait?.classList.remove("is-secret-unlocked"), 1600);
};

const showArcadeHub = () => {
  stopArcadeGame();
  if (arcadeGameView) arcadeGameView.hidden = true;
  if (arcadeHub) arcadeHub.hidden = false;
  updateArcadeHub();
};

const completeArcadeGame = (game, message) => {
  arcadeProgress.completed[game] = true;
  saveArcadeProgress();
  updateArcadeHub();
  playArcadeTone(990, 0.18);
  setArcadeStatus(arcadeGameStatus, `✦ ${message} / バッジ獲得！`);
};

const createArcadeHeading = (title, description) => {
  const heading = document.createElement("h3");
  heading.textContent = title;
  const copy = document.createElement("p");
  copy.textContent = description;
  arcadeGameBody?.append(heading, copy);
};

const createArcadeButton = (label, className = "arcade-primary-button") => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  return button;
};

const createArcadeStage = (game, title, description) => {
  if (!arcadeGameBody || !arcadeGameView || !arcadeHub) return false;
  stopArcadeGame();
  arcadeGameBody.replaceChildren();
  arcadeGameView.hidden = false;
  arcadeHub.hidden = true;
  setArcadeStatus(arcadeGameStatus, "");
  createArcadeHeading(title, description);
  return true;
};

const startReactionGame = () => {
  if (!createArcadeStage(
    "reaction",
    "STAR CATCH",
    "10秒以内に星を8個クリック！光る星を追いかけよう。",
  )) return;

  const score = document.createElement("div");
  score.className = "arcade-score-row";
  const scoreLabel = document.createElement("span");
  scoreLabel.textContent = "STARS 0 / 8";
  const timeLabel = document.createElement("span");
  timeLabel.textContent = "TIME 10";
  score.append(scoreLabel, timeLabel);
  const arena = document.createElement("div");
  arena.className = "arcade-arena";
  arena.setAttribute("aria-label", "星をクリックするゲームエリア");
  const target = createArcadeButton("✦", "arcade-target");
  target.setAttribute("aria-label", "星をキャッチ");
  target.hidden = true;
  const start = createArcadeButton("ゲーム開始");
  arena.appendChild(target);
  arcadeGameBody?.append(score, arena, start);

  let caught = 0;
  let remaining = 10;
  let started = false;
  const moveTarget = () => {
    target.style.left = `${12 + Math.random() * 76}%`;
    target.style.top = `${14 + Math.random() * 72}%`;
  };
  target.disabled = true;
  start.addEventListener("click", () => {
    if (started) return;
    started = true;
    caught = 0;
    remaining = 10;
    scoreLabel.textContent = "STARS 0 / 8";
    timeLabel.textContent = "TIME 10";
    start.disabled = true;
    start.textContent = "ゲーム中…";
    target.disabled = false;
    moveTarget();
    target.hidden = false;
    setArcadeStatus(arcadeGameStatus, "いくよ！星をクリック！");
    scheduleArcadeInterval(() => {
      remaining -= 1;
      timeLabel.textContent = `TIME ${remaining}`;
      if (remaining <= 0) {
        started = false;
        stopArcadeGame();
        target.disabled = true;
        target.hidden = true;
        start.disabled = false;
        start.textContent = "もう一度挑戦";
        setArcadeStatus(
          arcadeGameStatus,
          caught >= 8
            ? "制限時間内に8個キャッチ！"
            : `${caught}個キャッチ。もう一度挑戦してみよう！`,
        );
        if (caught >= 8) completeArcadeGame("reaction", "STAR CATCH CLEAR");
      }
    }, 1000);
  });
  target.addEventListener("click", () => {
    if (!started || target.disabled) return;
    caught += 1;
    scoreLabel.textContent = `STARS ${caught} / 8`;
    playArcadeTone(540 + caught * 35);
    moveTarget();
    if (caught >= 8) {
      started = false;
      target.disabled = true;
      target.hidden = true;
      stopArcadeGame();
      completeArcadeGame("reaction", "STAR CATCH CLEAR");
    }
  });
};

const startSequenceGame = (game, isFinal = false) => {
  const length = isFinal ? 5 : 3;
  if (!createArcadeStage(
    game,
    isFinal ? "CORE OVERDRIVE" : "NEON MEMORY",
    isFinal
      ? "最後の試験！5つの信号を順番どおりに再現しよう。"
      : "3つの光るシンボルをゆっくり覚えて、同じ順番で入力しよう。",
  )) return;

  const symbols = ["✦", "◆", "●", "▲"];
  const sequence = Array.from(
    { length },
    () => Math.floor(Math.random() * symbols.length),
  );
  const display = document.createElement("div");
  display.className = "arcade-sequence-display";
  display.setAttribute("aria-live", "polite");
  display.textContent = "READY?";
  const pad = document.createElement("div");
  pad.className = "arcade-sequence-pad";
  const start = createArcadeButton("信号を表示");
  const buttons = symbols.map((symbol, index) => {
    const button = createArcadeButton(symbol);
    button.className = "arcade-control-button";
    button.setAttribute("aria-label", `信号 ${index + 1}`);
    button.disabled = true;
    button.addEventListener("click", () => {
      if (!accepting) return;
      playArcadeTone(460 + index * 110);
      if (sequence[inputIndex] !== index) {
        accepting = false;
        display.textContent = "TRY AGAIN";
        buttons.forEach((item) => { item.disabled = true; });
        setArcadeStatus(
          arcadeGameStatus,
          "順番がちがうみたい。同じ並びなのでもう一度挑戦してみよう！",
        );
        start.disabled = false;
        start.textContent = "もう一度挑戦";
        return;
      }
      inputIndex += 1;
      display.textContent = `入力 ${inputIndex} / ${length}`;
      if (inputIndex === length) {
        accepting = false;
        buttons.forEach((item) => { item.disabled = true; });
        completeArcadeGame(
          game,
          isFinal ? "CORE OVERDRIVE CLEAR" : "NEON MEMORY CLEAR",
        );
      }
    });
    pad.appendChild(button);
    return button;
  });
  let accepting = false;
  let inputIndex = 0;
  arcadeGameBody?.append(display, pad, start);

  start.addEventListener("click", () => {
    start.disabled = true;
    buttons.forEach((button) => { button.disabled = true; });
    accepting = false;
    inputIndex = 0;
    display.textContent = "覚えて…";
    setArcadeStatus(arcadeGameStatus, "光る順番を覚えてね。");
    sequence.forEach((symbolIndex, index) => {
      scheduleArcadeTimeout(() => {
        display.textContent = symbols[symbolIndex];
        playArcadeTone(460 + symbolIndex * 110);
        scheduleArcadeTimeout(() => {
          display.textContent = "次の信号…";
          if (index === sequence.length - 1) {
            scheduleArcadeTimeout(() => {
              display.textContent = "YOUR TURN";
              accepting = true;
              buttons.forEach((button) => { button.disabled = false; });
              setArcadeStatus(arcadeGameStatus, "順番どおりに押して！");
            }, 300);
          }
        }, 850);
      }, index * 1400 + 450);
    });
  });
};

const startCipherGame = () => {
  if (!createArcadeStage(
    "cipher",
    "CODE BREAKER",
    "シーザー暗号を解読して、アクセスワードを入力しよう。",
  )) return;

  const encrypted = document.createElement("div");
  encrypted.className = "arcade-sequence-display";
  encrypted.textContent = "SULQXQ";
  const clue = document.createElement("p");
  clue.textContent = "ヒント：各文字をアルファベットで3つ戻すと読めるよ。";
  const form = document.createElement("form");
  form.className = "arcade-answer-form";
  const input = document.createElement("input");
  input.className = "arcade-answer-input";
  input.name = "answer";
  input.autocomplete = "off";
  input.autocapitalize = "characters";
  input.setAttribute("aria-label", "暗号の答え");
  input.placeholder = "ANSWER";
  input.required = true;
  const submit = document.createElement("button");
  submit.className = "arcade-primary-button";
  submit.type = "submit";
  submit.textContent = "解読する";
  form.append(input, submit);
  arcadeGameBody?.append(encrypted, clue, form);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (input.value.trim().toUpperCase() === "PRINUN") {
      completeArcadeGame("cipher", "CODE BREAKER CLEAR");
      submit.disabled = true;
    } else {
      setArcadeStatus(arcadeGameStatus, "まだ違うみたい。文字を3つ戻してみよう！");
      input.select();
    }
  });
  input.focus();
};

const startDodgeGame = () => {
  if (!createArcadeStage(
    "dodge",
    "GLITCH RUNNER",
    "左右に移動してグリッチを回避！矢印キーまたはボタンで操作。",
  )) return;

  const timeLabel = document.createElement("div");
  timeLabel.className = "arcade-score-row";
  timeLabel.textContent = "SURVIVE 12 SECONDS";
  const board = document.createElement("div");
  board.className = "arcade-dodge-board";
  board.setAttribute("role", "img");
  board.setAttribute("aria-label", "5列の障害物回避フィールド");
  const cells = Array.from({ length: 25 }, () => {
    const cell = document.createElement("span");
    cell.className = "arcade-dodge-cell";
    board.appendChild(cell);
    return cell;
  });
  const controls = document.createElement("div");
  controls.className = "arcade-dodge-controls";
  const leftButton = createArcadeButton("← 左", "arcade-control-button");
  const rightButton = createArcadeButton("右 →", "arcade-control-button");
  controls.append(leftButton, rightButton);
  const start = createArcadeButton("ラン開始");
  arcadeGameBody?.append(timeLabel, board, controls, start);

  let player = 2;
  let ticks = 0;
  let hazards = [];
  let running = false;
  let dodgeInterval = null;
  const render = () => {
    cells.forEach((cell, index) => {
      const row = Math.floor(index / 5);
      const column = index % 5;
      cell.classList.toggle(
        "is-hazard",
        hazards.some((hazard) => hazard.row === row && hazard.column === column),
      );
      cell.classList.toggle("is-player", row === 4 && column === player);
    });
  };
  const movePlayer = (direction) => {
    if (!running) return;
    player = Math.min(4, Math.max(0, player + direction));
    render();
  };
  const onKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      movePlayer(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      movePlayer(1);
    }
  };
  leftButton.addEventListener("click", () => movePlayer(-1));
  rightButton.addEventListener("click", () => movePlayer(1));
  document.addEventListener("keydown", onKeyDown);
  addArcadeCleanup(() => document.removeEventListener("keydown", onKeyDown));
  render();

  start.addEventListener("click", () => {
    if (running) return;
    running = true;
    start.disabled = true;
    player = 2;
    ticks = 0;
    hazards = [];
    setArcadeStatus(arcadeGameStatus, "グリッチ接近中！左右に避けて！");
    dodgeInterval = scheduleArcadeInterval(() => {
      ticks += 1;
      timeLabel.textContent = `SURVIVE ${Math.max(0, 12 - Math.floor(ticks / 2))}s`;
      hazards = hazards
        .map((hazard) => ({ ...hazard, row: hazard.row + 1 }))
        .filter((hazard) => hazard.row < 5);
      if (Math.random() < 0.82) {
        hazards.push({ row: 0, column: Math.floor(Math.random() * 5) });
      }
      if (Math.random() < 0.2) {
        hazards.push({ row: 0, column: Math.floor(Math.random() * 5) });
      }
      render();
      if (hazards.some((hazard) => hazard.row === 4 && hazard.column === player)) {
        running = false;
        window.clearInterval(dodgeInterval);
        start.disabled = false;
        start.textContent = "もう一度走る";
        setArcadeStatus(arcadeGameStatus, "グリッチに接触！位置を変えてもう一度！");
        return;
      }
      if (ticks >= 24) {
        running = false;
        window.clearInterval(dodgeInterval);
        completeArcadeGame("dodge", "GLITCH RUNNER CLEAR");
      }
    }, 500);
  });
};

const startArcadeGame = (game) => {
  if (game === "reaction") startReactionGame();
  else if (game === "memory") startSequenceGame("memory");
  else if (game === "cipher") startCipherGame();
  else if (game === "dodge") startDodgeGame();
  else if (game === "final") startSequenceGame("final", true);
};

arcadeGameCards.forEach((card) => {
  card.addEventListener("click", () => {
    const game = card.dataset.arcadeGame;
    if (game) startArcadeGame(game);
  });
});

arcadeGateForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (arcadeGateInput?.value.trim() !== "0822") {
    setArcadeStatus(arcadeGateStatus, "コードが違うみたい。プロフィールのBIRTHDAYを確認！");
    arcadeGateInput?.select();
    return;
  }
  arcadeProgress.accessGranted = true;
  saveArcadeProgress();
  if (arcadeGate) arcadeGate.hidden = true;
  if (arcadeHub) arcadeHub.hidden = false;
  setArcadeStatus(arcadeGateStatus, "");
  updateArcadeHub();
  arcadeGameCards.find((card) => !card.disabled)?.focus();
  playArcadeTone(780, 0.2);
});

arcadeBackButton?.addEventListener("click", showArcadeHub);
arcadeCloseButton?.addEventListener("click", () => arcadeDialog?.close());
arcadeDialog?.addEventListener("close", () => {
  stopArcadeGame();
  if (arcadeGameView) arcadeGameView.hidden = true;
  if (arcadeHub) arcadeHub.hidden = false;
});

arcadeSoundButton?.addEventListener("click", () => {
  arcadeSoundEnabled = !arcadeSoundEnabled;
  arcadeSoundButton.setAttribute("aria-pressed", String(arcadeSoundEnabled));
  arcadeSoundButton.textContent = arcadeSoundEnabled ? "SOUND ON" : "SOUND OFF";
  if (arcadeSoundEnabled) playArcadeTone();
});

portrait?.addEventListener("click", () => {
  if (secretUnlocked || !secretToast) {
    if (secretUnlocked) openArcade();
    return;
  }
  portraitClickCount += 1;
  if (portraitClickReset !== null) window.clearTimeout(portraitClickReset);
  portraitClickReset = window.setTimeout(() => {
    portraitClickCount = 0;
    portraitClickReset = null;
  }, 1800);

  if (portraitClickCount < 5) return;

  window.clearTimeout(portraitClickReset);
  secretToast.textContent = "秘密のネットワークを発見！";
  secretToast.classList.add("is-visible");
  window.setTimeout(() => {
    secretToast.classList.remove("is-visible");
  }, 1800);
  openArcade();
});

portrait?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    portrait.click();
  }
});

let realtimeViewerCount = null;
const supabaseConfig = window.PURINUN_SUPABASE_CONFIG;
const supabaseUrl =
  typeof supabaseConfig?.url === "string" ? supabaseConfig.url.trim() : "";
const supabaseKey =
  typeof supabaseConfig?.publishableKey === "string"
    ? supabaseConfig.publishableKey.trim()
    : "";
const isLegacyAnonKey = (key) => {
  const encodedPayload = key.split(".")[1];
  if (!key.startsWith("eyJ") || !encodedPayload) return false;

  try {
    const base64Payload = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload =
      base64Payload + "=".repeat((4 - (base64Payload.length % 4)) % 4);
    return JSON.parse(window.atob(paddedPayload)).role === "anon";
  } catch {
    return false;
  }
};
const hasSupabaseConfig =
  supabaseUrl.startsWith("https://") &&
  (supabaseKey.startsWith("sb_publishable_") || isLegacyAnonKey(supabaseKey));
const supabaseSdk = window.supabase;
let supabaseClient = null;

if (hasSupabaseConfig && typeof supabaseSdk?.createClient === "function") {
  supabaseClient = supabaseSdk.createClient(supabaseUrl, supabaseKey);
}

const communityWidget = document.querySelector(".community-widget");
const communityWidgetToggle = document.querySelector("#community-widget-toggle");
const communityWidgetContent = document.querySelector("#community-widget-content");

if (communityWidget && communityWidgetToggle && communityWidgetContent) {
  const setCommunityWidgetCollapsed = (isCollapsed) => {
    communityWidget.classList.toggle("is-collapsed", isCollapsed);
    communityWidgetToggle.setAttribute("aria-expanded", String(!isCollapsed));
    communityWidgetToggle.setAttribute(
      "aria-label",
      isCollapsed ? "サイドバーを開く" : "サイドバーを閉じる",
    );
    communityWidgetContent.setAttribute("aria-hidden", String(isCollapsed));
    communityWidgetContent.toggleAttribute("inert", isCollapsed);
  };

  communityWidgetToggle.addEventListener("click", () => {
    const isExpanded =
      communityWidgetToggle.getAttribute("aria-expanded") === "true";
    setCommunityWidgetCollapsed(isExpanded);
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      communityWidgetToggle.getAttribute("aria-expanded") === "true"
    ) {
      setCommunityWidgetCollapsed(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !communityWidget.contains(event.target) &&
      communityWidgetToggle.getAttribute("aria-expanded") === "true"
    ) {
      setCommunityWidgetCollapsed(true);
    }
  });
}

if (communityWidget) {
  const viewerCountOutput = document.querySelector("#community-viewers");
  const likeButton = document.querySelector("#community-like");
  const likeLabel = document.querySelector("#community-like-label");
  const likeCountOutput = document.querySelector("#community-likes");
  const cheerButton = document.querySelector("#community-cheer");
  const cheerCountOutput = document.querySelector("#community-cheers");
  const communityNote = document.querySelector("#community-widget-note");
  const likesKey = "purinun-profile:likes";
  const likedKey = "purinun-profile:liked";
  const cheersKey = "purinun-profile:cheers";
  const reactionVisitorKey = "purinun-profile:reaction-visitor";
  const viewerKeyPrefix = "purinun-profile:viewer:";
  const viewerKey = `${viewerKeyPrefix}${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const viewerTimeout = 25_000;
  const hasSharedReactions = Boolean(supabaseClient);
  let communityStorageAvailable = true;
  let presenceInterval = null;
  let reactionVisitorId = null;
  let sharedLikeCount = 0;
  let sharedCheerCount = 0;
  let hasSharedLike = false;
  let sharedReactionsReady = false;
  let likePending = false;
  let cheerPending = false;

  if (!hasSharedReactions) {
    communityNote.textContent =
      "DEMO · 閲覧数とリアクションは同じブラウザー内";
  } else {
    communityNote.textContent = "リアクションを読み込み中…";
  }

  const showCommunityStorageError = (error) => {
    communityStorageAvailable = false;
    console.error("The local community demo could not access browser storage.", error);
    communityWidget.classList.add("is-unavailable");
    communityNote.textContent = "保存できません。ブラウザーのストレージ設定をご確認ください。";
    likeButton.disabled = true;
    cheerButton.disabled = true;
    viewerCountOutput.textContent = "—";
    if (presenceInterval !== null) window.clearInterval(presenceInterval);
    presenceInterval = null;
  };

  const runCommunityTask = (task) => {
    if (!communityStorageAvailable) return;

    try {
      task();
    } catch (error) {
      showCommunityStorageError(error);
    }
  };

  const readStoredCount = (key) => {
    const storedCount = window.localStorage.getItem(key);
    if (storedCount === null) return 0;

    const count = Number(storedCount);
    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error(`Invalid saved counter for ${key}.`);
    }
    return count;
  };

  const getReactionVisitorId = () => {
    const storedId = window.localStorage.getItem(reactionVisitorKey);
    if (storedId && storedId.length <= 64 && storedId.trim() === storedId) {
      return storedId;
    }

    const visitorId =
      window.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(reactionVisitorKey, visitorId);
    return visitorId;
  };

  const renderCommunityWidget = () => {
    if (hasSharedReactions) {
      likeCountOutput.textContent = sharedReactionsReady
        ? String(sharedLikeCount)
        : "—";
      cheerCountOutput.textContent = sharedReactionsReady
        ? String(sharedCheerCount)
        : "—";

      likeButton.setAttribute("aria-pressed", String(hasSharedLike));
      likeButton.disabled =
        !sharedReactionsReady || hasSharedLike || likePending;
      likeLabel.textContent = hasSharedLike ? "いいね済み" : "いいね";
      cheerButton.disabled = !sharedReactionsReady || cheerPending;
    } else {
      likeCountOutput.textContent = String(readStoredCount(likesKey));
      cheerCountOutput.textContent = String(readStoredCount(cheersKey));

      const hasLiked = window.localStorage.getItem(likedKey) === "true";
      likeButton.setAttribute("aria-pressed", String(hasLiked));
      likeButton.disabled = hasLiked;
      likeLabel.textContent = hasLiked ? "いいね済み" : "いいね";
    }

    const now = Date.now();
    let activeViewers = 0;

    for (let index = 0; index < window.localStorage.length; ) {
      const key = window.localStorage.key(index);
      if (!key?.startsWith(viewerKeyPrefix)) {
        index += 1;
        continue;
      }

      const lastSeen = Number(window.localStorage.getItem(key));
      const age = now - lastSeen;
      if (!Number.isFinite(lastSeen) || age < 0 || age > viewerTimeout) {
        window.localStorage.removeItem(key);
        continue;
      }

      activeViewers += 1;
      index += 1;
    }

    viewerCountOutput.textContent = String(realtimeViewerCount ?? activeViewers);
  };

  const loadSharedReactions = async () => {
    if (!supabaseClient || !reactionVisitorId) return;

    try {
      const { data, error } = await supabaseClient.rpc(
        "get_community_reaction_stats",
        { p_visitor_id: reactionVisitorId },
      );
      if (error) throw error;

      const stats = data?.[0];
      const likes = Number(stats?.likes);
      const cheers = Number(stats?.cheers);
      if (
        !stats ||
        !Number.isSafeInteger(likes) ||
        likes < 0 ||
        !Number.isSafeInteger(cheers) ||
        cheers < 0
      ) {
        throw new Error("Supabase returned invalid community reaction counts.");
      }

      sharedLikeCount = likes;
      sharedCheerCount = cheers;
      hasSharedLike = stats.has_liked === true;
      sharedReactionsReady = true;
      communityNote.textContent = "いいね・ナイスを全員で共有中";
      renderCommunityWidget();
    } catch (error) {
      sharedReactionsReady = false;
      console.error("Shared community reactions could not be loaded.", error);
      communityNote.textContent =
        "共有カウントを読み込めません。Supabaseのテーブル設定を確認してください。";
      renderCommunityWidget();
    }
  };

  const submitSharedReaction = async (reaction) => {
    if (
      !supabaseClient ||
      !sharedReactionsReady ||
      !reactionVisitorId ||
      (reaction === "like" && hasSharedLike)
    ) {
      return;
    }

    if (reaction === "like") {
      likePending = true;
    } else {
      cheerPending = true;
    }
    renderCommunityWidget();

    try {
      const { data: inserted, error } = await supabaseClient.rpc(
        "add_community_reaction",
        { p_visitor_id: reactionVisitorId, p_reaction: reaction },
      );
      if (error) throw error;
      if (inserted !== true && reaction !== "like") {
        throw new Error("Supabase did not confirm the community reaction.");
      }
      if (reaction === "like" && inserted !== true) {
        hasSharedLike = true;
        communityNote.textContent = "このブラウザーからは、いいね済みだよ。";
        void loadSharedReactions();
        return;
      }

      if (reaction === "like") {
        hasSharedLike = true;
        sharedLikeCount += 1;
      } else {
        sharedCheerCount += 1;
      }
      communityNote.textContent = "ありがとう！全員のカウントに反映されたよ。";
      renderCommunityWidget();
      window.dispatchEvent(new Event("profile:community-reaction-created"));
      void loadSharedReactions();
    } catch (error) {
      console.error("Shared community reaction could not be submitted.", error);
      communityNote.textContent =
        "送信に失敗しました。接続とSupabaseの設定を確認してください。";
    } finally {
      likePending = false;
      cheerPending = false;
      renderCommunityWidget();
    }
  };

  const refreshViewerPresence = () => {
    if (document.visibilityState === "visible") {
      window.localStorage.setItem(viewerKey, String(Date.now()));
    } else {
      window.localStorage.removeItem(viewerKey);
    }
    renderCommunityWidget();
  };

  const startViewerPresence = () => {
    if (document.visibilityState !== "visible") return;

    runCommunityTask(() => {
      refreshViewerPresence();
      if (presenceInterval === null) {
        presenceInterval = window.setInterval(
          () => runCommunityTask(refreshViewerPresence),
          10_000,
        );
      }
    });
  };

  const stopViewerPresence = () => {
    if (presenceInterval !== null) window.clearInterval(presenceInterval);
    presenceInterval = null;
    runCommunityTask(() => {
      window.localStorage.removeItem(viewerKey);
      renderCommunityWidget();
    });
  };

  likeButton.addEventListener("click", () => {
    if (hasSharedReactions) {
      if (reactionVisitorId) void submitSharedReaction("like");
      return;
    }

    runCommunityTask(() => {
      if (window.localStorage.getItem(likedKey) === "true") {
        renderCommunityWidget();
        return;
      }

      const nextLikeCount = readStoredCount(likesKey) + 1;
      window.localStorage.setItem(likesKey, String(nextLikeCount));
      window.localStorage.setItem(likedKey, "true");
      renderCommunityWidget();
    });
  });

  cheerButton.addEventListener("click", () => {
    if (hasSharedReactions) {
      if (reactionVisitorId) void submitSharedReaction("cheer");
      return;
    }

    runCommunityTask(() => {
      const nextCheerCount = readStoredCount(cheersKey) + 1;
      window.localStorage.setItem(cheersKey, String(nextCheerCount));
      renderCommunityWidget();
    });
  });

  window.addEventListener("storage", (event) => {
    if (
      event.key === null ||
      [likesKey, likedKey, cheersKey].includes(event.key) ||
      event.key.startsWith(viewerKeyPrefix)
    ) {
      runCommunityTask(renderCommunityWidget);
    }
  });

  window.addEventListener("profile:refresh-shared-reactions", () => {
    if (hasSharedReactions) void loadSharedReactions();
  });

  window.addEventListener("profile:realtime-viewers", (event) => {
    const count = event.detail;
    realtimeViewerCount =
      Number.isSafeInteger(count) && count >= 0 ? count : null;
    runCommunityTask(renderCommunityWidget);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      startViewerPresence();
    } else {
      stopViewerPresence();
    }
  });
  window.addEventListener("pageshow", startViewerPresence);
  window.addEventListener("pagehide", stopViewerPresence);

  runCommunityTask(() => {
    renderCommunityWidget();
    startViewerPresence();
    if (hasSharedReactions) {
      reactionVisitorId = getReactionVisitorId();
      void loadSharedReactions();
    }
  });
}

const cursorShareButton = document.querySelector("#community-cursor-toggle");
const cursorShareLabel = document.querySelector("#community-cursor-label");
const cursorShareStatus = document.querySelector("#community-cursor-status");
const cursorVisibilityButton = document.querySelector(
  "#community-cursor-visibility-toggle",
);
const cursorVisibilityLabel = document.querySelector(
  "#community-cursor-visibility-label",
);
let remoteCursorsHidden = false;

if (cursorVisibilityButton && cursorVisibilityLabel) {
  cursorVisibilityButton.addEventListener("click", () => {
    remoteCursorsHidden = !remoteCursorsHidden;
    cursorVisibilityButton.setAttribute(
      "aria-pressed",
      String(remoteCursorsHidden),
    );
    cursorVisibilityLabel.textContent = remoteCursorsHidden
      ? "相手カーソルを表示"
      : "相手カーソルを隠す";
    window.dispatchEvent(new Event("profile:remote-cursor-visibility-changed"));
  });
}

const setRealtimeViewerCount = (count) => {
  window.dispatchEvent(
    new CustomEvent("profile:realtime-viewers", { detail: count }),
  );
};

if (cursorShareButton && cursorShareLabel && cursorShareStatus) {
  if (!hasSupabaseConfig) {
    cursorShareStatus.textContent =
      "supabase-config.js に Project URL と Publishable key を設定してください";
  } else if (typeof supabaseSdk?.createClient !== "function") {
    cursorShareStatus.textContent =
      "Supabase SDKを読み込めません。インターネット接続を確認してください";
    console.error("The Supabase JavaScript SDK was not loaded.");
  } else {
    const visitorId =
      window.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const cursorColors = ["", "is-pink", "is-yellow"];
    const remoteCursors = new Map();
    const remoteCursorLimit = 40;
    const remoteCursorTimeout = 4000;
    const publishInterval = 50;
    let cursorChannel;
    let realtimeConnected = false;
    let cursorSharingEnabled = false;
    let cursorHeartbeat = null;
    let lastCursorBroadcastAt = 0;
    let latestPointerPosition = null;

    const setCursorShareState = (enabled) => {
      cursorSharingEnabled = enabled;
      cursorShareButton.setAttribute("aria-pressed", String(enabled));
      cursorShareLabel.textContent = `カーソル共有 ${enabled ? "ON" : "OFF"}`;
      cursorShareStatus.textContent = enabled
        ? "共有中 · カーソル位置が他の閲覧者に表示されます"
        : "接続済み · 共有したい時だけONにしてください";

      if (cursorHeartbeat !== null) window.clearInterval(cursorHeartbeat);
      cursorHeartbeat = null;

      if (enabled && latestPointerPosition) {
        publishCursor(latestPointerPosition);
        cursorHeartbeat = window.setInterval(() => {
          if (cursorSharingEnabled && latestPointerPosition) {
            publishCursor(latestPointerPosition);
          }
        }, 1500);
      }
    };

    const removeRemoteCursor = (id) => {
      const remote = remoteCursors.get(id);
      if (!remote) return;
      window.clearTimeout(remote.timeout);
      remote.element.remove();
      remoteCursors.delete(id);
    };

    const clearRemoteCursors = () => {
      for (const id of remoteCursors.keys()) removeRemoteCursor(id);
    };

    const relocateRemoteCursors = (container) => {
      for (const remote of remoteCursors.values()) {
        container.appendChild(remote.element);
      }
    };

    window.addEventListener("profile:arcade-dialog-open", () => {
      if (arcadeDialog?.open) relocateRemoteCursors(arcadeDialog);
    });
    arcadeDialog?.addEventListener("close", () => {
      relocateRemoteCursors(document.body);
    });

    window.addEventListener("profile:remote-cursor-visibility-changed", () => {
      if (remoteCursorsHidden) clearRemoteCursors();
    });

    const createRemoteCursor = (id) => {
      if (remoteCursors.size >= remoteCursorLimit) return null;

      const element = document.createElement("div");
      const mark = document.createElement("span");
      const label = document.createElement("span");
      const colorIndex = [...id].reduce(
        (sum, character) => sum + character.charCodeAt(0),
        0,
      );

      element.className = `shared-cursor ${cursorColors[colorIndex % cursorColors.length]}`;
      element.setAttribute("aria-hidden", "true");
      mark.className = "shared-cursor-mark";
      label.className = "shared-cursor-label";
      label.textContent = "VISITOR";
      element.append(mark, label);
      (arcadeDialog?.open ? arcadeDialog : document.body).appendChild(element);

      const remote = { element, timeout: null };
      remoteCursors.set(id, remote);
      return remote;
    };

    const handleRemoteCursor = (payload) => {
      if (
        remoteCursorsHidden ||
        !payload ||
        typeof payload.id !== "string" ||
        payload.id.length > 64 ||
        payload.id === visitorId ||
        !Number.isFinite(payload.x) ||
        !Number.isFinite(payload.y) ||
        payload.x < 0 ||
        payload.x > 1 ||
        payload.y < 0 ||
        payload.y > 1
      ) {
        return;
      }

      const remote =
        remoteCursors.get(payload.id) ?? createRemoteCursor(payload.id);
      if (!remote) return;

      const x = Math.round(payload.x * window.innerWidth);
      const y = Math.round(payload.y * window.innerHeight);
      remote.element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      window.clearTimeout(remote.timeout);
      remote.timeout = window.setTimeout(
        () => removeRemoteCursor(payload.id),
        remoteCursorTimeout,
      );
    };

    const handleRealtimeError = (error) => {
      console.error("Supabase Realtime cursor sharing failed.", error);
      realtimeConnected = false;
      cursorShareButton.disabled = true;
      setCursorShareState(false);
      clearRemoteCursors();
      cursorShareStatus.textContent =
        "リアルタイム接続に失敗しました。Supabase設定を確認してください";
      setRealtimeViewerCount(null);
    };

    const sendRealtimeMessage = (event, payload) => {
      if (!realtimeConnected) return;

      void cursorChannel
        .send({ type: "broadcast", event, payload })
        .then((status) => {
          if (status !== "ok") {
            throw new Error(`Realtime message returned ${status}.`);
          }
        })
        .catch(handleRealtimeError);
    };

    window.addEventListener("profile:community-reaction-created", () => {
      sendRealtimeMessage("reaction-updated", {});
    });

    const publishCursor = (position) => {
      if (!cursorSharingEnabled || !realtimeConnected) return;

      sendRealtimeMessage("cursor", {
        id: visitorId,
        x: position.x,
        y: position.y,
      });
    };

    const publishPositionFromPointer = (event) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

      latestPointerPosition = {
        x: Math.min(1, Math.max(0, event.clientX / window.innerWidth)),
        y: Math.min(1, Math.max(0, event.clientY / window.innerHeight)),
      };

      const now = performance.now();
      if (
        cursorSharingEnabled &&
        now - lastCursorBroadcastAt >= publishInterval
      ) {
        lastCursorBroadcastAt = now;
        publishCursor(latestPointerPosition);
      }
    };

    const leaveCursor = () => {
      latestPointerPosition = null;
      if (cursorSharingEnabled) {
        sendRealtimeMessage("cursor-left", { id: visitorId });
      }
    };

    cursorShareButton.addEventListener("click", () => {
      if (!realtimeConnected) return;
      setCursorShareState(!cursorSharingEnabled);
    });

    cursorChannel = supabaseClient.channel("purinun-profile-presence", {
      config: {
        private: false,
        broadcast: { self: false, ack: false },
        presence: { key: visitorId },
      },
    });

    cursorChannel
      .on("presence", { event: "sync" }, () => {
        const presence = cursorChannel.presenceState();
        const count = Object.values(presence).reduce(
          (total, entries) => total + entries.length,
          0,
        );
        setRealtimeViewerCount(count);
      })
      .on("broadcast", { event: "cursor" }, ({ payload }) => {
        handleRemoteCursor(payload);
      })
      .on("broadcast", { event: "cursor-left" }, ({ payload }) => {
        if (typeof payload?.id === "string") removeRemoteCursor(payload.id);
      })
      .on("broadcast", { event: "reaction-updated" }, () => {
        window.dispatchEvent(new Event("profile:refresh-shared-reactions"));
      })
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          realtimeConnected = true;
          cursorShareButton.disabled = false;
          cursorShareStatus.textContent =
            "接続済み · カーソル共有はOFFです";

          if (document.visibilityState === "visible") {
            void cursorChannel.track({ viewing: true }).then((result) => {
              if (result !== "ok") {
                throw new Error(`Presence tracking returned ${result}.`);
              }
            }).catch(handleRealtimeError);
          }
        } else if (
          status === "CHANNEL_ERROR" ||
          status === "TIMED_OUT" ||
          status === "CLOSED"
        ) {
          handleRealtimeError(new Error(`Realtime channel status: ${status}.`));
        }
      });

    document.addEventListener("pointermove", publishPositionFromPointer, {
      passive: true,
    });
    document.addEventListener("pointerout", (event) => {
      if (!event.relatedTarget) leaveCursor();
    });
    window.addEventListener("blur", leaveCursor);
    document.addEventListener("visibilitychange", () => {
      if (!realtimeConnected) return;

      if (document.visibilityState === "visible") {
        void cursorChannel.track({ viewing: true }).then((result) => {
          if (result !== "ok") {
            throw new Error(`Presence tracking returned ${result}.`);
          }
        }).catch(handleRealtimeError);
      } else {
        leaveCursor();
        void cursorChannel.untrack().then((result) => {
          if (result !== "ok") {
            throw new Error(`Presence untracking returned ${result}.`);
          }
        }).catch(handleRealtimeError);
      }
    });
    window.addEventListener("pagehide", () => {
      leaveCursor();
      void cursorChannel.untrack();
    });
  }
}

const loadPublicProfileSettings = async () => {
  if (!hasSupabaseConfig || typeof window.supabase?.createClient !== "function") {
    return;
  }

  try {
    if (!supabaseClient) {
      supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);
    }

    const { data, error } = await supabaseClient
      .from("profile_public_settings")
      .select("status, daily_message, party_headline, party_message, party_games")
      .eq("id", 1)
      .maybeSingle();
    if (error) throw error;
    if (!data) return;

    const statusLabels = {
      online: "ONLINE / ゲーム仲間募集中",
      gaming: "PLAYING / いっしょに遊ぼう",
      away: "AWAY / またあとでね",
    };
    if (profileStatus && profileStatusText && statusLabels[data.status]) {
      profileStatus.dataset.state = data.status;
      profileStatusText.textContent = statusLabels[data.status];
    }
    if (dailyMessage && data.daily_message) {
      dailyMessage.textContent = data.daily_message;
    }

    const partyHeadline = document.querySelector("#party-invite-title");
    const partyDescription = document.querySelector("#party-invite-description");
    if (partyHeadline) partyHeadline.textContent = data.party_headline;
    if (partyDescription) partyDescription.textContent = data.party_message;

    if (partyGame && typeof data.party_games === "string") {
      const games = data.party_games
        .split(/\r?\n/)
        .map((game) => game.trim())
        .filter(Boolean)
        .slice(0, 20);
      if (games.length > 0) {
        partyGame.replaceChildren(new Option("ゲームを選んでね", ""));
        for (const game of games) {
          partyGame.add(new Option(game, game));
        }
      }
    }
  } catch (error) {
    console.error("Public profile settings could not be loaded.", error);
  }
};

void loadPublicProfileSettings();

const guestbookForm = document.querySelector("#guestbook-form");
const guestbookName = document.querySelector("#guestbook-name");
const guestbookMessage = document.querySelector("#guestbook-message");
const guestbookWebsite = document.querySelector("#guestbook-website");
const guestbookSubmit = document.querySelector("#guestbook-submit");
const guestbookStatus = document.querySelector("#guestbook-status");
const guestbookList = document.querySelector("#guestbook-list");
const guestbookCount = document.querySelector("#guestbook-count");

if (
  guestbookForm &&
  guestbookName &&
  guestbookMessage &&
  guestbookWebsite &&
  guestbookSubmit &&
  guestbookStatus &&
  guestbookList
) {
  const setGuestbookFieldsDisabled = (disabled) => {
    guestbookName.disabled = disabled;
    guestbookMessage.disabled = disabled;
    guestbookSubmit.disabled = disabled;
  };

  const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  let nextGuestbookPostAt = 0;

  const formatGuestbookDate = (createdAtValue, dateElement) => {
    const createdAt = new Date(createdAtValue);
    if (!Number.isFinite(createdAt.getTime())) return;
    dateElement.dateTime = createdAt.toISOString();
    dateElement.textContent = dateFormatter.format(createdAt);
  };

  const renderGuestbookEntries = (entries, replies) => {
    guestbookList.replaceChildren();
    if (guestbookCount) {
      guestbookCount.textContent = `${entries.length} POSTS`;
    }

    if (entries.length === 0) {
      const emptyState = document.createElement("li");
      emptyState.className = "guestbook-empty";
      emptyState.textContent = "まだ投稿はないよ。最初のメッセージをどうぞ！";
      guestbookList.appendChild(emptyState);
      return;
    }

    const repliesByMessage = new Map();
    for (const reply of replies) {
      const key = String(reply.message_id);
      const messageReplies = repliesByMessage.get(key) ?? [];
      messageReplies.push(reply);
      repliesByMessage.set(key, messageReplies);
    }

    for (const entry of entries) {
      const item = document.createElement("li");
      const header = document.createElement("div");
      const author = document.createElement("div");
      const avatar = document.createElement("span");
      const name = document.createElement("strong");
      const date = document.createElement("time");
      const message = document.createElement("p");
      const footer = document.createElement("div");
      const replyButton = document.createElement("button");
      const entryReplies = repliesByMessage.get(String(entry.id)) ?? [];
      const replyList = document.createElement("ol");
      const replyForm = document.createElement("form");

      item.className = "guestbook-entry";
      header.className = "guestbook-entry-header";
      author.className = "guestbook-entry-author";
      avatar.className = "guestbook-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = [...String(entry.name ?? "").trim()][0]?.toUpperCase() ?? "?";
      name.className = "guestbook-entry-name";
      name.textContent = String(entry.name ?? "");
      date.className = "guestbook-entry-date";
      message.className = "guestbook-entry-message";
      message.textContent = String(entry.message ?? "");
      footer.className = "guestbook-entry-footer";
      replyButton.className = "guestbook-reply-toggle";
      replyButton.type = "button";
      replyButton.setAttribute("aria-expanded", "false");
      replyButton.textContent =
        entryReplies.length > 0
          ? `↩ 返信 ${entryReplies.length}`
          : "↩ 返信";
      replyList.className = "guestbook-replies";
      replyForm.className = "guestbook-reply-form";
      replyForm.hidden = true;

      formatGuestbookDate(entry.created_at, date);
      author.append(avatar, name);
      header.append(author, date);

      for (const reply of entryReplies) {
        const replyItem = document.createElement("li");
        const replyHeader = document.createElement("div");
        const replyAuthor = document.createElement("div");
        const replyAvatar = document.createElement("span");
        const replyName = document.createElement("strong");
        const replyDate = document.createElement("time");
        const replyMessage = document.createElement("p");

        replyItem.className = "guestbook-reply";
        replyHeader.className = "guestbook-entry-header";
        replyAuthor.className = "guestbook-entry-author";
        replyAvatar.className = "guestbook-avatar guestbook-avatar-reply";
        replyAvatar.setAttribute("aria-hidden", "true");
        replyAvatar.textContent =
          [...String(reply.name ?? "").trim()][0]?.toUpperCase() ?? "?";
        replyName.className = "guestbook-entry-name";
        replyName.textContent = String(reply.name ?? "");
        replyDate.className = "guestbook-entry-date";
        replyMessage.className = "guestbook-entry-message";
        replyMessage.textContent = String(reply.message ?? "");

        formatGuestbookDate(reply.created_at, replyDate);
        replyAuthor.append(replyAvatar, replyName);
        replyHeader.append(replyAuthor, replyDate);
        replyItem.append(replyHeader, replyMessage);
        replyList.appendChild(replyItem);
      }

      const replyNameLabel = document.createElement("label");
      const replyNameInput = document.createElement("input");
      const replyMessageLabel = document.createElement("label");
      const replyMessageInput = document.createElement("textarea");
      const replyStatus = document.createElement("p");
      const replySubmit = document.createElement("button");
      const replyFormId = `guestbook-reply-${entry.id}`;

      replyNameLabel.htmlFor = `${replyFormId}-name`;
      replyNameLabel.textContent = "ニックネーム";
      replyNameInput.id = `${replyFormId}-name`;
      replyNameInput.name = "name";
      replyNameInput.type = "text";
      replyNameInput.maxLength = 24;
      replyNameInput.autocomplete = "nickname";
      replyNameInput.placeholder = "なまえ";
      replyNameInput.required = true;
      replyNameInput.value = guestbookName.value.trim();

      replyMessageLabel.htmlFor = `${replyFormId}-message`;
      replyMessageLabel.textContent = "返信";
      replyMessageInput.id = `${replyFormId}-message`;
      replyMessageInput.name = "message";
      replyMessageInput.maxLength = 180;
      replyMessageInput.rows = 2;
      replyMessageInput.placeholder = "返信を書こう…";
      replyMessageInput.required = true;

      replyStatus.className = "guestbook-reply-status";
      replyStatus.setAttribute("role", "status");
      replyStatus.setAttribute("aria-live", "polite");
      replySubmit.className = "guestbook-reply-submit";
      replySubmit.type = "submit";
      replySubmit.textContent = "返信する";

      replyForm.append(
        replyNameLabel,
        replyNameInput,
        replyMessageLabel,
        replyMessageInput,
        replySubmit,
        replyStatus,
      );
      footer.appendChild(replyButton);
      item.append(header, message, footer, replyList, replyForm);

      replyButton.addEventListener("click", () => {
        const isOpen = !replyForm.hidden;
        replyForm.hidden = isOpen;
        replyButton.setAttribute("aria-expanded", String(!isOpen));
        if (!isOpen) replyNameInput.focus();
      });

      replyForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const replyName = replyNameInput.value.trim();
        const replyMessage = replyMessageInput.value.trim();
        const replyNameLength = [...replyName].length;
        const replyMessageLength = [...replyMessage].length;

        if (replyNameLength < 1 || replyNameLength > 24) {
          replyStatus.textContent = "ニックネームは1〜24文字で入力してね。";
          replyNameInput.focus();
          return;
        }
        if (replyMessageLength < 1 || replyMessageLength > 180) {
          replyStatus.textContent = "返信は1〜180文字で入力してね。";
          replyMessageInput.focus();
          return;
        }
        if (Date.now() < nextGuestbookPostAt) {
          const remainingSeconds = Math.ceil(
            (nextGuestbookPostAt - Date.now()) / 1000,
          );
          replyStatus.textContent =
            `連続投稿を防ぐため、あと${remainingSeconds}秒待ってね。`;
          return;
        }

        replySubmit.disabled = true;
        replyStatus.textContent = "返信を送信中…";
        try {
          const { error } = await supabaseClient
            .from("guestbook_replies")
            .insert({
              message_id: entry.id,
              name: replyName,
              message: replyMessage,
            });
          if (error) throw error;

          nextGuestbookPostAt = Date.now() + 30_000;
          await loadGuestbookEntries();
          guestbookStatus.textContent = "返信できたよ！";
        } catch (error) {
          console.error("Guestbook reply could not be submitted.", error);
          replyStatus.textContent =
            "返信できませんでした。返信用テーブルの設定を確認してください。";
          replySubmit.disabled = false;
        }
      });

      guestbookList.appendChild(item);
    }
  };

  const loadGuestbookEntries = async () => {
    guestbookStatus.textContent = "メッセージを読み込み中…";

    try {
      const { data: entries, error: entriesError } = await supabaseClient
        .from("guestbook_messages")
        .select("id, name, message, created_at")
        .order("created_at", { ascending: false })
        .limit(20);

      if (entriesError) throw entriesError;

      const guestbookEntries = entries ?? [];
      let guestbookReplies = [];
      let replyLoadFailed = false;
      if (guestbookEntries.length > 0) {
        const { data: replies, error: repliesError } = await supabaseClient
          .from("guestbook_replies")
          .select("id, message_id, name, message, created_at")
          .in("message_id", guestbookEntries.map((entry) => entry.id))
          .order("created_at", { ascending: true });

        if (repliesError) {
          console.error("Guestbook replies could not be loaded.", repliesError);
          replyLoadFailed = true;
        } else {
          guestbookReplies = replies ?? [];
        }
      }

      renderGuestbookEntries(guestbookEntries, guestbookReplies);
      guestbookStatus.textContent = replyLoadFailed
        ? "投稿は表示中です。返信機能の設定（supabase-guestbook.sql）か接続を確認してください。"
        : "新しいメッセージを20件まで表示中。";
    } catch (error) {
      console.error("Guestbook messages could not be loaded.", error);
      guestbookStatus.textContent =
        "読み込みに失敗しました。supabase-guestbook.sqlをSupabaseで実行したか確認してください。";
    }
  };

  const guestbookSdk = window.supabase;
  if (!hasSupabaseConfig) {
    setGuestbookFieldsDisabled(true);
    guestbookStatus.textContent =
      "SupabaseのURL・Publishable Keyと投稿用テーブルの設定後に使えます。";
  } else if (typeof guestbookSdk?.createClient !== "function") {
    setGuestbookFieldsDisabled(true);
    guestbookStatus.textContent =
      "Supabase SDKを読み込めません。インターネット接続を確認してください。";
    console.error("The Supabase JavaScript SDK was not loaded for the guestbook.");
  } else {
    if (!supabaseClient) {
      supabaseClient = guestbookSdk.createClient(supabaseUrl, supabaseKey);
    }
    setGuestbookFieldsDisabled(false);
    void loadGuestbookEntries();

    guestbookForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (guestbookWebsite.value.trim()) return;

      const name = guestbookName.value.trim();
      const message = guestbookMessage.value.trim();
      const nameLength = [...name].length;
      const messageLength = [...message].length;

      if (nameLength < 1 || nameLength > 24) {
        guestbookStatus.textContent = "ニックネームは1〜24文字で入力してね。";
        guestbookName.focus();
        return;
      }
      if (messageLength < 1 || messageLength > 180) {
        guestbookStatus.textContent = "メッセージは1〜180文字で入力してね。";
        guestbookMessage.focus();
        return;
      }
      if (Date.now() < nextGuestbookPostAt) {
        const remainingSeconds = Math.ceil(
          (nextGuestbookPostAt - Date.now()) / 1000,
        );
        guestbookStatus.textContent =
          `連続投稿を防ぐため、あと${remainingSeconds}秒待ってね。`;
        return;
      }

      guestbookSubmit.disabled = true;
      guestbookStatus.textContent = "メッセージを送信中…";

      try {
        const { error } = await supabaseClient
          .from("guestbook_messages")
          .insert({ name, message });

        if (error) throw error;

        nextGuestbookPostAt = Date.now() + 30_000;
        guestbookForm.reset();
        await loadGuestbookEntries();
        guestbookStatus.textContent = "投稿できたよ！メッセージありがとう。";
      } catch (error) {
        console.error("Guestbook message could not be submitted.", error);
        guestbookStatus.textContent =
          "送信に失敗しました。接続とSupabaseの設定を確認してください。";
      } finally {
        guestbookSubmit.disabled = false;
      }
    });
  }
}

const cuteCursor = document.createElement("div");
cuteCursor.className = "cute-cursor";
cuteCursor.setAttribute("aria-hidden", "true");
cuteCursor.innerHTML = `
  <span class="cute-cursor-glow"></span>
  <span class="cute-cursor-ring"></span>
  <span class="cute-cursor-dot"></span>
`;

const cursorMedia = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
const trailColors = ["is-cyan", "is-pink", ""];
const burstColors = ["is-cyan", "is-pink", ""];
let nextTrailColor = 0;
let nextBurstColor = 0;
let lastTrailX = null;
let lastTrailY = null;
const cursorEffectsSelector =
  ".cute-cursor-trail, .cute-cursor-click-ring, .cute-cursor-burst-spark";

const disableCuteCursorForArcade = () => {
  if (!arcadeDialog?.open) return;
  document.documentElement.classList.remove("has-cute-cursor");
  cuteCursor.classList.remove("is-visible");
  document
    .querySelectorAll(cursorEffectsSelector)
    .forEach((effect) => effect.remove());
  lastTrailX = null;
  lastTrailY = null;
};

window.addEventListener("profile:arcade-dialog-open", disableCuteCursorForArcade);
arcadeDialog?.addEventListener("close", () => {
  document.documentElement.classList.remove("has-cute-cursor");
  cuteCursor.classList.remove("is-visible");
});

const createCursorTrail = (x, y) => {
  const trail = document.createElement("span");
  const color = trailColors[nextTrailColor % trailColors.length];
  nextTrailColor += 1;
  trail.className = `cute-cursor-trail ${color}`;
  trail.setAttribute("aria-hidden", "true");
  trail.style.left = `${x}px`;
  trail.style.top = `${y}px`;
  trail.addEventListener("animationend", () => trail.remove(), { once: true });
  document.body.appendChild(trail);
};

const createCursorClickEffect = (x, y) => {
  const ring = document.createElement("span");
  ring.className = "cute-cursor-click-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.addEventListener("animationend", () => ring.remove(), { once: true });
  document.body.appendChild(ring);

  const sparkCount = 12;

  for (let index = 0; index < sparkCount; index += 1) {
    const spark = document.createElement("span");
    const color = burstColors[nextBurstColor % burstColors.length];
    nextBurstColor += 1;
    spark.className = `cute-cursor-burst-spark ${color}`;
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;

    const angle = (index / sparkCount) * Math.PI * 2;
    const distance = 28 + (index % 3) * 10 + Math.random() * 8;
    spark.style.setProperty("--burst-x", `${Math.round(Math.cos(angle) * distance)}px`);
    spark.style.setProperty("--burst-y", `${Math.round(Math.sin(angle) * distance)}px`);
    spark.addEventListener("animationend", () => spark.remove(), { once: true });
    document.body.appendChild(spark);
  }
};

const updateCuteCursorAvailability = () => {
  const isEnabled = cursorMedia.matches && !reducedMotionMedia.matches;

  if (isEnabled && !cuteCursor.isConnected) {
    document.body.appendChild(cuteCursor);
  } else if (!isEnabled) {
    document.documentElement.classList.remove("has-cute-cursor");
    cuteCursor.remove();
    document
      .querySelectorAll(".cute-cursor-trail, .cute-cursor-click-ring, .cute-cursor-burst-spark")
      .forEach((effect) => effect.remove());
  }
};

updateCuteCursorAvailability();
cursorMedia.addEventListener("change", updateCuteCursorAvailability);
reducedMotionMedia.addEventListener("change", updateCuteCursorAvailability);

document.addEventListener(
  "pointermove",
  (event) => {
    if (!cuteCursor.isConnected || arcadeDialog?.open) return;

    document.documentElement.classList.add("has-cute-cursor");
    cuteCursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    cuteCursor.classList.add("is-visible");

    const movedEnough =
      lastTrailX === null ||
      Math.hypot(event.clientX - lastTrailX, event.clientY - lastTrailY) >= 8;

    if (movedEnough) {
      createCursorTrail(event.clientX, event.clientY);
      lastTrailX = event.clientX;
      lastTrailY = event.clientY;
    }
  },
  { passive: true },
);

document.addEventListener("pointerdown", (event) => {
  if (!cuteCursor.isConnected || event.button !== 0 || !event.isPrimary) return;
  createCursorClickEffect(event.clientX, event.clientY);
});

document.addEventListener("pointerout", (event) => {
  if (!event.relatedTarget) {
    document.documentElement.classList.remove("has-cute-cursor");
    cuteCursor.classList.remove("is-visible");
    lastTrailX = null;
    lastTrailY = null;
  }
});

window.addEventListener("blur", () => {
  document.documentElement.classList.remove("has-cute-cursor");
  cuteCursor.classList.remove("is-visible");
  document
    .querySelectorAll(".cute-cursor-trail, .cute-cursor-click-ring, .cute-cursor-burst-spark")
    .forEach((effect) => effect.remove());
  lastTrailX = null;
  lastTrailY = null;
});
