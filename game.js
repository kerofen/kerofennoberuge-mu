const SAVE_KEY = "kerofen-novel-save-v1";

const sprites = {
  exclaim: "./assets/stamps/kerofen-exclaim.png",
  question: "./assets/stamps/kerofen-question.png",
  gj: "./assets/stamps/kerofen-gj.png",
  smirk: "./assets/stamps/kerofen-smirk.png",
  shock: "./assets/stamps/kerofen-shock.png",
  cry: "./assets/stamps/kerofen-cry.png",
  kime: "./assets/stamps/kerofen-kime.png",
  roar: "./assets/stamps/kerofen-roar.png",
  panic: "./assets/stamps/kerofen-panic.png",
  hyoo: "./assets/stamps/kerofen-hyoo.png"
};

const sounds = {
  bgm: new Audio("./assets/audio/generated/bgm_kerofen_chaos_loop.mp3"),
  decide: new Audio("./assets/audio/generated/se_decision_stamp.mp3"),
  choice: new Audio("./assets/audio/generated/se_choice_grab.mp3"),
  miss: new Audio("./assets/audio/generated/se_miss_awkward.mp3"),
  back: new Audio("./assets/audio/generated/se_back_whoosh.mp3"),
  glitch: new Audio("./assets/audio/generated/se_glitch_reset.mp3"),
  ending: new Audio("./assets/audio/generated/se_ending_burst.mp3")
};

sounds.bgm.loop = true;
sounds.bgm.volume = 0.24;
Object.entries(sounds).forEach(([key, sound]) => {
  if (key !== "bgm") sound.volume = 0.52;
});

const story = {
  opening: {
    chapter: "第1幕 いつもの配信、ではない",
    speaker: "けろふぇん",
    sprite: "exclaim",
    tone: "room",
    fx: ["pop"],
    text: "はいどうも、けろふぇんです。本日は普通にゲームをやります。普通に。絶対に普通に。",
    next: "chat"
  },
  chat: {
    chapter: "第1幕 いつもの配信、ではない",
    speaker: "コメント欄",
    sprite: "question",
    tone: "alert",
    fx: ["stamp", "shake"],
    text: "初見です。ところで今、配信画面の奥から配信画面が配信画面を配信しています。",
    next: "button"
  },
  button: {
    chapter: "第1幕 赤いボタンがログインしました",
    speaker: "謎のUI",
    sprite: "shock",
    tone: "boss",
    fx: ["flash"],
    text: "机の上に、押した記憶のない赤いボタンがある。横には小さく「神回予約済」とだけ書いてある。",
    choices: [
      { label: "赤いボタンを連打する", to: "mash", chaos: 22, sound: "ending" },
      { label: "まずコメント欄に礼儀正しく挨拶する", to: "greet", chaos: 5, bond: 12, sound: "decide" },
      { label: "冷蔵庫に人生相談する", to: "fridge", chaos: 13, flag: "fridge", sound: "choice" }
    ]
  },
  mash: {
    chapter: "第2幕 指が先、理性が後",
    speaker: "けろふぇん",
    sprite: "roar",
    tone: "alert",
    fx: ["storm", "shake"],
    text: "連打した瞬間、OBSが土下座し、マイクが校歌を歌い、配信部屋の床からサムネ用の集中線が生えた。",
    next: "genre"
  },
  greet: {
    chapter: "第2幕 礼儀で世界を殴る",
    speaker: "けろふぇん",
    sprite: "gj",
    tone: "room",
    fx: ["stamp"],
    text: "おいすー、と言っただけで同接が3人、300人、3万人、3個の冷凍たこ焼きに変換された。",
    next: "genre"
  },
  fridge: {
    chapter: "第2幕 冷蔵庫は全部見ていた",
    speaker: "冷蔵庫",
    sprite: "smirk",
    tone: "cold",
    fx: ["pop"],
    text: "我は冷気のアーカイブ。賞味期限が切れた牛乳より先に、お前のオチが切れそうだ。",
    next: "genre"
  },
  genre: {
    chapter: "第3幕 ジャンル抽選会",
    speaker: "謎のUI",
    sprite: "hyoo",
    tone: "boss",
    fx: ["flash", "stamp"],
    text: "ゲームジャンルが毎秒切り替わる。恋愛、格闘、ホラー、料理、納税、そして「けろふぇん」。最後だけジャンル名が人名だ。",
    choices: [
      { label: "格闘ゲームとしてツッコむ", to: "fight", chaos: 16, flag: "punchline", sound: "choice" },
      { label: "恋愛ゲームとして口説く", to: "romance", chaos: 7, bond: 18, flag: "heart", sound: "decide" },
      { label: "ホラーゲームとして電源を抜く", to: "horror", chaos: -8, flag: "calm", sound: "miss" }
    ]
  },
  fight: {
    chapter: "第3幕 ジャンル抽選会",
    speaker: "けろふぇん",
    sprite: "kime",
    tone: "alert",
    fx: ["shake"],
    text: "ツッコミが画面端まで届いた。コンボ表示は999HIT、ただし相手は空気なので判定が曖昧だ。",
    next: "thumbnail"
  },
  romance: {
    chapter: "第3幕 ジャンル抽選会",
    speaker: "コメント欄",
    sprite: "smirk",
    tone: "room",
    fx: ["stamp"],
    text: "選択肢「君の低遅延設定、きれいだね」がなぜか刺さった。コメント欄が少し照れている。",
    next: "thumbnail"
  },
  horror: {
    chapter: "第3幕 ジャンル抽選会",
    speaker: "けろふぇん",
    sprite: "cry",
    tone: "cold",
    fx: ["wobble"],
    text: "電源を抜いたのに配信は続いている。怖い。だが電気代だけは少し安くなった気がする。",
    next: "thumbnail"
  },
  thumbnail: {
    chapter: "第4幕 サムネが先に完成する",
    speaker: "謎のUI",
    sprite: "question",
    tone: "boss",
    fx: ["flash"],
    text: "完成済みのサムネが画面に出た。タイトルは「配信中に部屋がラスボス化した件」。まだ何も解決していない。",
    choices: [
      { label: "サムネに合わせて現実を進行させる", to: "thumbReality", chaos: 18, flag: "thumbnail", sound: "ending" },
      { label: "視聴者に次のオチを募集する", to: "audience", chaos: 10, bond: 18, flag: "audience", sound: "decide" },
      { label: "普通のゲーム実況へ戻る努力をする", to: "normal", chaos: -14, bond: 5, flag: "normal", sound: "back" }
    ]
  },
  thumbReality: {
    chapter: "第4幕 サムネが先に完成する",
    speaker: "けろふぇん",
    sprite: "roar",
    tone: "alert",
    fx: ["storm", "shake"],
    text: "サムネの集中線が現実に上書きされた。声を張るだけで家具がテロップの位置へ移動していく。",
    next: "final"
  },
  audience: {
    chapter: "第4幕 サムネが先に完成する",
    speaker: "コメント欄",
    sprite: "gj",
    tone: "room",
    fx: ["stamp"],
    text: "「冷蔵庫をラスボスに」「赤ボタンを味噌汁に」「全部やれ」。コメント欄は相変わらず容赦がない。",
    next: "final"
  },
  normal: {
    chapter: "第4幕 サムネが先に完成する",
    speaker: "けろふぇん",
    sprite: "question",
    tone: "cold",
    fx: ["wobble"],
    text: "普通に戻ろうとしたら、普通という概念が退職願を提出してきた。退職理由は「労働環境」。",
    next: "final"
  },
  final: {
    chapter: "最終幕 配信終了ボタン",
    speaker: "謎のUI",
    sprite: "shock",
    tone: "boss",
    fx: ["flash", "stamp"],
    text: "目の前に「配信終了」ボタンが浮かぶ。押せば終われる。押さなければ伝説になる。たぶん。",
    choices: [
      { label: "今すぐ配信終了ボタンを押す", to: (s) => s.chaos <= 46 ? "endClean" : "endLoop", chaos: -18, sound: "back" },
      { label: "視聴者と一緒に最後の一言を叫ぶ", to: (s) => s.bond >= 30 ? "endLegend" : "endLoop", chaos: 12, bond: 8, sound: "ending" },
      { label: "赤ボタンにサムネを貼ってから押す", to: (s) => s.flags.thumbnail ? "endThumb" : "endLoop", chaos: 20, sound: "choice" },
      { label: "冷蔵庫を信じる", to: (s) => s.flags.fridge ? "endFridge" : "endLoop", chaos: 6, sound: "decide" }
    ]
  },
  endClean: { chapter: "Ending 1 普通に神実況", speaker: "けろふぇん", sprite: "gj", tone: "ending", fx: ["flash"], text: "配信は無事終了。アーカイブのタイトルは「今日は何も起きませんでした」。再生時間はなぜか72時間ある。", ending: true },
  endLegend: { chapter: "Ending 2 神回大気圏突破", speaker: "コメント欄", sprite: "roar", tone: "ending", fx: ["storm", "shake"], text: "けろふぇんの叫びとコメント欄の団結で、配信部屋は伝説の神回として保存された。切り抜き師が泣いて喜ぶ量だ。", ending: true },
  endThumb: { chapter: "Ending 3 サムネが宇宙を回収", speaker: "けろふぇん", sprite: "kime", tone: "ending", fx: ["storm", "flash"], text: "サムネ通りの現実になった。つまり完全勝利。なお次回予告のサムネがすでに机の上に増殖している。", ending: true },
  endFridge: { chapter: "Ending 4 冷蔵庫ルート", speaker: "冷蔵庫", sprite: "smirk", tone: "ending", fx: ["stamp"], text: "冷蔵庫の低温判断により、全員の熱量がちょうどよく冷えた。けろふぇんは冷凍たこ焼きと和解した。", ending: true },
  endLoop: { chapter: "Ending 5 永久次回予告", speaker: "けろふぇん", sprite: "panic", tone: "alert", fx: ["shake", "storm"], text: "配信終了ボタンは次回予告ボタンだった。画面には「次回、配信部屋から出られない2」が表示されている。", ending: true }
};

const $ = (id) => document.getElementById(id);
const elements = {
  title: $("titleScreen"),
  game: $("gameScreen"),
  stage: $("stage"),
  character: $("character"),
  speaker: $("speakerName"),
  text: $("dialogueText"),
  choices: $("choicePanel"),
  chaosFill: $("chaosFill"),
  chaosValue: $("chaosValue"),
  chapter: $("chapterLabel"),
  stampLayer: $("stampLayer"),
  flashLayer: $("flashLayer"),
  logPanel: $("logPanel"),
  logEntries: $("logEntries"),
  stampPanel: $("stampPanel"),
  stampGrid: $("stampGrid")
};

let state = freshState();
let typedText = "";
let typeTimer = 0;
let typingDone = true;
let autoMode = false;
let audioReady = false;

function freshState() {
  return { node: "opening", chaos: 50, bond: 0, flags: {}, log: [], bgmMuted: false, seMuted: false };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function unlockAudio() {
  if (audioReady) return;
  audioReady = true;
  if (!state.bgmMuted) sounds.bgm.play().catch(() => {});
}

function playSound(name) {
  if (state.seMuted || !sounds[name]) return;
  sounds[name].currentTime = 0;
  sounds[name].play().catch(() => {});
}

function showGame() {
  elements.title.classList.add("hidden");
  elements.game.classList.remove("hidden");
  elements.logPanel.classList.add("hidden");
  elements.stampPanel.classList.add("hidden");
}

function showTitle() {
  elements.game.classList.add("hidden");
  elements.title.classList.remove("hidden");
  elements.logPanel.classList.add("hidden");
  elements.stampPanel.classList.add("hidden");
  updateContinue();
}

function startGame() {
  unlockAudio();
  state = freshState();
  autoMode = false;
  $("autoBtn").classList.remove("active");
  setAudioButtons();
  showGame();
  render("opening");
}

function saveGame() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  updateContinue();
  playSound("decide");
  pulse("saveBtn");
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    state = { ...freshState(), ...JSON.parse(raw) };
    state.flags ||= {};
    state.log ||= [];
    setAudioButtons();
    unlockAudio();
    showGame();
    render(state.node, true);
    playSound("back");
  } catch {
    localStorage.removeItem(SAVE_KEY);
    updateContinue();
  }
}

function updateContinue() {
  $("continueBtn").disabled = !localStorage.getItem(SAVE_KEY);
}

function pulse(id) {
  $(id).classList.add("active");
  setTimeout(() => $(id).classList.remove("active"), 520);
}

function render(id, fromLoad = false) {
  const scene = story[id];
  if (!scene) return;

  clearTimeout(typeTimer);
  state.node = id;
  elements.choices.innerHTML = "";
  elements.choices.classList.remove("show");
  elements.stage.classList.remove("has-choices");
  elements.stage.className = `stage tone-${scene.tone || "room"}`;
  elements.chapter.textContent = scene.chapter || "";
  elements.speaker.textContent = scene.speaker || "";
  elements.character.src = sprites[scene.sprite] || sprites.exclaim;
  updateMeter();
  trigger(scene.fx || []);
  if (!fromLoad) addLog(scene.speaker, scene.text);
  typeText(scene.text, () => {
    if (scene.choices) showChoices(scene.choices);
    if (scene.ending) showChoices([
      { label: "タイトルへ戻る", to: "title", sound: "back" },
      { label: "もう一度最初から暴れる", to: "restart", sound: "ending" },
      { label: "ここでセーブする", to: "save", sound: "decide" }
    ]);
    if (autoMode && !scene.choices && !scene.ending) setTimeout(advance, 850);
  });
}

function typeText(text, done) {
  typedText = text;
  typingDone = false;
  elements.text.textContent = "";
  const chars = Array.from(text);
  let index = 0;
  const tick = () => {
    index += 1;
    elements.text.textContent = chars.slice(0, index).join("");
    if (index < chars.length) typeTimer = setTimeout(tick, 22);
    else {
      typingDone = true;
      done?.();
    }
  };
  tick();
}

function completeTyping() {
  clearTimeout(typeTimer);
  elements.text.textContent = typedText;
  typingDone = true;
  const scene = story[state.node];
  if (scene?.choices && !elements.choices.children.length) showChoices(scene.choices);
  if (scene?.ending && !elements.choices.children.length) showChoices([
    { label: "タイトルへ戻る", to: "title", sound: "back" },
    { label: "もう一度最初から暴れる", to: "restart", sound: "ending" },
    { label: "ここでセーブする", to: "save", sound: "decide" }
  ]);
}

function advance() {
  if (!typingDone) {
    completeTyping();
    return;
  }
  const scene = story[state.node];
  if (scene?.choices || scene?.ending) return;
  if (scene?.next) render(scene.next);
}

function showChoices(choices) {
  elements.choices.innerHTML = "";
  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice.label;
    button.addEventListener("click", () => choose(choice));
    elements.choices.appendChild(button);
  });
  elements.choices.classList.add("show");
  elements.stage.classList.add("has-choices");
}

function choose(choice) {
  unlockAudio();
  playSound(choice.sound || "choice");
  state.chaos = clamp(state.chaos + (choice.chaos || 0), 0, 100);
  state.bond = clamp(state.bond + (choice.bond || 0), 0, 99);
  if (choice.flag) state.flags[choice.flag] = true;

  if (choice.to === "title") return showTitle();
  if (choice.to === "restart") return startGame();
  if (choice.to === "save") return saveGame();

  render(typeof choice.to === "function" ? choice.to(state) : choice.to);
}

function updateMeter() {
  elements.chaosFill.style.width = `${state.chaos}%`;
  elements.chaosValue.textContent = String(state.chaos).padStart(2, "0");
}

function addLog(speaker, text) {
  state.log.push({ speaker, text });
  if (state.log.length > 60) state.log.shift();
}

function renderLog() {
  elements.logEntries.innerHTML = "";
  const rows = state.log.length ? state.log : [{ speaker: "ログ", text: "まだ何も起きていません。" }];
  rows.forEach((entry) => {
    const row = document.createElement("div");
    row.className = "log-entry";
    row.innerHTML = `<strong></strong><span></span>`;
    row.querySelector("strong").textContent = entry.speaker;
    row.querySelector("span").textContent = entry.text;
    elements.logEntries.appendChild(row);
  });
}

function buildStamps() {
  elements.stampGrid.innerHTML = "";
  Object.entries(sprites).forEach(([name, src]) => {
    const card = document.createElement("div");
    card.className = "stamp-card";
    const img = document.createElement("img");
    img.src = src;
    img.alt = name;
    card.appendChild(img);
    elements.stampGrid.appendChild(card);
  });
}

function trigger(fx) {
  elements.stage.classList.remove("shake");
  elements.character.classList.remove("pop", "wobble");
  elements.flashLayer.classList.remove("flash");
  void elements.stage.offsetWidth;
  if (fx.includes("shake")) elements.stage.classList.add("shake");
  if (fx.includes("pop")) elements.character.classList.add("pop");
  if (fx.includes("wobble")) elements.character.classList.add("wobble");
  if (fx.includes("flash")) elements.flashLayer.classList.add("flash");
  if (fx.includes("stamp")) spawnStamp(1);
  if (fx.includes("storm")) spawnStamp(8);
}

function spawnStamp(count) {
  const list = Object.values(sprites);
  for (let i = 0; i < count; i += 1) {
    const img = document.createElement("img");
    img.className = "burst-stamp";
    img.src = list[Math.floor(Math.random() * list.length)];
    img.style.left = `${15 + Math.random() * 70}%`;
    img.style.top = `${14 + Math.random() * 58}%`;
    img.style.animationDelay = `${i * 70}ms`;
    elements.stampLayer.appendChild(img);
    setTimeout(() => img.remove(), 1300 + i * 70);
  }
}

function skipToChoice() {
  completeTyping();
  for (let i = 0; i < 12; i += 1) {
    const scene = story[state.node];
    if (!scene || scene.choices || scene.ending || !scene.next) break;
    render(scene.next);
    completeTyping();
  }
  playSound("back");
}

function setAudioButtons() {
  $("bgmBtn").classList.toggle("active", state.bgmMuted);
  $("seBtn").classList.toggle("active", state.seMuted);
  $("bgmBtn").textContent = state.bgmMuted ? "B×" : "BGM";
  $("seBtn").textContent = state.seMuted ? "×" : "SE";
}

function toggleBgm() {
  state.bgmMuted = !state.bgmMuted;
  setAudioButtons();
  if (state.bgmMuted) sounds.bgm.pause();
  else if (audioReady) sounds.bgm.play().catch(() => {});
}

function toggleSe() {
  state.seMuted = !state.seMuted;
  setAudioButtons();
  if (!state.seMuted) playSound("decide");
}

$("startBtn").addEventListener("click", startGame);
$("continueBtn").addEventListener("click", loadGame);
$("stampBtn").addEventListener("click", () => {
  buildStamps();
  elements.stampPanel.classList.remove("hidden");
});
$("saveBtn").addEventListener("click", saveGame);
$("loadBtn").addEventListener("click", loadGame);
$("autoBtn").addEventListener("click", () => {
  autoMode = !autoMode;
  $("autoBtn").classList.toggle("active", autoMode);
  if (autoMode && typingDone) advance();
});
$("skipBtn").addEventListener("click", skipToChoice);
$("logBtn").addEventListener("click", () => {
  renderLog();
  elements.logPanel.classList.remove("hidden");
});
$("bgmBtn").addEventListener("click", toggleBgm);
$("seBtn").addEventListener("click", toggleSe);
$("titleBtn").addEventListener("click", showTitle);
$("closeLogBtn").addEventListener("click", () => elements.logPanel.classList.add("hidden"));
$("closeStampBtn").addEventListener("click", () => elements.stampPanel.classList.add("hidden"));
$("dialogueBox").addEventListener("click", advance);

document.addEventListener("pointerdown", unlockAudio, { once: true });
document.addEventListener("keydown", (event) => {
  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    advance();
  }
  if (event.key.toLowerCase() === "s") saveGame();
  if (event.key.toLowerCase() === "l") loadGame();
  if (event.key === "Escape") {
    elements.logPanel.classList.add("hidden");
    elements.stampPanel.classList.add("hidden");
  }
});

buildStamps();
setAudioButtons();
updateContinue();
