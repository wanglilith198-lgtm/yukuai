(function () {
'use strict';

// ===== data.js =====
// Curated starter menu: Everyday American English ("American kid / chatting with friends" level)
// Organized by the 3 core lexical chunk categories.

const STORAGE_KEYS = {
  RECIPES: 'chunk_kitchen_recipes_v1',
  LOGS: 'chunk_kitchen_logs_v1',
  SETTINGS: 'chunk_kitchen_settings_v1',
  DIARIES: 'chunk_kitchen_diaries_v1',
};

const DEFAULT_RECIPES = [
  // =========================================================================
  // 1. 表达盲区型 (blindspot) - Simple middle-school words, authentic feelings
  // =========================================================================
  {
    id: 'bs-turn-off',
    category: 'blindspot',
    zhPrompt: '这也太下头了吧！',
    zhSub: '约会/聊天时对方干了件让你瞬间没兴致的事',
    trap: '容易卡壳硬翻：It makes my head down / I suddenly lose interest',
    en: "That's such a turn-off.",
    bonusEn: "That's a real turn-on.",
    bonusZh: '反义彩蛋：这真的太让我心动/上头了！',
    insight: '初中就学过 turn off（关电器开关）。下头 = 老娘的心门“啪”一下关机断电了！',
    dialoguePrompt: 'He was super rude to the waiter on our first date.',
    dialoguePromptZh: '他第一次约会就对服务员特别没礼貌。',
    keywords: ['turn', 'off'],
    tags: ['吐槽', '情绪'],
  },
  {
    id: 'bs-count-me-in',
    category: 'blindspot',
    zhPrompt: '算我一个！带我一个！',
    zhSub: '朋友约吃饭、看电影、拼单，你想立刻加入',
    trap: '容易硬翻：Add me one / Calculate me inside',
    en: 'Count me in!',
    bonusEn: 'Count me out.',
    bonusZh: '反义彩蛋：算了吧，别算我（我不去了）。',
    insight: 'count 是“数数”，in 是“在局里”。数人头的时候把我数进去 = 算我一个！',
    dialoguePrompt: "We're grabbing tacos after work. Wanna join?",
    dialoguePromptZh: '我们下班去吃塔可，你要来吗？',
    keywords: ['count', 'me', 'in'],
    tags: ['约饭', '高频'],
  },
  {
    id: 'bs-make-do',
    category: 'blindspot',
    zhPrompt: '算了，先凑合着用吧 / 将就一下',
    zhSub: '东西不够完美，但懒得折腾了',
    trap: '容易硬翻：I will use it roughly / Just manage it barely',
    en: "I'll just make do with it.",
    bonusEn: "We'll make do.",
    bonusZh: '极简版：咱先将就着过吧。',
    insight: 'make + do 两个小学一年级词拼一起：“让它勉强能干活（do）就行”= 凑合将就！',
    dialoguePrompt: "Sorry, we're out of milk for your coffee.",
    dialoguePromptZh: '不好意思，咖啡牛奶用完了。',
    keywords: ['make', 'do'],
    tags: ['日常', '佛系'],
  },
  {
    id: 'bs-give-me-a-break',
    category: 'blindspot',
    zhPrompt: '得了吧你！/ 饶了我吧！',
    zhSub: '朋友吹牛、找借口，或者遇到离谱破事想翻白眼',
    trap: '容易硬翻：Don\'t fool me / Please forgive me',
    en: 'Give me a break!',
    bonusEn: 'Cut me some slack.',
    bonusZh: '延伸表达：放我一马吧 / 别对我这么严苛。',
    insight: 'break 就是“课间休息”。“求你给我歇口气吧”——白眼一翻，自带美式吐槽魂！',
    dialoguePrompt: "I swear I'm starting my diet tomorrow for real!",
    dialoguePromptZh: '我发誓我明天真的开始减肥！',
    keywords: ['give', 'me', 'break'],
    tags: ['吐槽', '损友'],
  },
  {
    id: 'bs-keep-to-yourself',
    category: 'blindspot',
    zhPrompt: '你可别往外说啊 / 憋在自己肚子里',
    zhSub: '跟朋友分享小秘密，或者让爱吐槽的人闭嘴',
    trap: '容易硬翻：Don\'t tell other people about this thing',
    en: 'Keep it to yourself.',
    bonusEn: "Don't let it slip.",
    bonusZh: '延伸表达：千万别说漏嘴了。',
    insight: 'keep（留着）+ to yourself（只给自己）——留着自己消化，别往外倒！',
    dialoguePrompt: "I'm gonna tell you a huge secret, okay?",
    dialoguePromptZh: '我要跟你说个惊天大秘密，行不？',
    keywords: ['keep', 'yourself'],
    tags: ['八卦', '保密'],
  },
  {
    id: 'bs-down-for-whatever',
    category: 'blindspot',
    zhPrompt: '我都行，随便吃啥玩啥都可以！',
    zhSub: '朋友问“今晚吃啥/去哪”，你想表达“我特随和，你定就行”',
    trap: '容易硬翻：I am casual / Anything is okay for me',
    en: "I'm down for whatever.",
    bonusEn: "I'm totally down!",
    bonusZh: '高频变体：我超愿意！冲！',
    insight: '美式口语里 I\'m down 不是“我emo了”，而是“我人已经入局上车了”！加上 whatever 就是“啥都行”。',
    dialoguePrompt: 'Pizza, ramen, or burgers tonight?',
    dialoguePromptZh: '今晚吃披萨、拉面还是汉堡？',
    keywords: ['down', 'whatever'],
    tags: ['约饭', '高频'],
  },

  // =========================================================================
  // 2. 万能模板型 (template) - 1 frame, swap toppings for 10x output
  // =========================================================================
  {
    id: 'tp-hard-time',
    category: 'template',
    frame: "I'm having a hard time [ ___ ].",
    frameZh: '我最近很难搞定… / 一直…不了',
    grammarTip: '万能底料：方框里直接填 动词-ing（比如 sleeping / focusing），不用抠任何语法！',
    tags: ['情绪', '视频同款'],
    slots: [
      {
        zh: '我最近老睡不着觉',
        topping: 'falling asleep',
        en: "I'm having a hard time falling asleep.",
        keywords: ['hard', 'time', 'falling', 'asleep'],
      },
      {
        zh: '我有点融不进新圈子',
        topping: 'fitting in',
        en: "I'm having a hard time fitting in.",
        keywords: ['hard', 'time', 'fitting', 'in'],
      },
      {
        zh: '我老是集中不了注意力',
        topping: 'focusing',
        en: "I'm having a hard time focusing.",
        keywords: ['hard', 'time', 'focusing'],
      },
      {
        zh: '我还是有点放不下 / 走不出来',
        topping: 'moving on',
        en: "I'm having a hard time moving on.",
        keywords: ['hard', 'time', 'moving', 'on'],
      },
    ],
  },
  {
    id: 'tp-not-into',
    category: 'template',
    frame: "I'm not really into [ ___ ].",
    frameZh: '我对…不太感冒 / 没啥兴趣',
    grammarTip: '万能底料：比生硬地说 I don\'t like 礼貌地道一万倍！后面加名词或 动词-ing 都行。',
    tags: ['喜好', '拒绝'],
    slots: [
      {
        zh: '我对吃辣不太感冒',
        topping: 'spicy food',
        en: "I'm not really into spicy food.",
        keywords: ['not', 'into', 'spicy'],
      },
      {
        zh: '我不太爱看恐怖片',
        topping: 'horror movies',
        en: "I'm not really into horror movies.",
        keywords: ['not', 'into', 'horror'],
      },
      {
        zh: '我不太热衷逛街',
        topping: 'shopping',
        en: "I'm not really into shopping.",
        keywords: ['not', 'into', 'shopping'],
      },
      {
        zh: '我对早起真的无感',
        topping: 'waking up early',
        en: "I'm not really into waking up early.",
        keywords: ['not', 'into', 'waking'],
      },
    ],
  },
  {
    id: 'tp-ended-up',
    category: 'template',
    frame: 'I ended up [ ___ ].',
    frameZh: '结果最后我居然…',
    grammarTip: '万能底料：跟朋友聊“本来打算干嘛，结果阴差阳错干了啥”的讲故事神句！',
    tags: ['唠嗑', '日常'],
    slots: [
      {
        zh: '结果我最后在家躺了一整天',
        topping: 'staying home all day',
        en: 'I ended up staying home all day.',
        keywords: ['ended', 'up', 'staying', 'home'],
      },
      {
        zh: '结果我最后还是点了外卖',
        topping: 'ordering takeout',
        en: 'I ended up ordering takeout.',
        keywords: ['ended', 'up', 'ordering', 'takeout'],
      },
      {
        zh: '结果我最后睡过头了',
        topping: 'oversleeping',
        en: 'I ended up oversleeping.',
        keywords: ['ended', 'up', 'oversleeping'],
      },
      {
        zh: '结果我还是把它买下来了',
        topping: 'buying it anyway',
        en: 'I ended up buying it anyway.',
        keywords: ['ended', 'up', 'buying'],
      },
    ],
  },
  {
    id: 'tp-takes-forever',
    category: 'template',
    frame: 'It takes forever to [ ___ ].',
    frameZh: '干这事太费劲了 / 等得花儿都谢了',
    grammarTip: '万能底料：后面直接跟动词原形，吐槽排队慢、加载慢、起床难超级有画面感！',
    tags: ['吐槽', '高频'],
    slots: [
      {
        zh: '等公交简直等到天荒地老',
        topping: 'wait for the bus',
        en: 'It takes forever to wait for the bus.',
        keywords: ['takes', 'forever', 'wait', 'bus'],
      },
      {
        zh: '我早上爬起床太费劲了',
        topping: 'get out of bed',
        en: 'It takes forever to get out of bed.',
        keywords: ['takes', 'forever', 'get', 'bed'],
      },
      {
        zh: '这视频加载半天都出不来',
        topping: 'load this video',
        en: 'It takes forever to load this video.',
        keywords: ['takes', 'forever', 'load', 'video'],
      },
      {
        zh: '找个停车位能找一年',
        topping: 'find a parking spot',
        en: 'It takes forever to find a parking spot.',
        keywords: ['takes', 'forever', 'find', 'parking'],
      },
    ],
  },
  {
    id: 'tp-let-me-know',
    category: 'template',
    frame: 'Let me know if [ ___ ].',
    frameZh: '如果…记得跟我说一声',
    grammarTip: '万能底料：日常关心、约局收尾万能句，直接接一个简单小句子就能出餐！',
    tags: ['社交', '暖心'],
    slots: [
      {
        zh: '你饿了就跟我说一声',
        topping: "you're hungry",
        en: "Let me know if you're hungry.",
        keywords: ['let', 'know', 'hungry'],
      },
      {
        zh: '你需要搭把手就叫我',
        topping: 'you need a hand',
        en: 'Let me know if you need a hand.',
        keywords: ['let', 'know', 'hand'],
      },
      {
        zh: '你到家了报个平安',
        topping: 'you get home safe',
        en: 'Let me know if you get home safe.',
        keywords: ['let', 'know', 'home'],
      },
      {
        zh: '你要是改主意了随时告诉我',
        topping: 'you change your mind',
        en: 'Let me know if you change your mind.',
        keywords: ['let', 'know', 'mind'],
      },
    ],
  },

  // =========================================================================
  // 3. 条件反射型 (reflex) - Instant zero-thinking conversational reactions
  // =========================================================================
  {
    id: 'rf-no-way',
    category: 'reflex',
    mood: '🤯 震惊吃瓜',
    speakerName: 'Maya',
    incomingEn: 'Guess what? I just ran into my ex at the grocery store!',
    incomingZh: '猜怎么着？我刚在超市买菜撞见我前任了！',
    zhIntent: '脱口而出表达“不会吧！真的假的？！”',
    en: 'No way! For real?',
    alts: ["You're kidding!", 'Get out of here!'],
    keywords: ['no', 'way', 'for', 'real', 'kidding', 'get', 'out'],
    tags: ['吃瓜', '视频同款'],
  },
  {
    id: 'rf-makes-sense',
    category: 'reflex',
    mood: '💡 恍然大悟',
    speakerName: 'Alex',
    incomingEn: "I only got three hours of sleep, that's why I'm so zoned out today.",
    incomingZh: '我昨晚只睡了三小时，怪不得今天整个人都在发呆。',
    zhIntent: '接一句“哦~那这就说得通了 / 怪不得呢”',
    en: 'That makes sense.',
    alts: ['I see what you mean.', 'Makes total sense.'],
    keywords: ['makes', 'sense', 'see', 'mean'],
    tags: ['接话', '视频同款'],
  },
  {
    id: 'rf-tell-me-about-it',
    category: 'reflex',
    mood: '😩 深有同感',
    speakerName: 'Sam',
    incomingEn: 'Mondays are literally the worst. I need three coffees just to survive.',
    incomingZh: '周一简直要命了，我得灌三杯咖啡才能续命。',
    zhIntent: '强烈共鸣接一句“可不是嘛！谁说不是呢！”',
    en: 'Tell me about it!',
    alts: ['I hear you.', "You're telling me!"],
    keywords: ['tell', 'me', 'about', 'hear', 'telling'],
    tags: ['共鸣', '视频同款'],
  },
  {
    id: 'rf-agree-more',
    category: 'reflex',
    mood: '🙌 狂点头赞同',
    speakerName: 'Chloe',
    incomingEn: 'Honestly, staying in on a rainy Friday beats going out.',
    incomingZh: '说真的，下雨的周五宅在家比出门爽多了。',
    zhIntent: '顺嘴接一句“我再同意不过了！”',
    en: "I couldn't agree more.",
    alts: ['Exactly my point!', '100 percent!'],
    keywords: ['agree', 'more', 'exact', 'point', 'hundred'],
    tags: ['赞同', '视频同款'],
  },
  {
    id: 'rf-fair-enough',
    category: 'reflex',
    mood: '🤷 行吧有道理',
    speakerName: 'Jake',
    incomingEn: "I'm way too tired to cook, so I'm just having cereal for dinner.",
    incomingZh: '我太累懒得做饭了，晚饭直接吃麦片算了。',
    zhIntent: '随和接一句“行吧，也说得过去 / 倒也是”',
    en: 'Fair enough.',
    alts: ['That works.', 'I get that.'],
    keywords: ['fair', 'enough', 'works', 'get'],
    tags: ['接话', '随和'],
  },
  {
    id: 'rf-same-here',
    category: 'reflex',
    mood: '👯 我也一样',
    speakerName: 'Mia',
    incomingEn: "I always say I'll go to bed early, and then suddenly it's 2 a.m.",
    incomingZh: '我老说今晚早睡，结果一眨眼就凌晨两点了。',
    zhIntent: '秒接一句“我也一样！同款！”',
    en: 'Same here!',
    alts: ['Me too!', 'Story of my life.'],
    keywords: ['same', 'here', 'story', 'life', 'me', 'too'],
    tags: ['共鸣', '高频'],
  },
  {
    id: 'rf-beats-me',
    category: 'reflex',
    mood: '🙃 摊手不知道',
    speakerName: 'Ben',
    incomingEn: 'Why is this line moving so slowly today?',
    incomingZh: '今天这队伍怎么排得跟蜗牛一样慢？',
    zhIntent: '摊手秒接一句“鬼知道 / 问倒我了”',
    en: 'Beats me.',
    alts: ['No idea.', 'Who knows?'],
    keywords: ['beats', 'me', 'no', 'idea', 'knows'],
    tags: ['日常', '高频'],
  },
];

// =========================================================================
// Local Recipe Storage + IndexedDB Custom Audio Blob Store
// =========================================================================

function loadRecipes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECIPES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(DEFAULT_RECIPES));
      return structuredClone(DEFAULT_RECIPES);
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return structuredClone(DEFAULT_RECIPES);
    }
    return parsed;
  } catch {
    return structuredClone(DEFAULT_RECIPES);
  }
}

function saveRecipes(recipes) {
  localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(recipes));
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return {
      voiceName: 'auto',
      speechRate: 0.96,
      sfxEnabled: true,
      praiseStyle: 'random', // 'random' | 'warm' | 'funny'
      ...(raw ? JSON.parse(raw) : {}),
    };
  } catch {
    return {
      voiceName: 'auto',
      speechRate: 0.96,
      sfxEnabled: true,
      praiseStyle: 'random',
    };
  }
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

function loadDiaries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DIARIES);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveDiaries(diaries) {
  localStorage.setItem(STORAGE_KEYS.DIARIES, JSON.stringify(diaries));
}

// IndexedDB for user-uploaded real human audio clips (no 5MB localStorage limit!)
const AUDIO_DB_NAME = 'ChunkKitchenAudioDB';
const AUDIO_STORE = 'clips';

function openAudioDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(AUDIO_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(AUDIO_STORE)) {
        db.createObjectStore(AUDIO_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveCustomAudio(recipeId, fileOrBlob, fileName = 'audio') {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(AUDIO_STORE, 'readwrite');
    tx.objectStore(AUDIO_STORE).put({
      id: recipeId,
      blob: fileOrBlob,
      name: fileName,
      updatedAt: Date.now(),
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function getCustomAudio(recipeId) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE, 'readonly');
      const req = tx.objectStore(AUDIO_STORE).get(recipeId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function deleteCustomAudio(recipeId) {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE, 'readwrite');
      tx.objectStore(AUDIO_STORE).delete(recipeId);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

async function listCustomAudioIds() {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(AUDIO_STORE, 'readonly');
      const req = tx.objectStore(AUDIO_STORE).getAllKeys();
      req.onsuccess = () => resolve(new Set(req.result || []));
      req.onerror = () => reject(req.error);
    });
  } catch {
    return new Set();
  }
}

// ===== audio.js =====
// Audio Engine: Edge Natural / Native Mobile US Voices + Optional Custom Human Audio + Kitchen SFX + Mic Waveform

const PREFERRED_US_VOICES = [
  'Jenny Online (Natural)',
  'Aria Online (Natural)',
  'Ava Online (Natural)',
  'Andrew Online (Natural)',
  'Guy Online (Natural)',
  'Emma Online (Natural)',
  'Brian Online (Natural)',
  'Ana Online (Natural)',
  'Michelle Online (Natural)',
  'Christopher Online (Natural)',
  'Steffan Online (Natural)',
  'Eric Online (Natural)',
  'Roger Online (Natural)',
  'Google US English',
  'Samantha',
  'Ava',
  'Nicky',
  'Aaron',
  'Allison',
];

let cachedVoices = [];
let sharedAudioEl = null;
let activeBlobUrl = null;
let activeUtterance = null;
let sfxCtx = null;

function getSharedAudio() {
  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
    sharedAudioEl.setAttribute('playsinline', '');
  }
  return sharedAudioEl;
}

function getSfxContext() {
  if (!sfxCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) sfxCtx = new AudioCtx();
  }
  if (sfxCtx && sfxCtx.state === 'suspended') {
    sfxCtx.resume().catch(() => {});
  }
  return sfxCtx;
}

function getRankedUsVoices() {
  if (!('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const usVoices = all.filter((v) => /^en[-_]US/i.test(v.lang) || /United States/i.test(v.name));
  const enVoices = usVoices.length > 0 ? usVoices : all.filter((v) => /^en/i.test(v.lang));

  return [...enVoices].sort((a, b) => {
    const aNatural = /Online \(Natural\)|Premium|Enhanced|Siri/i.test(a.name) ? 1 : 0;
    const bNatural = /Online \(Natural\)|Premium|Enhanced|Siri/i.test(b.name) ? 1 : 0;
    if (aNatural !== bNatural) return bNatural - aNatural;

    const aIdx = PREFERRED_US_VOICES.findIndex((p) => a.name.includes(p));
    const bIdx = PREFERRED_US_VOICES.findIndex((p) => b.name.includes(p));
    const aScore = aIdx === -1 ? 999 : aIdx;
    const bScore = bIdx === -1 ? 999 : bIdx;
    if (aScore !== bScore) return aScore - bScore;

    return a.name.localeCompare(b.name);
  });
}

function initVoices(onChange) {
  if (!('speechSynthesis' in window)) return;
  const refresh = () => {
    cachedVoices = getRankedUsVoices();
    if (onChange) onChange(cachedVoices);
  };
  refresh();
  window.speechSynthesis.addEventListener('voiceschanged', refresh);
}

function pickVoice(voiceName = 'auto', { randomizeFriend = false } = {}) {
  const voices = cachedVoices.length ? cachedVoices : getRankedUsVoices();
  if (!voices.length) return null;

  const naturalVoices = voices.filter((v) => /Online \(Natural\)/i.test(v.name));
  if (randomizeFriend && naturalVoices.length > 1) {
    return naturalVoices[Math.floor(Math.random() * Math.min(naturalVoices.length, 6))];
  }

  if (voiceName && voiceName !== 'auto') {
    const exact = voices.find((v) => v.name === voiceName);
    if (exact) return exact;
  }
  return voices[0];
}

function stopPlayback() {
  if ('speechSynthesis' in window && (window.speechSynthesis.speaking || window.speechSynthesis.pending)) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
  if (sharedAudioEl) {
    sharedAudioEl.onended = null;
    sharedAudioEl.onerror = null;
    sharedAudioEl.pause();
    try {
      sharedAudioEl.currentTime = 0;
    } catch {
      // ignore if media not loaded yet
    }
  }
  if (activeBlobUrl) {
    URL.revokeObjectURL(activeBlobUrl);
    activeBlobUrl = null;
  }
}

function playAudioUrlSync(url, { rate = 0.96, isCustomAudio = false, voiceLabel = '内置美式原声', onFail = null } = {}) {
  return new Promise((resolve) => {
    const audio = getSharedAudio();
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      audio.onended = null;
      audio.onerror = null;
      resolve(result);
    };

    audio.onended = () => finish({ isCustomAudio, voiceLabel });
    audio.onerror = () => {
      if (onFail) {
        onFail().then(finish);
      } else {
        finish({ isCustomAudio, voiceLabel });
      }
    };

    audio.src = url;
    audio.playbackRate = Math.max(0.75, Math.min(1.25, rate));
    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (onFail) {
          onFail().then(finish);
        } else {
          finish({ isCustomAudio, voiceLabel });
        }
      });
    }
  });
}

/**
 * Synchronous-start phrase playback (mobile Safari / Chrome friendly — zero await before speechSynthesis.speak!).
 * If recipe has user-uploaded custom audio (hasCustomAudio === true), plays that first; otherwise uses browser US voices.
 */
function playPhrase(
  text,
  {
    recipeId = null,
    hasCustomAudio = false,
    voiceName = 'auto',
    rate = 0.96,
    randomizeFriend = false,
    forceTts = false,
  } = {}
) {
  stopPlayback();

  if (recipeId && hasCustomAudio && !forceTts) {
    return getCustomAudio(recipeId).then((custom) => {
      if (custom?.blob) {
        const blobUrl = URL.createObjectURL(custom.blob);
        activeBlobUrl = blobUrl;
        return playAudioUrlSync(blobUrl, {
          rate,
          isCustomAudio: true,
          voiceLabel: `私人真人原声 (${custom.name || '音频'})`,
          onFail: () => playTts(text, { voiceName, rate, randomizeFriend }),
        });
      }
      return playTts(text, { voiceName, rate, randomizeFriend });
    });
  }

  return playTts(text, { voiceName, rate, randomizeFriend });
}

function playTts(text, { voiceName = 'auto', rate = 0.96, randomizeFriend = false } = {}) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve({ isCustomAudio: false, voiceLabel: '当前浏览器不支持朗读' });
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    activeUtterance = utter; // prevent mobile Safari/Chrome GC mid-speech
    const chosen = pickVoice(voiceName, { randomizeFriend });
    if (chosen) {
      utter.voice = chosen;
      utter.lang = chosen.lang || 'en-US';
    } else {
      utter.lang = 'en-US';
    }
    utter.rate = rate;
    utter.pitch = 1.0;

    const label = chosen
      ? chosen.name.replace(/^Microsoft\s+/i, '').replace(/\s*-\s*English.*$/i, '')
      : 'en-US';

    utter.onend = () => resolve({ isCustomAudio: false, voiceLabel: label });
    utter.onerror = () => resolve({ isCustomAudio: false, voiceLabel: label });

    if (window.speechSynthesis.paused) window.speechSynthesis.resume();
    window.speechSynthesis.speak(utter);
  });
}

// =========================================================================
// Kitchen Game SFX (Pure Web Audio API, crisp & pleasant)
// =========================================================================

function playKitchenBell(combo = 1, enabled = true) {
  if (!enabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const basePitch = 880 * Math.pow(1.06, Math.min(combo - 1, 8));

  // Service bell metallic chime (2 harmonics)
  [1, 2.02].forEach((mult, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = i === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(basePitch * mult, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.16 : 0.06, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + (i === 0 ? 0.55 : 0.28));

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  });

  // Extra celebratory triad sparkle on combo >= 3
  if (combo >= 3) {
    [1.25, 1.5].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + 0.08 * (idx + 1);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(basePitch * ratio, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.1, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }
}

function playTick(urgent = false, enabled = true) {
  if (!enabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(urgent ? 720 : 520, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.065);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

function playSoftPop(enabled = true) {
  if (!enabled) return;
  const ctx = getSfxContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(640, now + 0.07);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

// =========================================================================
// Forgiving Spoken English Matcher (American everyday focus, never nitpicky)
// =========================================================================

const CONTRACTIONS = [
  [/\bthat's\b/g, 'that is'],
  [/\bi'm\b/g, 'i am'],
  [/\bi'll\b/g, 'i will'],
  [/\byou're\b/g, 'you are'],
  [/\bwe'll\b/g, 'we will'],
  [/\bwe're\b/g, 'we are'],
  [/\bdon't\b/g, 'do not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bit's\b/g, 'it is'],
  [/\bgonna\b/g, 'going to'],
  [/\bwanna\b/g, 'want to'],
  [/\bturn-off\b/g, 'turn off'],
  [/\bturn-on\b/g, 'turn on'],
];

function normalizeText(str) {
  let s = (str || '').toLowerCase().trim();
  for (const [re, rep] of CONTRACTIONS) {
    s = s.replace(re, rep);
  }
  return s.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function evaluateSpokenMatch(recognized, targetPhrase, keywords = [], alts = []) {
  const heardNorm = normalizeText(recognized);
  if (!heardNorm) return { matched: false, score: 0, matchedText: '' };

  const heardWords = new Set(heardNorm.split(' ').filter(Boolean));

  // 1. Direct check against target phrase and alternatives
  const candidates = [targetPhrase, ...(alts || [])].filter(Boolean);
  let bestRatio = 0;

  for (const cand of candidates) {
    const candNorm = normalizeText(cand);
    if (!candNorm) continue;
    if (heardNorm.includes(candNorm) || candNorm.includes(heardNorm) && heardNorm.length >= Math.min(6, candNorm.length)) {
      return { matched: true, score: 1, matchedText: cand };
    }
    const candWords = candNorm.split(' ').filter(Boolean);
    const hits = candWords.filter((w) => heardWords.has(w)).length;
    const ratio = candWords.length ? hits / candWords.length : 0;
    if (ratio > bestRatio) bestRatio = ratio;
  }

  // 2. Forgiving keyword check (great for core chunk recall!)
  if (keywords && keywords.length > 0) {
    const normKeys = keywords.map((k) => normalizeText(k)).filter(Boolean);
    const keyHits = normKeys.filter((k) => heardNorm.includes(k)).length;
    // For reflex (which lists multi-alt keywords), hitting >= 2 distinct keywords or >= 50% passes
    const keyRatio = keyHits / normKeys.length;
    if (keyHits >= 2 || (normKeys.length <= 2 && keyHits >= 1 && bestRatio >= 0.4) || keyRatio >= 0.5) {
      return { matched: true, score: Math.max(bestRatio, keyRatio), matchedText: targetPhrase };
    }
  }

  if (bestRatio >= 0.55) {
    return { matched: true, score: bestRatio, matchedText: targetPhrase };
  }

  return { matched: false, score: bestRatio, matchedText: '' };
}

// =========================================================================
// Dual-Layer Speaking Recorder (SpeechRecognition + Mic Waveform + Self-Playback)
// =========================================================================

class SpeakingSession {
  constructor({ onInterim, onVolume, onFinish, onError }) {
    this.onInterim = onInterim;
    this.onVolume = onVolume;
    this.onFinish = onFinish;
    this.onError = onError;

    this.active = false;
    this.recognition = null;
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioCtx = null;
    this.rafId = null;
    this.chunks = [];
    this.finalTranscript = '';
    this.interimTranscript = '';
    this.startedAt = 0;
    this.voicedMs = 0;
    this.lastFrameAt = 0;
    this.sttError = null;
    this.stopTimer = null;
    this.finished = false;
  }

  async start(maxDurationMs = 8000) {
    this.active = true;
    this.finished = false;
    this.startedAt = performance.now();
    this.lastFrameAt = this.startedAt;
    this.voicedMs = 0;
    this.finalTranscript = '';
    this.interimTranscript = '';
    this.sttError = null;
    this.chunks = [];

    // 1. Start local microphone stream for real-time soundwave & playback recording
    try {
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
        const source = this.audioCtx.createMediaStreamSource(this.mediaStream);
        const analyser = this.audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const dataArr = new Uint8Array(analyser.frequencyBinCount);
        const tickVolume = () => {
          if (!this.active) return;
          analyser.getByteTimeDomainData(dataArr);
          let sumSq = 0;
          for (let i = 0; i < dataArr.length; i++) {
            const v = (dataArr[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.sqrt(sumSq / dataArr.length);
          const level = Math.min(1, rms * 6.5);
          const now = performance.now();
          if (level > 0.08) {
            this.voicedMs += now - this.lastFrameAt;
          }
          this.lastFrameAt = now;
          if (this.onVolume) this.onVolume(level);
          this.rafId = requestAnimationFrame(tickVolume);
        };
        this.rafId = requestAnimationFrame(tickVolume);
      }

      if (window.MediaRecorder) {
        this.mediaRecorder = new MediaRecorder(this.mediaStream);
        this.mediaRecorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.chunks.push(e.data);
        };
        this.mediaRecorder.start();
      }
    } catch (err) {
      this.active = false;
      if (this.onError) {
        this.onError(
          err.name === 'NotAllowedError'
            ? '麦克风权限被拦截啦！请点击地址栏左侧小锁允许麦克风，或直接用右侧「我刚大声说完了」打卡~'
            : '没检测到可用麦克风，可以先听原声大声跟读，然后点右侧「我刚大声说完了」出餐！'
        );
      }
      return false;
    }

    // 2. Start Edge / Chrome SpeechRecognition in parallel (graceful if unavailable)
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        this.recognition = new SpeechRec();
        this.recognition.lang = 'en-US';
        this.recognition.interimResults = true;
        this.recognition.continuous = true;
        this.recognition.maxAlternatives = 3;

        this.recognition.onresult = (event) => {
          let finalStr = '';
          let interimStr = '';
          for (let i = 0; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) {
              finalStr += ' ' + res[0].transcript;
            } else {
              interimStr += ' ' + res[0].transcript;
            }
          }
          this.finalTranscript = finalStr.trim();
          this.interimTranscript = interimStr.trim();
          const combined = `${this.finalTranscript} ${this.interimTranscript}`.trim();
          if (this.onInterim) this.onInterim(combined);
        };

        this.recognition.onerror = (e) => {
          this.sttError = e.error;
        };

        this.recognition.start();
      } catch {
        this.sttError = 'unsupported';
      }
    } else {
      this.sttError = 'unsupported';
    }

    this.stopTimer = setTimeout(() => {
      if (this.active) this.stop();
    }, maxDurationMs);

    return true;
  }

  stop() {
    if (!this.active || this.finished) return;
    this.active = false;
    this.finished = true;
    clearTimeout(this.stopTimer);
    if (this.rafId) cancelAnimationFrame(this.rafId);

    const durationMs = Math.round(performance.now() - this.startedAt);
    const recognized = `${this.finalTranscript} ${this.interimTranscript}`.trim();

    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // ignore
      }
    }

    const finalize = (recordingUrl) => {
      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach((t) => t.stop());
        this.mediaStream = null;
      }
      if (this.audioCtx) {
        this.audioCtx.close().catch(() => {});
        this.audioCtx = null;
      }
      if (this.onFinish) {
        this.onFinish({
          recognized,
          durationMs,
          voicedMs: Math.round(this.voicedMs),
          recordingUrl,
          sttError: this.sttError,
        });
      }
    };

    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });
        const url = blob.size > 0 ? URL.createObjectURL(blob) : null;
        finalize(url);
      };
      try {
        this.mediaRecorder.stop();
      } catch {
        finalize(null);
      }
    } else {
      finalize(null);
    }
  }
}

function getYouGlishUrl(phrase) {
  const clean = (phrase || '').replace(/[^\w\s'-]/g, ' ').replace(/\s+/g, ' ').trim();
  return `https://youglish.com/pronounce/${encodeURIComponent(clean)}/english/us`;
}

// ===== telemetry.js =====
// Silent Activity Telemetry & Local Disk Backup Sync

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatClockTime(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function createEmptyDay() {
  return {
    activeSeconds: 0,
    maxCombo: 0,
    events: [],
  };
}

let store = loadLogs();
let syncTimer = null;
let lastInteractionAt = Date.now();
let activeTicker = null;

function loadLogs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
    if (!raw) return { days: {} };
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.days === 'object' ? parsed : { days: {} };
  } catch {
    return { days: {} };
  }
}

function persistLogs() {
  try {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(store));
  } catch {
    // Trim oldest day's verbose events if storage ever gets tight
    const keys = Object.keys(store.days).sort();
    if (keys.length > 30) {
      delete store.days[keys[0]];
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(store));
    }
  }
  scheduleServerBackup();
}

function scheduleServerBackup() {
  if (!/^https?:/i.test(window.location.protocol)) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    try {
      const payload = {
        version: 1,
        updatedAt: Date.now(),
        recipes: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECIPES) || '[]'),
        settings: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'),
        diaries: JSON.parse(localStorage.getItem(STORAGE_KEYS.DIARIES) || '{}'),
        logs: store,
      };
      await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Silently ignore when opened directly via file:// without server.mjs
    }
  }, 1500);
}

async function tryHydrateFromServerBackup() {
  if (!/^https?:/i.test(window.location.protocol)) return false;
  try {
    const res = await fetch('/api/backup');
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || data.empty) return false;

    let hydrated = false;
    const hasLocalLogs = Object.keys(store.days || {}).length > 0;
    if (!hasLocalLogs && data.logs?.days && Object.keys(data.logs.days).length > 0) {
      store = data.logs;
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(store));
      hydrated = true;
    }
    if (!localStorage.getItem(STORAGE_KEYS.RECIPES) && Array.isArray(data.recipes) && data.recipes.length) {
      localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(data.recipes));
      hydrated = true;
    }
    if (!localStorage.getItem(STORAGE_KEYS.DIARIES) && data.diaries && typeof data.diaries === 'object') {
      localStorage.setItem(STORAGE_KEYS.DIARIES, JSON.stringify(data.diaries));
      hydrated = true;
    }
    return hydrated;
  } catch {
    return false;
  }
}

function ensureDay(dateKey = getLocalDateKey()) {
  if (!store.days[dateKey]) {
    store.days[dateKey] = createEmptyDay();
  }
  return store.days[dateKey];
}

function recordAction(type, meta = {}) {
  lastInteractionAt = Date.now();
  const dateKey = getLocalDateKey();
  const day = ensureDay(dateKey);

  const event = {
    t: Date.now(),
    type,
    ...meta,
  };
  day.events.push(event);
  if (day.events.length > 600) {
    day.events = day.events.slice(-600);
  }
  if (meta.combo && meta.combo > (day.maxCombo || 0)) {
    day.maxCombo = meta.combo;
  }

  persistLogs();
  return event;
}

function startActiveTimeTracker() {
  if (activeTicker) return;
  const markTouch = () => {
    lastInteractionAt = Date.now();
  };
  ['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, markTouch, { passive: true }));

  activeTicker = setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    if (Date.now() - lastInteractionAt > 90_000) return;
    const day = ensureDay(getLocalDateKey());
    day.activeSeconds = (day.activeSeconds || 0) + 10;
    persistLogs();
  }, 10_000);
}

function getAllLoggedDates() {
  const keys = new Set(Object.keys(store.days || {}));
  keys.add(getLocalDateKey());
  return [...keys].sort().reverse();
}

function getStreakDays() {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = getLocalDateKey(cursor);
    const day = store.days[key];
    const hasPractice =
      day &&
      day.events.some((e) =>
        ['listen', 'speak_attempt', 'speak_pass', 'youglish_click', 'playback_self', 'add_chunk'].includes(e.type)
      );
    if (hasPractice) {
      streak++;
    } else if (i === 0) {
      // Today hasn't practiced yet; check if yesterday keeps streak alive
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function getDailySummary(dateKey = getLocalDateKey()) {
  const day = store.days[dateKey] || createEmptyDay();
  const events = day.events || [];

  const summary = {
    dateKey,
    totalActions: 0,
    dishesServed: 0,
    speakAttempts: 0,
    voiceWins: 0,
    manualWins: 0,
    listenCount: 0,
    customAudioPlays: 0,
    playbackSelfCount: 0,
    youglishCount: 0,
    revealCount: 0,
    dictationCount: 0,
    dictationWins: 0,
    diaryCount: 0,
    customEdits: 0,
    activeSeconds: day.activeSeconds || 0,
    maxCombo: day.maxCombo || 0,
    fastestReflexMs: null,
    modeCounts: { blindspot: 0, template: 0, reflex: 0 },
    templateCompletedFrames: new Set(),
    phraseTally: {},
    firstTs: null,
    lastTs: null,
    streakDays: getStreakDays(),
    recentEvents: [],
  };

  const meaningfulTypes = new Set([
    'listen',
    'youglish_click',
    'speak_attempt',
    'speak_pass',
    'playback_self',
    'reveal_answer',
    'dictation_check',
    'dictation_pass',
    'diary_write',
    'add_chunk',
    'edit_chunk',
    'upload_audio',
  ]);

  for (const ev of events) {
    if (!meaningfulTypes.has(ev.type)) continue;
    summary.totalActions++;
    if (!summary.firstTs || ev.t < summary.firstTs) summary.firstTs = ev.t;
    if (!summary.lastTs || ev.t > summary.lastTs) summary.lastTs = ev.t;

    if (ev.phrase) {
      summary.phraseTally[ev.phrase] = (summary.phraseTally[ev.phrase] || 0) + 1;
    }

    switch (ev.type) {
      case 'listen':
        summary.listenCount++;
        if (ev.isCustomAudio) summary.customAudioPlays++;
        break;
      case 'youglish_click':
        summary.youglishCount++;
        break;
      case 'speak_attempt':
        summary.speakAttempts++;
        break;
      case 'speak_pass':
        summary.dishesServed++;
        if (ev.method === 'voice') summary.voiceWins++;
        else summary.manualWins++;
        if (ev.mode && summary.modeCounts[ev.mode] !== undefined) {
          summary.modeCounts[ev.mode]++;
        }
        if (ev.mode === 'reflex' && typeof ev.reactionMs === 'number' && ev.reactionMs > 150) {
          if (summary.fastestReflexMs === null || ev.reactionMs < summary.fastestReflexMs) {
            summary.fastestReflexMs = ev.reactionMs;
          }
        }
        if (ev.frameCompleted && ev.frameTitle) {
          summary.templateCompletedFrames.add(ev.frameTitle);
        }
        break;
      case 'playback_self':
        summary.playbackSelfCount++;
        break;
      case 'reveal_answer':
        summary.revealCount++;
        break;
      case 'dictation_check':
        summary.dictationCount++;
        break;
      case 'dictation_pass':
        summary.dictationCount++;
        summary.dictationWins++;
        break;
      case 'diary_write':
        summary.diaryCount++;
        break;
      case 'add_chunk':
      case 'edit_chunk':
      case 'upload_audio':
        summary.customEdits++;
        break;
    }
  }

  // Find most-practiced star phrase of the day
  let topPhrase = null;
  for (const [phrase, count] of Object.entries(summary.phraseTally)) {
    if (!topPhrase || count > topPhrase.count) {
      topPhrase = { phrase, count };
    }
  }
  summary.topPhrase = topPhrase;
  summary.uniquePhrases = Object.keys(summary.phraseTally).length;
  summary.completedFramesCount = summary.templateCompletedFrames.size;

  summary.firstTimeStr = summary.firstTs ? formatClockTime(summary.firstTs) : null;
  summary.lastTimeStr = summary.lastTs ? formatClockTime(summary.lastTs) : null;
  summary.latestHour = summary.lastTs ? new Date(summary.lastTs).getHours() : null;
  summary.earliestHour = summary.firstTs ? new Date(summary.firstTs).getHours() : null;

  summary.recentEvents = events
    .filter((e) => meaningfulTypes.has(e.type))
    .slice(-40)
    .reverse();

  return summary;
}

function getLast7DaysActivity() {
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getLocalDateKey(d);
    const s = getDailySummary(key);
    days.push({
      dateKey: key,
      label: i === 0 ? '今天' : `${d.getMonth() + 1}/${d.getDate()}`,
      dishesServed: s.dishesServed,
      totalActions: s.totalActions,
    });
  }
  return days;
}

function describeEvent(ev) {
  const time = formatClockTime(ev.t);
  const phrase = ev.phrase ? `「${ev.phrase}」` : '';
  switch (ev.type) {
    case 'listen':
      return { time, icon: '🎧', text: `点听${ev.isCustomAudio ? '真人原声' : '美音朗读'} ${phrase}` };
    case 'youglish_click':
      return { time, icon: '📺', text: `去 YouGlish 看老外真人说 ${phrase}` };
    case 'speak_attempt':
      return {
        time,
        icon: '🎙️',
        text: `张嘴开口练习 ${phrase}${ev.recognized ? `（识别到：“${ev.recognized}”）` : ''}`,
      };
    case 'speak_pass': {
      const modeMap = { blindspot: '排雷窗口', template: '加料流水线', reflex: '3秒快反' };
      const speed = ev.reactionMs ? ` · ${(ev.reactionMs / 1000).toFixed(1)}秒接话` : '';
      return {
        time,
        icon: '🍳',
        text: `${modeMap[ev.mode] || '厨房'}出餐成功！${phrase}${ev.combo >= 2 ? ` 🔥${ev.combo}连击` : ''}${speed}`,
      };
    }
    case 'playback_self':
      return { time, icon: '🔁', text: `回放了自己的录音自检 ${phrase}` };
    case 'reveal_answer':
      return { time, icon: '💡', text: `揭晓了预制菜答案 ${phrase}` };
    case 'dictation_check':
      return { time, icon: '✍️', text: `顺手听写了 ${phrase}（命中 ${ev.hitRate || ''}%）` };
    case 'dictation_pass':
      return { time, icon: '🌟', text: `听写一字不差命中！${phrase}` };
    case 'diary_write':
      return { time, icon: '📔', text: `写了一篇今日小日记（${ev.mood || '📝'} · ${ev.chars || 0} 字）` };
    case 'add_chunk':
      return { time, icon: '➕', text: `给厨房添了新菜谱 ${phrase}` };
    case 'edit_chunk':
      return { time, icon: '✏️', text: `微调了私房菜谱 ${phrase}` };
    case 'upload_audio':
      return { time, icon: '🎵', text: `上传了真人原声片段 ${phrase}` };
    default:
      return { time, icon: '✨', text: ev.type };
  }
}

function exportAllDataJson() {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      recipes: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECIPES) || '[]'),
      settings: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'),
      diaries: JSON.parse(localStorage.getItem(STORAGE_KEYS.DIARIES) || '{}'),
      logs: store,
    },
    null,
    2
  );
}

function importAllDataJson(jsonText) {
  const data = JSON.parse(jsonText);
  if (Array.isArray(data.recipes) && data.recipes.length > 0) {
    localStorage.setItem(STORAGE_KEYS.RECIPES, JSON.stringify(data.recipes));
  }
  if (data.logs && typeof data.logs.days === 'object') {
    store = data.logs;
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(store));
  }
  if (data.settings && typeof data.settings === 'object') {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
  }
  if (data.diaries && typeof data.diaries === 'object') {
    localStorage.setItem(STORAGE_KEYS.DIARIES, JSON.stringify(data.diaries));
  }
  scheduleServerBackup();
}

// ===== praise.js =====
// Dynamic Evidence-Based Praise Engine & Daily Achievement Badges
// Supports Warm Coach ("warm") and Hilarious Rainbow-Fart ("funny") styles — randomly chosen or rerollable!

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function computeDailyBadges(summary) {
  const badges = [];
  if (summary.speakAttempts >= 1 || summary.dishesServed >= 1) {
    badges.push({
      id: 'first-voice',
      icon: '👄',
      name: '张嘴就是胜利',
      desc: `勇敢开口了 ${Math.max(summary.speakAttempts, summary.dishesServed)} 次`,
    });
  }
  if (summary.dishesServed >= 5) {
    badges.push({
      id: 'busy-chef',
      icon: '🍳',
      name: '热锅爆炒主厨',
      desc: `单日狂出 ${summary.dishesServed} 道预制菜`,
    });
  }
  if (summary.maxCombo >= 3) {
    badges.push({
      id: 'combo-king',
      icon: '🔥',
      name: '连击停不下来',
      desc: `最高打出 ${summary.maxCombo} 连击！`,
    });
  }
  if (summary.listenCount >= 6) {
    badges.push({
      id: 'golden-ears',
      icon: '🎧',
      name: '磨耳朵达人',
      desc: `仔细听了 ${summary.listenCount} 遍地道美音`,
    });
  }
  if (summary.playbackSelfCount >= 1) {
    badges.push({
      id: 'brave-playback',
      icon: '🔁',
      name: '敢听自己原声的勇士',
      desc: `回放自己录音自检 ${summary.playbackSelfCount} 次`,
    });
  }
  if (summary.modeCounts.reflex >= 3) {
    badges.push({
      id: 'reflex-flash',
      icon: '⚡',
      name: '3秒嘴替王',
      desc: `快反窗口秒接 ${summary.modeCounts.reflex} 句`,
    });
  }
  if (summary.youglishCount >= 1) {
    badges.push({
      id: 'youglish-scout',
      icon: '📺',
      name: '真人语境侦察兵',
      desc: `去 YouGlish 围观了 ${summary.youglishCount} 次真老外`,
    });
  }
  if (summary.completedFramesCount >= 1 || summary.modeCounts.template >= 4) {
    badges.push({
      id: 'template-dealer',
      icon: '🥘',
      name: '万能模板批发商',
      desc: `换料出餐 ${summary.modeCounts.template} 句`,
    });
  }
  if (summary.latestHour !== null && (summary.latestHour >= 22 || summary.latestHour < 5)) {
    badges.push({
      id: 'night-owl',
      icon: '🌙',
      name: '深夜偷偷变强',
      desc: `${summary.lastTimeStr} 还在偷偷卷口语`,
    });
  }
  if (summary.earliestHour !== null && summary.earliestHour >= 5 && summary.earliestHour <= 8) {
    badges.push({
      id: 'early-bird',
      icon: '🌅',
      name: '早起开张小能手',
      desc: `${summary.firstTimeStr} 就来给舌头做早操`,
    });
  }
  if (summary.customEdits >= 1) {
    badges.push({
      id: 'menu-curator',
      icon: '📝',
      name: '私房菜主理人',
      desc: `亲自定制了 ${summary.customEdits} 次菜谱/原声`,
    });
  }
  if (summary.dictationCount >= 1) {
    badges.push({
      id: 'dictation-pen',
      icon: '✍️',
      name: summary.dictationWins >= 1 ? '听写小神笔' : '动笔认真派',
      desc:
        summary.dictationWins >= 1
          ? `顺手听写 ${summary.dictationCount} 次，全对 ${summary.dictationWins} 句！`
          : `额外挑战了 ${summary.dictationCount} 次盲听听写`,
    });
  }
  if (summary.diaryCount >= 1) {
    badges.push({
      id: 'diary-keeper',
      icon: '📔',
      name: '认真生活记录家',
      desc: `今天还抽空写了小日记`,
    });
  }
  return badges;
}

function getChefRank(summary) {
  const score = summary.dishesServed * 3 + summary.speakAttempts * 2 + summary.listenCount;
  if (score === 0) return { title: '刚推开厨房门的新主厨', emoji: '👋' };
  if (score < 12) return { title: '美语热身小学徒', emoji: '🥄' };
  if (score < 30) return { title: '丝滑出餐二厨', emoji: '🍳' };
  if (score < 60) return { title: '美国五年级插班生', emoji: '🎒' };
  return { title: '预制菜特级大厨', emoji: '👨‍🍳' };
}

function generateDetailedPraise(summary, requestedStyle = 'random') {
  const style = requestedStyle === 'random' ? (Math.random() < 0.5 ? 'warm' : 'funny') : requestedStyle;
  const isWarm = style === 'warm';

  const persona = isWarm
    ? {
        style: 'warm',
        badge: '🌸 温柔私教夸夸模式',
        avatar: '🧸',
        speaker: '你的温柔口语私教',
      }
    : {
        style: 'funny',
        badge: '🎉 沙雕彩虹屁模式',
        avatar: '📣',
        speaker: '首席野生吹捧官',
      };

  const mins = Math.max(1, Math.round(summary.activeSeconds / 60));
  const totalMouthOpens = Math.max(summary.speakAttempts, summary.dishesServed);
  const paragraphs = [];

  // Case 0: Opened report before doing anything today
  if (summary.totalActions === 0) {
    if (isWarm) {
      paragraphs.push(
        '今天厨房刚刚点亮灯，你愿意主动点开这个页面、准备为自己的英语花一点时间，本身就已经很棒了。',
        '不用有心理压力，也不要背什么难词！先随便挑一张卡片，听一遍地道美音，哪怕今天只跟着张嘴说 1 句 “Count me in!”，回来点我，我立刻把你认真夸一遍。'
      );
    } else {
      paragraphs.push(
        '哟！还没开火呢就先来领夸夸啦？行！就凭你今天没去刷两小时无脑短视频、反而点开了口语厨房，这份觉悟就已经领先宇宙 88% 的碳基生物了！',
        '快去随便点听一句、大声嚎一嗓子“That\'s such a turn-off!”，出完第一道菜回来找我，我给你把彩虹屁吹到大气层外面去！'
      );
    }
    return { ...persona, headline: isWarm ? '推开门就是最棒的开始' : '觉悟已拉满，就差开火了！', paragraphs };
  }

  // 1. Opening Paragraph: Time-of-day + Presence + Effort
  const timeContext = (() => {
    const h = summary.latestHour;
    if (h === null) return '';
    if (h >= 22 || h < 5) {
      return isWarm
        ? `已经 ${summary.lastTimeStr} 了，外面都安静下来了，你还在悄悄陪自己练口语。`
        : `好家伙，都 ${summary.lastTimeStr} 了！别人在被窝里刷土味视频，你在厨房里偷偷练美语预制菜，偷偷卷死所有人是吧！`;
    }
    if (h >= 5 && h <= 8) {
      return isWarm
        ? `清晨 ${summary.firstTimeStr} 就来到厨房热身，用几句轻松的美语开启今天，这种节奏真让人羡慕。`
        : `大清早 ${summary.firstTimeStr} 就来给舌头做早操？！你这自律程度，美国小学生还在赖床呢你已经开始出餐了！`;
    }
    if (h >= 18) {
      return isWarm
        ? `忙碌了一天，${summary.lastTimeStr} 你还是留出了 ${mins} 分钟给自己，稳稳地完成了 ${summary.totalActions} 次有效互动。`
        : `晚上 ${summary.lastTimeStr} 黄金档你居然没躺平，在厨房里热火朝天干了 ${mins} 分钟、怒刷 ${summary.totalActions} 个动作！`;
    }
    return isWarm
      ? `你在 ${summary.firstTimeStr} 打开了厨房，专注投入了约 ${mins} 分钟，留下了 ${summary.totalActions} 条踏踏实实的练习足迹。`
      : `白天的你效率简直开挂！从 ${summary.firstTimeStr} 开火到现在，足足留下了 ${summary.totalActions} 个实打实的操作记录！`;
  })();
  paragraphs.push(timeContext);

  // 2. Evidence Paragraph: Raw speaking / listening / dish stats
  const details = [];
  if (totalMouthOpens > 0) {
    details.push(
      isWarm
        ? `亲口把英语说出来了 **${totalMouthOpens} 次**`
        : `大大方方张嘴飙了 **${totalMouthOpens} 次**地道美语`
    );
  }
  if (summary.dishesServed > 0) {
    details.push(
      isWarm
        ? `稳稳端出了 **${summary.dishesServed} 道**口语预制菜`
        : `咔咔端出了 **${summary.dishesServed} 道**热腾腾的预制菜`
    );
  }
  if (summary.listenCount > 0) {
    details.push(
      isWarm
        ? `认真听了 **${summary.listenCount} 遍**原声语调`
        : `把美音耳朵磨了 **${summary.listenCount} 遍**`
    );
  }
  if (summary.uniquePhrases > 0) {
    details.push(
      isWarm
        ? `一共盘熟了 **${summary.uniquePhrases} 句**超实用的日常表达`
        : `把 **${summary.uniquePhrases} 句**日常神句全塞进嘴里了`
    );
  }

  if (details.length > 0) {
    if (isWarm) {
      paragraphs.push(
        `来看看你今天实实在在做到的小事：你${details.join('，')}。学口语最难迈过去的从来不是背大词，而是愿意反复听、愿意真的张嘴把整块句子顺出来——你今天每张开一次嘴，大脑就少了一分“先想中文再翻译”的内耗。`
      );
    } else {
      paragraphs.push(
        `报一下今天的硬核战绩给你听：你${details.join('，')}！别人还在脑子里切土豆切大葱、纠结动词要不要加 s 呢，你这边直接电磁炉开大火预制菜秒出餐，这波降维打击简直优雅到离谱！`
      );
    }
  }

  // 3. Specific Star Phrase & Highlights (Dead-lock phrase, Combo, Reflex speed, Self-playback, YouGlish)
  const highlights = [];

  if (summary.topPhrase && summary.topPhrase.count >= 2) {
    highlights.push(
      isWarm
        ? `特别想夸夸你对 **“${summary.topPhrase.phrase}”** 这句的耐心——今天反复听和练了 **${summary.topPhrase.count} 次**！这种不贪多、把高频句真正磨顺溜的感觉，就是流利口语最扎实的底层功。`
        : `我后台都看见啦！你今天对 **“${summary.topPhrase.phrase}”** 是真爱啊，来回盘了足足 **${summary.topPhrase.count} 遍**！恭喜，这句话已经彻底焊死在你舌尖上了，以后谁惹你你睡着都能一秒脱口而出！`
    );
  }

  if (summary.maxCombo >= 3) {
    highlights.push(
      isWarm
        ? `更厉害的是，你今天打出了 **${summary.maxCombo} 连击**！说明你的反应越来越连贯，已经开始找到那种不用过多犹豫、顺着感觉往外说英语的顺滑感了。`
        : `而且你居然飙出了 **${summary.maxCombo} 连击**！！手起刀落、嘴皮子冒火星子，美国加州五年级插班生录取通知书已经给你寄顺丰特快了！`
    );
  }

  if (summary.fastestReflexMs !== null) {
    const sec = (summary.fastestReflexMs / 1000).toFixed(1);
    highlights.push(
      isWarm
        ? `在 3 秒快反窗口里，你最快只用了 **${sec} 秒**就接上了朋友的话——这已经非常接近真实聊天里的自然条件反射啦！`
        : `3 秒快反窗口里你最快 **${sec} 秒**就秒接了老外的话！这哪是学英语，这简直是给嘴巴装了双涡轮增压！`
    );
  }

  if (summary.playbackSelfCount >= 1) {
    highlights.push(
      isWarm
        ? `你今天还鼓起勇气回放了 **${summary.playbackSelfCount} 次**自己的录音。很多人学英语最怕听自己的声音，而你愿意直面并微调，这种清醒和勇气特别难得。`
        : `天呐，你居然还点了 **${summary.playbackSelfCount} 次**“回放自己的声音”！敢直面自己英文原声的人都是狠人，进步速度直接乘以三！`
    );
  }

  if (summary.youglishCount >= 1) {
    highlights.push(
      isWarm
        ? `你还点开了 **${summary.youglishCount} 次** YouGlish 去听真老外在视频里的语气和表情，带着画面感记住的语块是最不容易忘的。`
        : `你还顺手去 YouGlish 偷师了 **${summary.youglishCount} 次**真实老外原声，简直把“偷地道表达”的精神贯彻到骨子里了！`
    );
  }

  if (summary.diaryCount >= 1) {
    highlights.push(
      isWarm
        ? `今天你还安静地打开日记本，记录下了此刻的心情与想法。愿意认真记录自己成长的人，生活一定会被你越过越有光。`
        : `不仅嘴上练得飞起，今天还顺手写了一篇日记！这精神状态和执行力，简直是把日子过成了高分美剧主角！`
    );
  }

  if (summary.dictationCount >= 1) {
    highlights.push(
      isWarm
        ? `而且在完全不强制的情况下，你还主动在听写本里敲了 **${summary.dictationCount} 次**${summary.dictationWins >= 1 ? `（其中 **${summary.dictationWins} 句**一字不差全对！）` : ''}——一边盲听一边把拼写顺下来，这份认真真的超加分。`
        : `绝了！听写区明明写了“不强制”，结果你还偷偷加练了 **${summary.dictationCount} 次**听写${summary.dictationWins >= 1 ? `，直接 **${summary.dictationWins} 句**一字不差全对` : ''}！这哪是学口语，你这是顺手把听力和拼写一块儿打包带走了！`
    );
  }

  if (summary.customEdits >= 1) {
    highlights.push(
      isWarm
        ? `你今天还亲手维护了 **${summary.customEdits} 次**私房菜谱，把真正属于你生活的表达收进自己的库里，这才是最高效的学习方式。`
        : `主厨今天还亲自研发了 **${summary.customEdits} 次**私房新菜！别人靠教材喂饭，你直接自己当米其林口语主理人！`
    );
  }

  if (highlights.length > 0) {
    // Pick up to 3 sharpest highlights so extra effort like optional dictation is always noticed
    paragraphs.push(...highlights.slice(0, 3));
  }

  // 4. Closing line with streak awareness
  if (summary.streakDays >= 2) {
    paragraphs.push(
      isWarm
        ? `算上今天，你已经连续 **${summary.streakDays} 天**来厨房打卡啦。每天哪怕只练这几分钟，复利也会悄悄把你变成那个开口轻松又自在的自己。今天辛苦了，给自己倒杯喜欢喝的吧！`
        : `而且你已经连续开张 **${summary.streakDays} 天**了！照这个势头下去，下个月美国小学生见了你都得喊一声哥/姐，今天这波必须奖励自己吃顿好的！`
    );
  } else {
    paragraphs.push(
      isWarm
        ? pick([
            '今天的练习量刚刚好，不贪多、有质量、有开口。带着这份轻松的好心情去休息吧，明天厨房继续为你留着灯。',
            '每一次把“想说的话”直接说出口，都是大脑新长出的一条高速通道。你今天做得真的很好，为自己鼓个掌吧！',
          ])
        : pick([
            '总结陈词：今天你的嘴巴、耳朵、脑子全员 MVP！别谦虚，你现在就是这条街上开口最丝滑的靓仔/靓女！',
            '今日厨房五星好评直接拉满！建议现在就照镜子给自己竖个大拇指，明天继续来把老外聊懵！',
          ])
    );
  }

  const headlinesWarm = [
    '你今天的每一次开口，都被认真看见了',
    '不抠语法、大胆出餐，今天的你闪闪发光',
    '又把几句地道美语焊进肌肉记忆啦',
  ];
  const headlinesFunny = [
    '报告！检测到一名正在起飞的美语嘴替！',
    '今天的预制菜火候绝了，老外听了都想点赞！',
    '别的还在背 abandon，你已经开始秒接话了！',
  ];

  return {
    ...persona,
    headline: isWarm ? pick(headlinesWarm) : pick(headlinesFunny),
    paragraphs,
  };
}

// ===== app.js =====
// =========================================================================
// App State
// =========================================================================

const state = {
  recipes: [],
  settings: loadSettings(),
  customAudioIds: new Set(),

  mode: 'blindspot', // 'blindspot' | 'template' | 'reflex'
  indices: { blindspot: 0, template: 0, reflex: 0 },
  templateSlotIdx: 0,
  templateDoneSlots: {}, // { [recipeId]: Set<number> }

  blindspotRevealed: false,
  templateRevealed: false,
  reflexHintVisible: false,
  reflexCountdownActive: false,
  reflexStartedAt: null,
  reflexTimerId: null,
  reflexRemainingMs: 3500,

  combo: 0,
  speakingSession: null,
  lastRecordingUrl: null,
  autoPassTimer: null,

  reportSelectedDate: getLocalDateKey(),
  reportPraiseStyle: 'random',
  diaries: {},
  diarySelectedDate: getLocalDateKey(),
  diaryMood: '😊 开心',
};

// =========================================================================
// DOM References
// =========================================================================

const el = {
  hudDishes: document.getElementById('hudDishes'),
  hudCombo: document.getElementById('hudCombo'),
  hudComboPill: document.getElementById('hudComboPill'),
  hudActionDot: document.getElementById('hudActionDot'),
  openReportBtn: document.getElementById('openReportBtn'),
  openDiaryBtn: document.getElementById('openDiaryBtn'),
  openRecipeBtn: document.getElementById('openRecipeBtn'),

  voiceQualityBadge: document.getElementById('voiceQualityBadge'),
  voiceSelect: document.getElementById('voiceSelect'),
  speedToggleBtn: document.getElementById('speedToggleBtn'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),

  windowTabs: [...document.querySelectorAll('.window-tab')],
  tabCountBlindspot: document.getElementById('tabCountBlindspot'),
  tabCountTemplate: document.getElementById('tabCountTemplate'),
  tabCountReflex: document.getElementById('tabCountReflex'),

  stageCard: document.getElementById('stageCard'),
  stagePillRow: document.getElementById('stagePillRow'),
  stageProgressText: document.getElementById('stageProgressText'),
  stageDynamicArea: document.getElementById('stageDynamicArea'),

  dictationInput: document.getElementById('dictationInput'),
  dictationCheckBtn: document.getElementById('dictationCheckBtn'),
  dictationClearBtn: document.getElementById('dictationClearBtn'),
  dictationReplayBtn: document.getElementById('dictationReplayBtn'),
  dictationResult: document.getElementById('dictationResult'),

  micBtn: document.getElementById('micBtn'),
  micBtnIcon: document.getElementById('micBtnIcon'),
  micBtnLabel: document.getElementById('micBtnLabel'),
  manualPassBtn: document.getElementById('manualPassBtn'),
  playbackSelfBtn: document.getElementById('playbackSelfBtn'),
  waveBars: [...document.querySelectorAll('#waveBars span')],
  speakFeedback: document.getElementById('speakFeedback'),
  prevCardBtn: document.getElementById('prevCardBtn'),
  randomCardBtn: document.getElementById('randomCardBtn'),
  nextCardBtn: document.getElementById('nextCardBtn'),

  toastStack: document.getElementById('toastStack'),
  confettiLayer: document.getElementById('confettiLayer'),

  reportDialog: document.getElementById('reportDialog'),
  reportDialogBody: document.getElementById('reportDialogBody'),

  diaryDialog: document.getElementById('diaryDialog'),
  diaryDateInput: document.getElementById('diaryDateInput'),
  diaryMoodBtns: [...document.querySelectorAll('#diaryDialog .mood-btn')],
  diaryChunkChips: document.getElementById('diaryChunkChips'),
  diaryTextarea: document.getElementById('diaryTextarea'),
  diaryCharCount: document.getElementById('diaryCharCount'),
  diarySaveBtn: document.getElementById('diarySaveBtn'),
  diaryDeleteBtn: document.getElementById('diaryDeleteBtn'),
  diaryArchiveList: document.getElementById('diaryArchiveList'),

  recipeDialog: document.getElementById('recipeDialog'),
  toggleAddFormBtn: document.getElementById('toggleAddFormBtn'),
  recipeFilterSelect: document.getElementById('recipeFilterSelect'),
  recipeForm: document.getElementById('recipeForm'),
  editRecipeId: document.getElementById('editRecipeId'),
  recipeCategory: document.getElementById('recipeCategory'),
  simpleRecipeFields: document.getElementById('simpleRecipeFields'),
  templateRecipeFields: document.getElementById('templateRecipeFields'),
  recipeZh: document.getElementById('recipeZh'),
  recipeEn: document.getElementById('recipeEn'),
  recipeExtra1: document.getElementById('recipeExtra1'),
  recipeExtra2: document.getElementById('recipeExtra2'),
  labelRecipeZh: document.getElementById('labelRecipeZh'),
  hintRecipeZh: document.getElementById('hintRecipeZh'),
  labelExtra1: document.getElementById('labelExtra1'),
  labelExtra2: document.getElementById('labelExtra2'),
  tplFrame: document.getElementById('tplFrame'),
  tplFrameZh: document.getElementById('tplFrameZh'),
  tplSlots: document.getElementById('tplSlots'),
  recipeAudioFile: document.getElementById('recipeAudioFile'),
  cancelFormBtn: document.getElementById('cancelFormBtn'),
  recipeList: document.getElementById('recipeList'),
  exportDataBtn: document.getElementById('exportDataBtn'),
  importDataInput: document.getElementById('importDataInput'),
  resetDefaultBtn: document.getElementById('resetDefaultBtn'),
};

// =========================================================================
// Helpers
// =========================================================================

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderBoldMarkdown(str) {
  return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function getRecipesByMode(mode = state.mode) {
  return state.recipes.filter((r) => r.category === mode);
}

function getCurrentRecipe() {
  const list = getRecipesByMode(state.mode);
  if (!list.length) return null;
  const idx = ((state.indices[state.mode] % list.length) + list.length) % list.length;
  state.indices[state.mode] = idx;
  return { recipe: list[idx], index: idx, total: list.length };
}

function getActiveUtteranceTarget() {
  const cur = getCurrentRecipe();
  if (!cur) return null;
  const { recipe } = cur;
  if (recipe.category === 'template') {
    const slots = recipe.slots || [];
    const slotIdx = Math.min(state.templateSlotIdx, Math.max(0, slots.length - 1));
    const slot = slots[slotIdx];
    return {
      recipeId: recipe.id,
      audioKey: `${recipe.id}__slot_${slotIdx}`,
      fallbackAudioKey: recipe.id,
      phrase: slot?.en || recipe.frame,
      keywords: slot?.keywords || extractKeywords(slot?.en || ''),
      alts: [],
      mode: 'template',
      slotIdx,
      totalSlots: slots.length,
      frameTitle: recipe.frame,
    };
  }
  return {
    recipeId: recipe.id,
    audioKey: recipe.id,
    fallbackAudioKey: recipe.id,
    phrase: recipe.en,
    keywords: recipe.keywords || extractKeywords(recipe.en),
    alts: recipe.alts || [],
    mode: recipe.category,
  };
}

function extractKeywords(en) {
  const stop = new Set(['a', 'an', 'the', 'is', 'are', 'to', 'of', 'it', 'i', 'you']);
  const words = (en || '')
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !stop.has(w));
  return words.length ? words.slice(0, 4) : (en || '').toLowerCase().split(/\s+/).filter(Boolean);
}

function showToast(message, { celebrate = false, duration = 2200 } = {}) {
  const node = document.createElement('div');
  node.className = `toast-pill${celebrate ? ' celebrate' : ''}`;
  node.textContent = message;
  el.toastStack.appendChild(node);
  setTimeout(() => {
    node.style.opacity = '0';
    node.style.transform = 'translateY(-8px)';
    setTimeout(() => node.remove(), 260);
  }, duration);
}

function spawnConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colors = ['#ff6b35', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#3b82f6'];
  const cx = window.innerWidth * 0.5;
  const cy = window.innerHeight * 0.42;

  for (let i = 0; i < 24; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
    const dist = 90 + Math.random() * 190;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 40;
    piece.style.left = `${cx}px`;
    piece.style.top = `${cy}px`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty('--dx', `${dx.toFixed(0)}px`);
    piece.style.setProperty('--dy', `${dy.toFixed(0)}px`);
    piece.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 720)}deg`);
    el.confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 1100);
  }
}

function setWaveLevel(level) {
  el.waveBars.forEach((bar, i) => {
    const waveShape = Math.sin(((i + 1) / (el.waveBars.length + 1)) * Math.PI);
    const jitter = level > 0.04 ? 0.65 + Math.random() * 0.7 : 1;
    const h = Math.max(5, Math.min(28, 5 + level * 26 * waveShape * jitter));
    bar.style.height = `${h.toFixed(1)}px`;
  });
}

function setFeedback(text, tone = 'neutral') {
  el.speakFeedback.textContent = text;
  el.speakFeedback.className = `speak-feedback ${tone}`;
}

function clearReflexTimer() {
  if (state.reflexTimerId) {
    clearInterval(state.reflexTimerId);
    state.reflexTimerId = null;
  }
  state.reflexCountdownActive = false;
}

function clearLastRecording() {
  if (state.lastRecordingUrl) {
    URL.revokeObjectURL(state.lastRecordingUrl);
    state.lastRecordingUrl = null;
  }
  el.playbackSelfBtn.hidden = true;
}

function clearDictationPad() {
  if (el.dictationInput) el.dictationInput.value = '';
  if (el.dictationResult) {
    el.dictationResult.hidden = true;
    el.dictationResult.innerHTML = '';
    el.dictationResult.className = 'dictation-result';
  }
}

function normalizeDictationWords(str) {
  const contractions = [
    [/\bthat's\b/g, 'that is'],
    [/\bi'm\b/g, 'i am'],
    [/\bi'll\b/g, 'i will'],
    [/\byou're\b/g, 'you are'],
    [/\bwe'll\b/g, 'we will'],
    [/\bwe're\b/g, 'we are'],
    [/\bdon't\b/g, 'do not'],
    [/\bcouldn't\b/g, 'could not'],
    [/\bcan't\b/g, 'cannot'],
    [/\bit's\b/g, 'it is'],
    [/\bgonna\b/g, 'going to'],
    [/\bwanna\b/g, 'want to'],
    [/\bturn-off\b/g, 'turn off'],
    [/\bturn-on\b/g, 'turn on'],
  ];
  let s = (str || '').toLowerCase().trim();
  for (const [re, rep] of contractions) s = s.replace(re, rep);
  return s
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
}

function revealCurrentCardAnswer() {
  const cur = getCurrentRecipe();
  if (!cur) return;
  if (state.mode === 'blindspot') {
    state.blindspotRevealed = true;
    renderBlindspotStage(cur.recipe);
  } else if (state.mode === 'template') {
    state.templateRevealed = true;
    renderTemplateStage(cur.recipe);
  } else if (state.mode === 'reflex') {
    state.reflexHintVisible = true;
    renderReflexStage(cur.recipe);
  }
}

function checkDictation() {
  const target = getActiveUtteranceTarget();
  if (!target) return;
  const rawInput = (el.dictationInput.value || '').trim();
  if (!rawInput) {
    showToast('先点「🔊 再听一遍当前句」再写下你听到的英文吧~');
    el.dictationInput.focus();
    return;
  }

  const userNormWords = normalizeDictationWords(rawInput);
  const candidates = [target.phrase, ...(target.alts || [])].filter(Boolean);

  let bestCand = target.phrase;
  let bestHitCount = -1;
  let bestTargetWords = [];
  let isPerfect = false;

  for (const cand of candidates) {
    const tWords = normalizeDictationWords(cand);
    const tBag = new Map();
    tWords.forEach((w) => tBag.set(w, (tBag.get(w) || 0) + 1));

    let hits = 0;
    const bagCopy = new Map(tBag);
    for (const uw of userNormWords) {
      if ((bagCopy.get(uw) || 0) > 0) {
        hits++;
        bagCopy.set(uw, bagCopy.get(uw) - 1);
      }
    }

    const exactSeq = userNormWords.join(' ') === tWords.join(' ');
    if (exactSeq) {
      bestCand = cand;
      bestHitCount = tWords.length;
      bestTargetWords = tWords;
      isPerfect = true;
      break;
    }

    if (hits > bestHitCount) {
      bestHitCount = hits;
      bestCand = cand;
      bestTargetWords = tWords;
    }
  }

  const hitRate = bestTargetWords.length ? Math.round((bestHitCount / bestTargetWords.length) * 100) : 0;

  if (isPerfect) {
    playKitchenBell(Math.max(1, state.combo), state.settings.sfxEnabled);
    recordAction('dictation_pass', { chunkId: target.recipeId, phrase: bestCand, hitRate: 100 });
    updateHud();
    revealCurrentCardAnswer();

    el.dictationResult.hidden = false;
    el.dictationResult.className = 'dictation-result perfect';
    el.dictationResult.innerHTML = `
      <div>🌟 听写一字不差全对！标准表达：<strong>${escapeHtml(bestCand)}</strong>（耳朵和拼写都太强了！）</div>
    `;
    showToast('✍️ 听写全对！太牛啦！', { celebrate: true });
    return;
  }

  playSoftPop(state.settings.sfxEnabled);
  recordAction('dictation_check', { chunkId: target.recipeId, phrase: target.phrase, hitRate });
  updateHud();

  // Build gentle per-word diff chips for what the user typed without spoiling hidden words
  const remainingBag = new Map();
  bestTargetWords.forEach((w) => remainingBag.set(w, (remainingBag.get(w) || 0) + 1));

  const rawTokens = rawInput.split(/\s+/).filter(Boolean);
  const chipsHtml = rawTokens
    .map((tok) => {
      const normParts = normalizeDictationWords(tok);
      const allMatched =
        normParts.length > 0 &&
        normParts.every((p) => {
          if ((remainingBag.get(p) || 0) > 0) {
            remainingBag.set(p, remainingBag.get(p) - 1);
            return true;
          }
          return false;
        });
      return `<span class="diff-chip ${allMatched ? 'ok' : 'miss'}">${escapeHtml(tok)}</span>`;
    })
    .join('');

  el.dictationResult.hidden = false;
  el.dictationResult.className = 'dictation-result partial';
  el.dictationResult.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px;">
      <span>🔎 已命中 <strong>${bestHitCount} / ${bestTargetWords.length}</strong> 个词（绿色=听对了，波浪线=可以再听一遍微调）</span>
      <button type="button" class="action-chip-btn" id="dictationRevealBtn">💡 揭晓完整对照</button>
    </div>
    <div class="diff-chips">${chipsHtml}</div>
  `;

  document.getElementById('dictationRevealBtn')?.addEventListener('click', () => {
    revealCurrentCardAnswer();
    handleListen(target.phrase, { recipeId: target.recipeId });
  });
}

// =========================================================================
// HUD & Voice Controls
// =========================================================================

function updateHud() {
  const today = getDailySummary(getLocalDateKey());
  el.hudDishes.textContent = String(today.dishesServed);
  el.hudActionDot.textContent = String(today.totalActions);
  el.hudCombo.textContent = `x${state.combo}`;
  el.hudComboPill.classList.toggle('combo-hot', state.combo >= 2);

  el.tabCountBlindspot.textContent = `${getRecipesByMode('blindspot').length}道`;
  el.tabCountTemplate.textContent = `${getRecipesByMode('template').length}套`;
  el.tabCountReflex.textContent = `${getRecipesByMode('reflex').length}组`;
}

function populateVoiceSelect(voices) {
  const naturalCount = voices.filter((v) => /Online \(Natural\)|Premium|Enhanced|Siri/i.test(v.name)).length;
  const top = voices[0];

  if (naturalCount > 0) {
    const shortName = top.name.replace(/^Microsoft\s+/i, '').replace(/\s*-\s*English.*$/i, '');
    el.voiceQualityBadge.textContent = `✨ 自然美音已就绪 (${shortName})`;
  } else if (voices.length > 0) {
    const shortName = top.name.replace(/^Microsoft\s+/i, '').replace(/\s*-\s*English.*$/i, '');
    el.voiceQualityBadge.textContent = `🎙️ 美式语音已就绪 (${shortName})`;
  } else {
    el.voiceQualityBadge.textContent = `🔊 使用系统默认美式朗读`;
  }

  const prevVal = state.settings.voiceName || 'auto';
  el.voiceSelect.innerHTML = `<option value="auto">自动优选系统自然美音</option>`;
  voices.slice(0, 18).forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.name;
    const isNat = /Online \(Natural\)/i.test(v.name);
    const clean = v.name.replace(/^Microsoft\s+/i, '').replace(/\s*-\s*English \(United States\)/i, '');
    opt.textContent = `${isNat ? '⭐ ' : ''}${clean}`;
    el.voiceSelect.appendChild(opt);
  });

  if ([...el.voiceSelect.options].some((o) => o.value === prevVal)) {
    el.voiceSelect.value = prevVal;
  }
}

function syncToolbarToggles() {
  const slow = state.settings.speechRate < 0.9;
  el.speedToggleBtn.setAttribute('aria-pressed', String(slow));
  el.speedToggleBtn.textContent = slow ? '🐢 语速：慢速 0.82x' : '⚡ 语速：常速 0.96x';

  const sfx = state.settings.sfxEnabled !== false;
  el.sfxToggleBtn.setAttribute('aria-pressed', String(sfx));
  el.sfxToggleBtn.textContent = sfx ? '🔔 出餐音效：开' : '🔕 出餐音效：关';
}

// =========================================================================
// Audio Play Wrappers (with Telemetry)
// =========================================================================

async function handleListen(text, { recipeId = null, randomizeFriend = false, silentLog = false } = {}) {
  const hasCustomAudio = Boolean(recipeId && state.customAudioIds.has(recipeId));
  const res = await playPhrase(text, {
    recipeId,
    hasCustomAudio,
    voiceName: state.settings.voiceName,
    rate: state.settings.speechRate,
    randomizeFriend,
  });
  if (!silentLog) {
    recordAction('listen', {
      chunkId: recipeId,
      phrase: text,
      isCustomAudio: res.isCustomAudio,
      voiceLabel: res.voiceLabel,
    });
    updateHud();
  }
  return res;
}

// =========================================================================
// Stage Rendering (3 Tailored Training Mechanics)
// =========================================================================

function renderStage() {
  clearReflexTimer();
  clearLastRecording();
  clearDictationPad();
  stopPlayback();

  el.stageCard.dataset.mode = state.mode;
  el.windowTabs.forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.mode === state.mode));
  });

  const cur = getCurrentRecipe();
  if (!cur) {
    el.stagePillRow.innerHTML = `<span class="mode-tag">菜谱空空如也</span>`;
    el.stageProgressText.textContent = '0 / 0';
    el.stageDynamicArea.innerHTML = `
      <div class="prompt-hero">
        <h2 class="prompt-zh">这个窗口还没有菜谱哦！</h2>
        <p class="prompt-sub">点右上角「私房菜谱」添一道新菜，或者恢复默认菜单吧。</p>
      </div>`;
    return;
  }

  const { recipe, index, total } = cur;
  const hasCustom = state.customAudioIds.has(recipe.id);

  // Render meta pills
  const modeLabels = {
    blindspot: '💣 表达盲区 · 初中词破局',
    template: '🥘 万能模板 · 换料快拼',
    reflex: '⚡ 条件反射 · 3秒接话',
  };
  const tagsHtml = (recipe.tags || []).map((t) => `<span class="tag-chip">#${escapeHtml(t)}</span>`).join('');
  const customBadge = hasCustom ? `<span class="custom-audio-badge">🎵 已绑定真人原声</span>` : '';
  el.stagePillRow.innerHTML = `<span class="mode-tag">${modeLabels[state.mode]}</span>${tagsHtml}${customBadge}`;
  el.stageProgressText.textContent = `第 ${index + 1} / ${total} 道`;

  if (state.mode === 'blindspot') {
    renderBlindspotStage(recipe);
  } else if (state.mode === 'template') {
    renderTemplateStage(recipe);
  } else {
    renderReflexStage(recipe);
  }

  setWaveLevel(0);
  setFeedback('先听一遍地道美音，或者直接点橙色大按钮开口说！（也支持按住空格键）', 'neutral');
}

function renderBlindspotStage(recipe) {
  const youglishUrl = getYouGlishUrl(recipe.en);

  const revealArea = !state.blindspotRevealed
    ? `
      <div class="reveal-curtain">
        <p>🤔 先别在脑子里查大词！心里想 2 秒——美国小学生会怎么说这句？</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="action-chip-btn primary-listen" id="revealBlindspotBtn">
            💡 揭晓地道预制菜
          </button>
          <button type="button" class="action-chip-btn" id="blindspotListenHintBtn">
            🔊 盲听一遍发音提示
          </button>
        </div>
      </div>
    `
    : `
      <div class="answer-box">
        <div class="en-headline-row">
          <h3 class="en-phrase">${escapeHtml(recipe.en)}</h3>
          <div class="en-actions">
            <button type="button" class="action-chip-btn primary-listen" id="playMainPhraseBtn">
              🔊 听美音朗读
            </button>
            <a class="action-chip-btn youglish-btn" id="youglishLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">
              📺 YouGlish 看老外真人
            </a>
          </div>
        </div>

        <div class="insight-grid">
          ${recipe.insight ? `<div class="insight-row">🧠 <strong>画面感秒记：</strong>${escapeHtml(recipe.insight)}</div>` : ''}
          ${recipe.trap ? `<div class="insight-row trap">🚫 <strong>中式避雷针：</strong>${escapeHtml(recipe.trap)}</div>` : ''}
          ${
            recipe.bonusEn
              ? `
            <div class="insight-row bonus">
              <div>✨ <strong>${escapeHtml(recipe.bonusEn)}</strong> — ${escapeHtml(recipe.bonusZh || '延伸表达')}</div>
              <button type="button" class="action-chip-btn" id="playBonusBtn">🔊 听彩蛋</button>
            </div>`
              : ''
          }
          ${
            recipe.dialoguePrompt
              ? `
            <div class="dialogue-mini">
              <div>
                💬 <strong>朋友先说：</strong>“${escapeHtml(recipe.dialoguePrompt)}”
                <div style="color:var(--ink-muted); font-size:0.82rem;">${escapeHtml(recipe.dialoguePromptZh || '')}</div>
              </div>
              <button type="button" class="action-chip-btn" id="playDialogueBtn">🔊 听语境</button>
            </div>`
              : ''
          }
        </div>
      </div>
    `;

  el.stageDynamicArea.innerHTML = `
    <div class="prompt-hero">
      <div class="prompt-kicker">真实生活场景 · 你想脱口而出：</div>
      <h2 class="prompt-zh">“${escapeHtml(recipe.zhPrompt)}”</h2>
      ${recipe.zhSub ? `<p class="prompt-sub">${escapeHtml(recipe.zhSub)}</p>` : ''}
    </div>
    ${revealArea}
  `;

  // Bind stage buttons
  document.getElementById('revealBlindspotBtn')?.addEventListener('click', () => {
    state.blindspotRevealed = true;
    playSoftPop(state.settings.sfxEnabled);
    recordAction('reveal_answer', { chunkId: recipe.id, phrase: recipe.en });
    updateHud();
    renderBlindspotStage(recipe);
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('blindspotListenHintBtn')?.addEventListener('click', () => {
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('playMainPhraseBtn')?.addEventListener('click', () => {
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('playBonusBtn')?.addEventListener('click', () => {
    handleListen(recipe.bonusEn, { recipeId: null });
  });

  document.getElementById('playDialogueBtn')?.addEventListener('click', () => {
    handleListen(recipe.dialoguePrompt, { recipeId: null, randomizeFriend: true });
  });

  document.getElementById('youglishLink')?.addEventListener('click', () => {
    recordAction('youglish_click', { chunkId: recipe.id, phrase: recipe.en });
    updateHud();
  });
}

function renderTemplateStage(recipe) {
  const slots = recipe.slots || [];
  if (!slots.length) return;
  const slotIdx = Math.min(state.templateSlotIdx, slots.length - 1);
  state.templateSlotIdx = slotIdx;
  const activeSlot = slots[slotIdx];
  const doneSet = state.templateDoneSlots[recipe.id] || new Set();
  const isRevealed = state.templateRevealed;

  const frameVisual = escapeHtml(recipe.frame).replace(
    /\[\s*___\s*\]/,
    `<span class="frame-slot-highlight">${escapeHtml(activeSlot.topping)}</span>`
  );

  const frameBannerHtml = !isRevealed
    ? `
      <div class="frame-banner">
        <div class="prompt-kicker">万能底料骨架 · ${escapeHtml(recipe.frameZh || '')}</div>
        <div style="margin: 6px 0 4px;">
          <span class="frame-masked-pill">🙈 万能骨架已遮住 · 先盲听抓出整句结构</span>
        </div>
        <p class="frame-tip">🎧 提示：点击下方「盲听整句美音」，顺便试试在听写区写下你听到的句子吧！</p>
      </div>
    `
    : `
      <div class="frame-banner">
        <div class="prompt-kicker">万能底料骨架 · ${escapeHtml(recipe.frameZh || '')}</div>
        <p class="frame-title">${frameVisual}</p>
        ${recipe.grammarTip ? `<p class="frame-tip">💡 ${escapeHtml(recipe.grammarTip)}</p>` : ''}
      </div>
    `;

  const stepsHtml = slots
    .map((s, i) => {
      const isDone = doneSet.has(i);
      const isActive = i === slotIdx;
      const stepLabel = isDone
        ? s.topping
        : s.zh.length > 10
          ? `${s.zh.slice(0, 10)}…`
          : s.zh;
      return `
        <button type="button" class="conveyor-step${isActive ? ' active' : ''}${isDone ? ' done' : ''}" data-slot-idx="${i}">
          <span>${isDone ? '✅' : isActive ? '🔥' : `${i + 1}.`}</span>
          <span>${escapeHtml(stepLabel)}</span>
        </button>`;
    })
    .join('');

  const youglishUrl = getYouGlishUrl(activeSlot.en);

  const slotBodyHtml = !isRevealed
    ? `
      <div class="reveal-curtain" style="margin-top:10px; max-width:100%;">
        <p>👂 先盲听整句地道美音，或者直接把中文套进上面的万能骨架里开口说！</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="action-chip-btn primary-listen" id="blindListenSlotBtn">
            🔊 盲听整句美音
          </button>
          <button type="button" class="action-chip-btn" id="revealTemplateBtn">
            💡 揭晓配料与整句
          </button>
        </div>
      </div>
    `
    : `
      <div class="en-headline-row" style="margin-bottom:0; margin-top:6px;">
        <h3 class="en-phrase" style="font-size:1.35rem;">${escapeHtml(activeSlot.en)}</h3>
        <div class="en-actions">
          <button type="button" class="action-chip-btn primary-listen" id="playSlotBtn">🔊 听整句美音</button>
          <a class="action-chip-btn youglish-btn" id="youglishSlotLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">
            📺 YouGlish 看真人
          </a>
          <button type="button" class="action-chip-btn" id="hideTemplateBtn">🙈 遮住再盲听</button>
        </div>
      </div>
    `;

  el.stageDynamicArea.innerHTML = `
    ${frameBannerHtml}

    <div class="conveyor-steps" role="list" aria-label="本套模板的配料清单">
      ${stepsHtml}
    </div>

    <div class="answer-box">
      <div class="prompt-kicker">🧾 当前客人点单（配料 ${slotIdx + 1}/${slots.length}）：</div>
      <div style="font-size:1.3rem; font-weight:900; margin-bottom:6px;">“${escapeHtml(activeSlot.zh)}”</div>
      ${slotBodyHtml}
    </div>
  `;

  el.stageDynamicArea.querySelectorAll('.conveyor-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.templateSlotIdx = Number(btn.dataset.slotIdx);
      state.templateRevealed = false;
      clearDictationPad();
      playSoftPop(state.settings.sfxEnabled);
      renderTemplateStage(recipe);
    });
  });

  document.getElementById('blindListenSlotBtn')?.addEventListener('click', () => {
    handleListen(activeSlot.en, { recipeId: recipe.id });
  });

  document.getElementById('revealTemplateBtn')?.addEventListener('click', () => {
    state.templateRevealed = true;
    playSoftPop(state.settings.sfxEnabled);
    recordAction('reveal_answer', { chunkId: recipe.id, phrase: activeSlot.en });
    updateHud();
    renderTemplateStage(recipe);
    handleListen(activeSlot.en, { recipeId: recipe.id });
  });

  document.getElementById('hideTemplateBtn')?.addEventListener('click', () => {
    state.templateRevealed = false;
    playSoftPop(state.settings.sfxEnabled);
    renderTemplateStage(recipe);
  });

  document.getElementById('playSlotBtn')?.addEventListener('click', () => {
    handleListen(activeSlot.en, { recipeId: recipe.id });
  });

  document.getElementById('youglishSlotLink')?.addEventListener('click', () => {
    recordAction('youglish_click', { chunkId: recipe.id, phrase: activeSlot.en });
    updateHud();
  });
}

function renderReflexStage(recipe) {
  const youglishUrl = getYouGlishUrl(recipe.en);
  const initialLetter = (recipe.speakerName || 'F').slice(0, 1).toUpperCase();

  const altsHtml = (recipe.alts || [])
    .map(
      (alt) =>
        `<button type="button" class="alt-pill" data-alt-say="${escapeHtml(alt)}">🔊 ${escapeHtml(alt)}</button>`
    )
    .join('');

  el.stageDynamicArea.innerHTML = `
    <div class="chat-bubble-stage">
      <div class="friend-header">
        <div class="friend-who">
          <span class="friend-avatar" aria-hidden="true">${escapeHtml(initialLetter)}</span>
          <span>你的美国朋友 ${escapeHtml(recipe.speakerName || 'Alex')} 刚跟你说：</span>
        </div>
        <button type="button" class="reflex-start-btn" id="startReflexBtn">
          ▶ 听朋友抛梗（开启 3 秒接话）
        </button>
      </div>

      <p class="friend-line-en">“${escapeHtml(recipe.incomingEn)}”</p>
      <p class="friend-line-zh">${escapeHtml(recipe.incomingZh || '')}</p>

      <div class="countdown-wrap">
        <div class="countdown-bar-track">
          <div class="countdown-bar-fill" id="reflexBarFill" style="transform: scaleX(1);"></div>
        </div>
        <div class="countdown-label">
          <span id="reflexTimerStatus">点击上方绿色按钮，听完立刻张嘴接话！</span>
          <span id="reflexSecondsLeft">3.5s</span>
        </div>
      </div>
    </div>

    <div class="prompt-hero" style="padding: 4px 10px 10px;">
      <div class="prompt-kicker">${escapeHtml(recipe.mood || '⚡ 条件反射接话')}</div>
      <h2 class="prompt-zh" style="font-size:1.38rem;">${escapeHtml(recipe.zhIntent)}</h2>
    </div>

    <div class="answer-box" style="margin-top:8px;">
      ${
        state.reflexHintVisible
          ? `
        <div class="en-headline-row" style="margin-bottom:8px;">
          <h3 class="en-phrase">${escapeHtml(recipe.en)}</h3>
          <div class="en-actions">
            <button type="button" class="action-chip-btn primary-listen" id="playReflexAnsBtn">🔊 听标准接话</button>
            <a class="action-chip-btn youglish-btn" id="youglishReflexLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">
              📺 YouGlish 真人
            </a>
          </div>
        </div>
        ${
          altsHtml
            ? `<div class="alts-row"><span style="font-size:0.8rem; color:var(--ink-muted); font-weight:700;">同款条件反射（点就能听）：</span>${altsHtml}</div>`
            : ''
        }`
          : `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
          <span style="font-size:0.9rem; color:var(--ink-muted); font-weight:700;">🙈 预制菜提示已遮住——先凭条件反射张嘴试试！</span>
          <button type="button" class="action-chip-btn" id="peekReflexBtn">👀 瞄一眼提示词</button>
        </div>`
      }
    </div>
  `;

  document.getElementById('startReflexBtn')?.addEventListener('click', async () => {
    clearReflexTimer();
    const statusEl = document.getElementById('reflexTimerStatus');
    const secEl = document.getElementById('reflexSecondsLeft');
    const fillEl = document.getElementById('reflexBarFill');
    if (statusEl) statusEl.textContent = '🎧 朋友正在说话，准备接话…';
    if (fillEl) fillEl.style.transform = 'scaleX(1)';
    if (secEl) secEl.textContent = '准备中';

    await handleListen(recipe.incomingEn, { recipeId: null, randomizeFriend: true });

    // Start 3.5s visual countdown right after friend finishes talking!
    const totalMs = 3500;
    state.reflexStartedAt = performance.now();
    state.reflexCountdownActive = true;
    let lastWholeSec = 4;

    if (statusEl) statusEl.textContent = '🔥 快！不经大脑立刻开口接话！';

    // Automatically open mic if not already recording so user can just speak immediately!
    if (!state.speakingSession) {
      startSpeaking();
    }

    state.reflexTimerId = setInterval(() => {
      const elapsed = performance.now() - state.reflexStartedAt;
      const remain = Math.max(0, totalMs - elapsed);
      state.reflexRemainingMs = remain;
      const ratio = remain / totalMs;
      if (fillEl) fillEl.style.transform = `scaleX(${ratio.toFixed(3)})`;
      if (secEl) secEl.textContent = `${(remain / 1000).toFixed(1)}s`;

      const wholeSec = Math.ceil(remain / 1000);
      if (wholeSec < lastWholeSec && wholeSec > 0) {
        lastWholeSec = wholeSec;
        playTick(wholeSec <= 1, state.settings.sfxEnabled);
      }

      if (remain <= 0) {
        clearReflexTimer();
        if (statusEl) statusEl.textContent = '⏰ 3秒到啦！看看提示再大声顺一遍，练成肌肉记忆！';
        if (!state.reflexHintVisible) {
          state.reflexHintVisible = true;
          renderReflexStage(recipe);
        }
      }
    }, 80);
  });

  document.getElementById('peekReflexBtn')?.addEventListener('click', () => {
    state.reflexHintVisible = true;
    playSoftPop(state.settings.sfxEnabled);
    renderReflexStage(recipe);
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('playReflexAnsBtn')?.addEventListener('click', () => {
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('youglishReflexLink')?.addEventListener('click', () => {
    recordAction('youglish_click', { chunkId: recipe.id, phrase: recipe.en });
    updateHud();
  });

  el.stageDynamicArea.querySelectorAll('.alt-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleListen(btn.dataset.altSay, { recipeId: null });
    });
  });
}

// =========================================================================
// Speaking Flow & Serving a Dish!
// =========================================================================

function completeDish({ method = 'voice', recognized = '' } = {}) {
  const target = getActiveUtteranceTarget();
  if (!target) return;

  clearReflexTimer();
  state.combo += 1;

  let reactionMs = null;
  if (state.mode === 'reflex' && state.reflexStartedAt) {
    reactionMs = Math.round(performance.now() - state.reflexStartedAt);
    state.reflexStartedAt = null;
  }

  let frameCompleted = false;
  if (state.mode === 'template') {
    if (!state.templateDoneSlots[target.recipeId]) {
      state.templateDoneSlots[target.recipeId] = new Set();
    }
    state.templateDoneSlots[target.recipeId].add(target.slotIdx);
    if (state.templateDoneSlots[target.recipeId].size >= target.totalSlots) {
      frameCompleted = true;
    }
  }

  recordAction('speak_pass', {
    mode: state.mode,
    chunkId: target.recipeId,
    phrase: target.phrase,
    method,
    recognized,
    combo: state.combo,
    reactionMs,
    frameCompleted,
    frameTitle: target.frameTitle,
  });

  playKitchenBell(state.combo, state.settings.sfxEnabled);
  spawnConfetti();
  updateHud();

  // Reveal answer if user nailed blindspot/reflex before peeking!
  if (state.mode === 'blindspot' && !state.blindspotRevealed) {
    state.blindspotRevealed = true;
    const cur = getCurrentRecipe();
    if (cur) renderBlindspotStage(cur.recipe);
  } else if (state.mode === 'reflex' && !state.reflexHintVisible) {
    state.reflexHintVisible = true;
    const cur = getCurrentRecipe();
    if (cur) renderReflexStage(cur.recipe);
  }

  const speedText = reactionMs && reactionMs < 10000 ? ` · ${(reactionMs / 1000).toFixed(1)}秒极速接话！` : '';
  const comboText = state.combo >= 2 ? ` 🔥 ${state.combo}连击！` : '';
  showToast(`🍳 出餐成功！${comboText}${speedText}`, { celebrate: true });

  setFeedback(
    method === 'voice' && recognized
      ? `🎉 完美出餐！听见你说了 “${recognized}”${speedText}${comboText}`
      : `🎉 大声开口就是胜利！“${target.phrase}” 已出餐${comboText}`,
    'success'
  );

  // In Template mode, briefly reveal the served dish then advance to next blind-listen topping!
  if (state.mode === 'template') {
    const cur = getCurrentRecipe();
    if (cur) {
      state.templateRevealed = true;
      renderTemplateStage(cur.recipe);
      if (frameCompleted) {
        showToast('🥘 整套万能模板 4 道配料全部出餐！太丝滑啦！', { celebrate: true, duration: 2800 });
      } else {
        setTimeout(() => {
          const latest = getCurrentRecipe();
          if (state.mode === 'template' && latest && latest.recipe.id === target.recipeId) {
            state.templateSlotIdx = (state.templateSlotIdx + 1) % target.totalSlots;
            state.templateRevealed = false;
            clearDictationPad();
            renderTemplateStage(latest.recipe);
          }
        }, 1200);
      }
    }
  }
}

async function startSpeaking() {
  if (state.speakingSession) {
    state.speakingSession.stop();
    return;
  }

  const target = getActiveUtteranceTarget();
  if (!target) return;

  stopPlayback();
  clearLastRecording();
  clearTimeout(state.autoPassTimer);

  el.micBtn.classList.add('recording');
  el.micBtnIcon.textContent = '⏹️';
  el.micBtnLabel.textContent = '正在听你开口…（说完点我结束）';
  setFeedback('🎙️ 大声说出来吧！不抠完美口音，敢张嘴就超棒！', 'neutral');

  let matchedDuringInterim = false;

  const session = new SpeakingSession({
    onVolume: (level) => setWaveLevel(level),
    onInterim: (text) => {
      if (!text) return;
      setFeedback(`🎙️ 实时听到：“${text}”`, 'neutral');
      if (!matchedDuringInterim) {
        const res = evaluateSpokenMatch(text, target.phrase, target.keywords, target.alts);
        if (res.matched) {
          matchedDuringInterim = true;
          clearTimeout(state.autoPassTimer);
          // Give a brief 350ms grace pause so the end of the phrase finishes cleanly
          state.autoPassTimer = setTimeout(() => {
            if (state.speakingSession === session) {
              session.stop();
            }
          }, 380);
        }
      }
    },
    onError: (msg) => {
      state.speakingSession = null;
      resetMicButton();
      setWaveLevel(0);
      setFeedback(msg, 'warn');
    },
    onFinish: ({ recognized, durationMs, voicedMs, recordingUrl, sttError }) => {
      state.speakingSession = null;
      clearTimeout(state.autoPassTimer);
      resetMicButton();
      setWaveLevel(0);

      if (recordingUrl) {
        state.lastRecordingUrl = recordingUrl;
        el.playbackSelfBtn.hidden = false;
      }

      recordAction('speak_attempt', {
        chunkId: target.recipeId,
        phrase: target.phrase,
        recognized,
        durationMs,
        voicedMs,
      });
      updateHud();

      const evalRes = evaluateSpokenMatch(recognized, target.phrase, target.keywords, target.alts);
      if (evalRes.matched) {
        completeDish({ method: 'voice', recognized });
        return;
      }

      if (voicedMs >= 420 && (!recognized || sttError)) {
        setFeedback(
          `👏 麦克风清楚听见你大声开口了（${(voicedMs / 1000).toFixed(1)}秒）！识别小哥有点耳背，听下回放或直接点绿色「我刚大声说完了」出餐吧！`,
          'encourage'
        );
      } else if (recognized) {
        setFeedback(
          `💪 听见你说了 “${recognized}”！再听一遍原声顺一下，或者觉得自己说对了直接点右侧绿色出餐~`,
          'encourage'
        );
      } else {
        setFeedback(
          '🤏 刚才声音有点轻哦，凑近一点再大声试一次，或者点「我刚大声说完了」直接打卡！',
          'encourage'
        );
      }
    },
  });

  state.speakingSession = session;
  const started = await session.start(7500);
  if (!started) {
    state.speakingSession = null;
    resetMicButton();
  }
}

function resetMicButton() {
  el.micBtn.classList.remove('recording');
  el.micBtnIcon.textContent = '🎙️';
  el.micBtnLabel.textContent = '点击开口说（说完再点结束）';
}

// =========================================================================
// Card Navigation
// =========================================================================

function switchMode(newMode) {
  if (state.speakingSession) state.speakingSession.stop();
  state.mode = newMode;
  state.blindspotRevealed = false;
  state.templateRevealed = false;
  state.reflexHintVisible = false;
  state.templateSlotIdx = 0;
  playSoftPop(state.settings.sfxEnabled);
  renderStage();
}

function stepCard(delta) {
  if (state.speakingSession) state.speakingSession.stop();
  const list = getRecipesByMode(state.mode);
  if (!list.length) return;
  state.indices[state.mode] = (state.indices[state.mode] + delta + list.length) % list.length;
  state.blindspotRevealed = false;
  state.templateRevealed = false;
  state.reflexHintVisible = false;
  state.templateSlotIdx = 0;
  playSoftPop(state.settings.sfxEnabled);
  renderStage();
}

function randomCard() {
  if (state.speakingSession) state.speakingSession.stop();
  const list = getRecipesByMode(state.mode);
  if (list.length <= 1) return;
  let nextIdx = state.indices[state.mode];
  while (nextIdx === state.indices[state.mode]) {
    nextIdx = Math.floor(Math.random() * list.length);
  }
  state.indices[state.mode] = nextIdx;
  state.blindspotRevealed = false;
  state.templateRevealed = false;
  state.reflexHintVisible = false;
  state.templateSlotIdx = 0;
  playSoftPop(state.settings.sfxEnabled);
  renderStage();
}

// =========================================================================
// Modal 1: Daily Report & Evidence-Based Praise Machine
// =========================================================================

function renderReportDialog(dateKey = state.reportSelectedDate, praiseStyle = state.reportPraiseStyle) {
  state.reportSelectedDate = dateKey;
  state.reportPraiseStyle = praiseStyle;

  const summary = getDailySummary(dateKey);
  const week = getLast7DaysActivity();
  const rank = getChefRank(summary);
  const badges = computeDailyBadges(summary);
  const praise = generateDetailedPraise(summary, praiseStyle);
  const mins = Math.max(summary.totalActions > 0 ? 1 : 0, Math.round(summary.activeSeconds / 60));

  const weekHtml = week
    .map((d) => {
      const pct = Math.min(100, Math.round((d.totalActions / 20) * 100));
      return `
        <button type="button" class="day-pill${d.dateKey === dateKey ? ' active' : ''}" data-day-key="${d.dateKey}">
          <span>${escapeHtml(d.label)}</span>
          <div class="day-bar-mini"><span style="width:${pct}%;"></span></div>
          <span style="font-size:0.72rem; color:var(--ink-muted);">${d.dishesServed}道</span>
        </button>`;
    })
    .join('');

  const praiseParagraphsHtml = praise.paragraphs.map((p) => `<p>${renderBoldMarkdown(p)}</p>`).join('');

  const badgesHtml = badges.length
    ? badges
        .map(
          (b) => `
        <div class="badge-card">
          <span style="font-size:1.35rem;" aria-hidden="true">${b.icon}</span>
          <div>
            <strong>${escapeHtml(b.name)}</strong>
            <span>${escapeHtml(b.desc)}</span>
          </div>
        </div>`
        )
        .join('')
    : `<p style="font-size:0.86rem; color:var(--ink-muted); margin:0;">今天还没解锁勋章，去随便开口出 1 道菜立刻亮灯！</p>`;

  const timelineHtml = summary.recentEvents.length
    ? summary.recentEvents
        .map((ev) => {
          const item = describeEvent(ev);
          return `<li><span class="timeline-time">${item.time}</span><span>${item.icon} ${escapeHtml(item.text)}</span></li>`;
        })
        .join('')
    : `<li><span>今天还没有操作记录，等你来开第一把火！</span></li>`;

  el.reportDialogBody.innerHTML = `
    <div class="rank-banner">
      <div>${rank.emoji} ${dateKey === getLocalDateKey() ? '今日' : dateKey}称号：<strong>${escapeHtml(rank.title)}</strong></div>
      <div>🔥 连续 <strong>${summary.streakDays} 天</strong> · 动作 <strong>${summary.totalActions} 次</strong></div>
    </div>

    <div class="praise-card style-${praise.style}">
      <div class="praise-top">
        <div class="praise-speaker">
          <div class="praise-avatar" aria-hidden="true">${praise.avatar}</div>
          <div>
            <div style="font-weight:900; font-size:1rem;">${escapeHtml(praise.speaker)}</div>
            <span class="praise-badge">${escapeHtml(praise.badge)}</span>
          </div>
        </div>
        <div class="praise-controls">
          <button type="button" class="mini-toggle" data-praise-style="random" aria-pressed="${praiseStyle === 'random'}">🎲 随机</button>
          <button type="button" class="mini-toggle" data-praise-style="warm" aria-pressed="${praiseStyle === 'warm'}">🌸 温柔</button>
          <button type="button" class="mini-toggle" data-praise-style="funny" aria-pressed="${praiseStyle === 'funny'}">🎉 彩虹屁</button>
          <button type="button" class="action-chip-btn primary-listen" id="rerollPraiseBtn">✨ 再夸我一遍</button>
        </div>
      </div>
      <h2 class="praise-headline">${escapeHtml(praise.headline)}</h2>
      <div class="praise-paragraphs">${praiseParagraphsHtml}</div>
    </div>

    <div class="stats-grid">
      <div class="stat-box">
        <div class="stat-num">${summary.dishesServed}</div>
        <div class="stat-label">🍳 出餐道数</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${Math.max(summary.speakAttempts, summary.dishesServed)}</div>
        <div class="stat-label">🎙️ 开口次数</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${summary.listenCount}</div>
        <div class="stat-label">🎧 点听原声</div>
      </div>
      <div class="stat-box">
        <div class="stat-num">${summary.maxCombo > 0 ? `x${summary.maxCombo}` : `${mins}分`}</div>
        <div class="stat-label">${summary.maxCombo > 0 ? `🔥 最高连击 · ${mins}分钟` : '⏱️ 专注时长'}</div>
      </div>
    </div>

    <h3 style="margin:0 0 8px; font-size:0.94rem; font-weight:900;">📅 最近 7 天打卡（点日期切回看）</h3>
    <div class="week-strip" aria-label="最近7天练习日历">${weekHtml}</div>

    <h3 style="margin:0 0 10px; font-size:0.96rem; font-weight:900;">🏅 当日解锁限定勋章</h3>
    <div class="badges-grid">${badgesHtml}</div>

    <details class="timeline-details">
      <summary>📜 查看 ${dateKey} 全部自动记录的操作明细（${summary.recentEvents.length} 条）</summary>
      <ul class="timeline-list">${timelineHtml}</ul>
    </details>

    <div style="margin-top:16px; display:flex; justify-content:center;">
      <button type="button" class="hud-btn hud-btn-diary" id="reportToDiaryBtn" style="width:100%; justify-content:center;">
        📔 顺手去写一笔今日小日记
      </button>
    </div>
  `;

  el.reportDialogBody.querySelectorAll('.day-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSoftPop(state.settings.sfxEnabled);
      renderReportDialog(btn.dataset.dayKey, state.reportPraiseStyle);
    });
  });

  el.reportDialogBody.querySelectorAll('[data-praise-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSoftPop(state.settings.sfxEnabled);
      renderReportDialog(state.reportSelectedDate, btn.dataset.praiseStyle);
    });
  });

  document.getElementById('rerollPraiseBtn')?.addEventListener('click', () => {
    playSoftPop(state.settings.sfxEnabled);
    recordAction('reroll_praise', {});
    renderReportDialog(state.reportSelectedDate, state.reportPraiseStyle);
  });

  document.getElementById('reportToDiaryBtn')?.addEventListener('click', () => {
    el.reportDialog.close();
    openDiaryForDate(state.reportSelectedDate);
  });
}

// =========================================================================
// Modal 3: Cozy Daily Diary
// =========================================================================

function syncDiaryMoodButtons() {
  el.diaryMoodBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mood === state.diaryMood));
  });
}

function updateDiaryCharCount() {
  const len = (el.diaryTextarea.value || '').trim().length;
  el.diaryCharCount.textContent = `${len} 字 · 保存在本设备（导出备份也会包含日记）`;
}

function renderDiaryChunkChips() {
  const todaySummary = getDailySummary(getLocalDateKey());
  const practiced = Object.keys(todaySummary.phraseTally || {}).slice(0, 4);
  const fallback = ["That's such a turn-off.", "I'm having a hard time ", 'I ended up ', 'Count me in!', 'Tell me about it!'];
  const chips = practiced.length ? practiced : fallback;

  el.diaryChunkChips.innerHTML = chips
    .map((text) => `<button type="button" class="diary-chunk-chip" data-insert="${escapeHtml(text)}">+ ${escapeHtml(text)}</button>`)
    .join('');

  el.diaryChunkChips.querySelectorAll('.diary-chunk-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const snippet = btn.dataset.insert || '';
      const area = el.diaryTextarea;
      const start = area.selectionStart ?? area.value.length;
      const end = area.selectionEnd ?? area.value.length;
      const before = area.value.slice(0, start);
      const after = area.value.slice(end);
      const padBefore = before && !/\s$/.test(before) ? ' ' : '';
      const padAfter = after && !/^\s/.test(after) ? ' ' : '';
      area.value = `${before}${padBefore}${snippet}${padAfter}${after}`;
      const nextPos = (before + padBefore + snippet).length;
      area.focus();
      area.setSelectionRange(nextPos, nextPos);
      updateDiaryCharCount();
      playSoftPop(state.settings.sfxEnabled);
    });
  });
}

function renderDiaryArchive() {
  const keys = Object.keys(state.diaries || {}).sort().reverse();
  if (!keys.length) {
    el.diaryArchiveList.innerHTML = `<p class="field-hint" style="margin:0;">还没有写过日记哦，今天来记下第一篇吧！</p>`;
    return;
  }

  el.diaryArchiveList.innerHTML = keys
    .map((dateKey) => {
      const entry = state.diaries[dateKey];
      return `
        <button type="button" class="diary-archive-card${dateKey === state.diarySelectedDate ? ' active' : ''}" data-diary-date="${escapeHtml(dateKey)}">
          <div class="diary-archive-head">
            <span>📅 ${escapeHtml(dateKey)} · ${escapeHtml(entry.mood || '😊 开心')}</span>
            <span>${(entry.text || '').trim().length} 字</span>
          </div>
          <div class="diary-archive-preview">${escapeHtml(entry.text || '')}</div>
        </button>`;
    })
    .join('');

  el.diaryArchiveList.querySelectorAll('.diary-archive-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      loadDiaryIntoEditor(btn.dataset.diaryDate);
      playSoftPop(state.settings.sfxEnabled);
    });
  });
}

function loadDiaryIntoEditor(dateKey) {
  state.diarySelectedDate = dateKey || getLocalDateKey();
  el.diaryDateInput.value = state.diarySelectedDate;
  const entry = state.diaries[state.diarySelectedDate];
  if (entry) {
    state.diaryMood = entry.mood || '😊 开心';
    el.diaryTextarea.value = entry.text || '';
    el.diaryDeleteBtn.hidden = false;
  } else {
    state.diaryMood = '😊 开心';
    el.diaryTextarea.value = '';
    el.diaryDeleteBtn.hidden = true;
  }
  syncDiaryMoodButtons();
  updateDiaryCharCount();
  renderDiaryArchive();
}

function openDiaryForDate(dateKey = getLocalDateKey()) {
  state.diaries = loadDiaries();
  renderDiaryChunkChips();
  loadDiaryIntoEditor(dateKey);
  el.diaryDialog.showModal();
}

// =========================================================================
// Modal 2: Private Recipe Manager + Custom Human Audio Upload
// =========================================================================

function syncFormCategoryFields() {
  const cat = el.recipeCategory.value;
  const isTemplate = cat === 'template';
  el.simpleRecipeFields.hidden = isTemplate;
  el.templateRecipeFields.hidden = !isTemplate;

  el.recipeZh.required = !isTemplate;
  el.recipeEn.required = !isTemplate;
  el.tplFrame.required = isTemplate;
  el.tplSlots.required = isTemplate;

  if (cat === 'blindspot') {
    el.labelRecipeZh.textContent = '接地气中文表达（你想说的感觉）';
    el.hintRecipeZh.textContent = '比如：这也太下头了吧！';
    el.labelExtra1.textContent = '画面感秒记拆解（选填）';
    el.labelExtra2.textContent = '反义/延伸彩蛋英文（选填）';
  } else if (cat === 'reflex') {
    el.labelRecipeZh.textContent = '接话情绪/意图中文说明';
    el.hintRecipeZh.textContent = '比如：脱口而出表达“不会吧！真的假的？！”';
    el.labelExtra1.textContent = '朋友先说的一句英文抛梗（选填）';
    el.labelExtra2.textContent = '其他同款接话表达（选填，用 / 隔开）';
  }
}

function openRecipeFormForEdit(recipe = null) {
  el.recipeForm.reset();
  el.recipeForm.hidden = false;
  el.editRecipeId.value = recipe ? recipe.id : '';
  el.recipeCategory.value = recipe ? recipe.category : state.mode;
  syncFormCategoryFields();

  if (recipe) {
    if (recipe.category === 'template') {
      el.tplFrame.value = recipe.frame || '';
      el.tplFrameZh.value = recipe.frameZh || '';
      el.tplSlots.value = (recipe.slots || []).map((s) => `${s.zh} | ${s.topping} | ${s.en}`).join('\n');
    } else if (recipe.category === 'blindspot') {
      el.recipeZh.value = recipe.zhPrompt || '';
      el.recipeEn.value = recipe.en || '';
      el.recipeExtra1.value = recipe.insight || '';
      el.recipeExtra2.value = recipe.bonusEn || '';
    } else {
      el.recipeZh.value = recipe.zhIntent || '';
      el.recipeEn.value = recipe.en || '';
      el.recipeExtra1.value = recipe.incomingEn || '';
      el.recipeExtra2.value = (recipe.alts || []).join(' / ');
    }
  }

  el.recipeForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderRecipeManagerList() {
  const filter = el.recipeFilterSelect.value;
  const list = filter === 'all' ? state.recipes : state.recipes.filter((r) => r.category === filter);

  const catTag = {
    blindspot: '💣 盲区',
    template: '🥘 模板',
    reflex: '⚡ 快反',
  };

  el.recipeList.innerHTML = list
    .map((r) => {
      const hasAudio = state.customAudioIds.has(r.id);
      const titleEn = r.category === 'template' ? r.frame : r.en;
      const titleZh =
        r.category === 'template'
          ? `${r.frameZh || ''}（${(r.slots || []).length} 个配料）`
          : r.category === 'blindspot'
            ? r.zhPrompt
            : r.zhIntent;
      const previewPhrase = r.category === 'template' ? r.slots?.[0]?.en || r.frame : r.en;

      return `
        <div class="recipe-item" data-id="${escapeHtml(r.id)}">
          <div class="recipe-item-main">
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:3px;">
              <span class="tag-chip">${catTag[r.category]}</span>
              ${hasAudio ? '<span class="custom-audio-badge">🎵 私人真人原声</span>' : ''}
            </div>
            <div class="recipe-item-en">${escapeHtml(titleEn)}</div>
            <div class="recipe-item-zh">${escapeHtml(titleZh)}</div>
          </div>
          <div class="recipe-item-actions">
            <button type="button" class="action-chip-btn" data-act="play" data-phrase="${escapeHtml(previewPhrase)}" data-id="${escapeHtml(r.id)}">🔊 试听</button>
            <label class="file-label-btn" title="给这道菜绑定本地真人音频">
              🎵 ${hasAudio ? '换原声' : '传原声'}
              <input type="file" accept="audio/*" data-act="upload-audio" data-id="${escapeHtml(r.id)}" data-phrase="${escapeHtml(titleEn)}" />
            </label>
            ${
              hasAudio
                ? `<button type="button" class="action-chip-btn" data-act="clear-audio" data-id="${escapeHtml(r.id)}" title="移除自定义音频，改回 Edge 自然美音">🔇 删原声</button>`
                : ''
            }
            <button type="button" class="action-chip-btn" data-act="edit" data-id="${escapeHtml(r.id)}">✏️ 编辑</button>
            <button type="button" class="action-chip-btn" data-act="delete" data-id="${escapeHtml(r.id)}">🗑️</button>
          </div>
        </div>
      `;
    })
    .join('');

  el.recipeList.querySelectorAll('[data-act="play"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleListen(btn.dataset.phrase, { recipeId: btn.dataset.id });
    });
  });

  el.recipeList.querySelectorAll('[data-act="upload-audio"]').forEach((input) => {
    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if (!file) return;
      await saveCustomAudio(input.dataset.id, file, file.name);
      state.customAudioIds = await listCustomAudioIds();
      recordAction('upload_audio', { chunkId: input.dataset.id, phrase: input.dataset.phrase });
      updateHud();
      renderRecipeManagerList();
      renderStage();
      showToast(`🎵 已绑定真人原声：${file.name}`, { celebrate: true });
    });
  });

  el.recipeList.querySelectorAll('[data-act="clear-audio"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await deleteCustomAudio(btn.dataset.id);
      state.customAudioIds = await listCustomAudioIds();
      renderRecipeManagerList();
      renderStage();
      showToast('已恢复为 Edge 自然美音朗读');
    });
  });

  el.recipeList.querySelectorAll('[data-act="edit"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = state.recipes.find((x) => x.id === btn.dataset.id);
      if (found) openRecipeFormForEdit(found);
    });
  });

  el.recipeList.querySelectorAll('[data-act="delete"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = state.recipes.find((x) => x.id === btn.dataset.id);
      if (!target) return;
      if (!window.confirm(`确定要从菜单里删除「${target.en || target.frame}」吗？`)) return;
      state.recipes = state.recipes.filter((x) => x.id !== btn.dataset.id);
      saveRecipes(state.recipes);
      await deleteCustomAudio(btn.dataset.id);
      state.customAudioIds = await listCustomAudioIds();
      scheduleServerBackup();
      updateHud();
      renderRecipeManagerList();
      renderStage();
      showToast('已从私房菜谱移除');
    });
  });
}

// =========================================================================
// Modern Web Guidance: Dialog Light-Dismiss Fallback & Accessible Form ARIA
// =========================================================================

function installDialogLightDismissFallback() {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

function installAccessibleFormAriaSync(form) {
  const linkError = (input, shown) => {
    const errorId = input.dataset.error;
    if (!errorId) return;
    const ids = (input.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' '));
    else input.removeAttribute('aria-describedby');
  };

  const syncAria = (input) => {
    if (!input.matches?.('input, select, textarea')) return;
    const invalid = input.matches(':user-invalid');
    input.setAttribute('aria-invalid', invalid ? 'true' : 'false');
    linkError(input, invalid);
  };

  form.querySelectorAll('input, select, textarea').forEach((input) => input.setAttribute('aria-invalid', 'false'));
  form.addEventListener('blur', (e) => syncAria(e.target), true);
  form.addEventListener('input', (e) => syncAria(e.target));
  form.addEventListener('invalid', (e) => syncAria(e.target), true);
}

// =========================================================================
// Event Binding & Boot
// =========================================================================

function bindEvents() {
  // Window tabs
  el.windowTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchMode(tab.dataset.mode));
  });

  // Optional Dictation Pad (all 3 windows)
  el.dictationCheckBtn.addEventListener('click', checkDictation);
  el.dictationClearBtn.addEventListener('click', () => {
    clearDictationPad();
    el.dictationInput.focus();
  });
  el.dictationReplayBtn.addEventListener('click', () => {
    const target = getActiveUtteranceTarget();
    if (target) handleListen(target.phrase, { recipeId: target.recipeId });
  });
  el.dictationInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkDictation();
    }
  });

  // Speaking console
  el.micBtn.addEventListener('click', startSpeaking);

  el.manualPassBtn.addEventListener('click', () => {
    if (state.speakingSession) state.speakingSession.stop();
    completeDish({ method: 'manual' });
  });

  el.playbackSelfBtn.addEventListener('click', () => {
    if (!state.lastRecordingUrl) return;
    stopPlayback();
    const audio = new Audio(state.lastRecordingUrl);
    audio.play().catch(() => {});
    const target = getActiveUtteranceTarget();
    recordAction('playback_self', { chunkId: target?.recipeId, phrase: target?.phrase });
    updateHud();
    showToast('🔁 正在回放你刚才说的英文！');
  });

  el.prevCardBtn.addEventListener('click', () => stepCard(-1));
  el.nextCardBtn.addEventListener('click', () => stepCard(1));
  el.randomCardBtn.addEventListener('click', randomCard);

  // Spacebar shortcut to toggle mic when not typing in form/dialog
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.repeat) return;
    if (el.reportDialog.open || el.recipeDialog.open || el.diaryDialog.open) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') return;
    e.preventDefault();
    startSpeaking();
  });

  // Voice & Speed & SFX controls
  el.voiceSelect.addEventListener('change', () => {
    state.settings.voiceName = el.voiceSelect.value;
    saveSettings(state.settings);
    scheduleServerBackup();
    const target = getActiveUtteranceTarget();
    if (target) handleListen(target.phrase, { recipeId: null, silentLog: true });
  });

  el.speedToggleBtn.addEventListener('click', () => {
    state.settings.speechRate = state.settings.speechRate < 0.9 ? 0.96 : 0.82;
    saveSettings(state.settings);
    syncToolbarToggles();
    scheduleServerBackup();
  });

  el.sfxToggleBtn.addEventListener('click', () => {
    state.settings.sfxEnabled = state.settings.sfxEnabled === false;
    saveSettings(state.settings);
    syncToolbarToggles();
    if (state.settings.sfxEnabled) playSoftPop(true);
    scheduleServerBackup();
  });

  // Report Dialog
  el.openReportBtn.addEventListener('click', () => {
    recordAction('view_report', {});
    renderReportDialog(getLocalDateKey(), state.settings.praiseStyle || 'random');
    el.reportDialog.showModal();
  });

  // Diary Dialog
  el.openDiaryBtn.addEventListener('click', () => {
    openDiaryForDate(getLocalDateKey());
  });

  el.diaryDateInput.addEventListener('change', () => {
    if (el.diaryDateInput.value) {
      loadDiaryIntoEditor(el.diaryDateInput.value);
    }
  });

  el.diaryMoodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.diaryMood = btn.dataset.mood;
      syncDiaryMoodButtons();
      playSoftPop(state.settings.sfxEnabled);
    });
  });

  el.diaryTextarea.addEventListener('input', updateDiaryCharCount);

  el.diarySaveBtn.addEventListener('click', () => {
    const text = (el.diaryTextarea.value || '').trim();
    const dateKey = el.diaryDateInput.value || getLocalDateKey();
    if (!text) {
      showToast('先随便写两句心情或英文再保存吧~');
      el.diaryTextarea.focus();
      return;
    }
    state.diaries[dateKey] = {
      text,
      mood: state.diaryMood,
      updatedAt: Date.now(),
    };
    saveDiaries(state.diaries);
    recordAction('diary_write', { mood: state.diaryMood, chars: text.length });
    scheduleServerBackup();
    updateHud();
    el.diaryDeleteBtn.hidden = false;
    renderDiaryArchive();
    playKitchenBell(1, state.settings.sfxEnabled);
    showToast(`📔 ${dateKey} 的日记已保存！`, { celebrate: true });
  });

  el.diaryDeleteBtn.addEventListener('click', () => {
    const dateKey = state.diarySelectedDate;
    if (!state.diaries[dateKey]) return;
    if (!window.confirm(`确定删除 ${dateKey} 这篇日记吗？`)) return;
    delete state.diaries[dateKey];
    saveDiaries(state.diaries);
    scheduleServerBackup();
    loadDiaryIntoEditor(dateKey);
    showToast('已删除该篇日记');
  });

  // Recipe Manager Dialog
  el.openRecipeBtn.addEventListener('click', () => {
    el.recipeForm.hidden = true;
    renderRecipeManagerList();
    el.recipeDialog.showModal();
  });

  el.toggleAddFormBtn.addEventListener('click', () => {
    if (!el.recipeForm.hidden && !el.editRecipeId.value) {
      el.recipeForm.hidden = true;
    } else {
      openRecipeFormForEdit(null);
    }
  });

  el.cancelFormBtn.addEventListener('click', () => {
    el.recipeForm.hidden = true;
  });

  el.recipeCategory.addEventListener('change', syncFormCategoryFields);
  el.recipeFilterSelect.addEventListener('change', renderRecipeManagerList);

  el.recipeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    syncFormCategoryFields();
    if (!el.recipeForm.reportValidity()) return;

    const cat = el.recipeCategory.value;
    const editId = el.editRecipeId.value.trim();
    const existing = editId ? state.recipes.find((r) => r.id === editId) : null;
    const id = existing ? existing.id : `custom-${cat}-${Date.now()}`;

    let newRecipe;
    if (cat === 'template') {
      const frame = el.tplFrame.value.trim();
      const frameZh = el.tplFrameZh.value.trim() || '自定义万能模板';
      const lines = el.tplSlots.value
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      const slots = lines
        .map((line) => {
          const parts = line.split('|').map((p) => p.trim());
          if (parts.length >= 3) {
            return { zh: parts[0], topping: parts[1], en: parts[2], keywords: extractKeywords(parts[2]) };
          }
          if (parts.length === 2) {
            const en = frame.includes('[ ___ ]') ? frame.replace('[ ___ ]', parts[1]) : `${frame} ${parts[1]}`;
            return { zh: parts[0], topping: parts[1], en, keywords: extractKeywords(en) };
          }
          return null;
        })
        .filter(Boolean);

      if (!slots.length) {
        showToast('请按「中文 | 配料 | 完整英文句」格式至少写一行哦~');
        return;
      }

      newRecipe = {
        id,
        category: 'template',
        frame,
        frameZh,
        grammarTip: existing?.grammarTip || '你的私房万能底料，换配料连说三遍直接焊死！',
        tags: existing?.tags || ['私房菜'],
        slots,
      };
    } else if (cat === 'blindspot') {
      const en = el.recipeEn.value.trim();
      newRecipe = {
        id,
        category: 'blindspot',
        zhPrompt: el.recipeZh.value.trim(),
        zhSub: existing?.zhSub || '',
        trap: existing?.trap || '',
        en,
        insight: el.recipeExtra1.value.trim(),
        bonusEn: el.recipeExtra2.value.trim(),
        bonusZh: el.recipeExtra2.value.trim() ? '延伸表达' : '',
        dialoguePrompt: existing?.dialoguePrompt || '',
        dialoguePromptZh: existing?.dialoguePromptZh || '',
        keywords: extractKeywords(en),
        tags: existing?.tags || ['私房菜'],
      };
    } else {
      const en = el.recipeEn.value.trim();
      const alts = el.recipeExtra2.value
        .split('/')
        .map((s) => s.trim())
        .filter(Boolean);
      newRecipe = {
        id,
        category: 'reflex',
        mood: existing?.mood || '⚡ 私房快反',
        speakerName: existing?.speakerName || 'Alex',
        incomingEn: el.recipeExtra1.value.trim() || 'Guess what just happened to me today!',
        incomingZh: existing?.incomingZh || '（点击上方听朋友抛梗）',
        zhIntent: el.recipeZh.value.trim(),
        en,
        alts,
        keywords: extractKeywords([en, ...alts].join(' ')),
        tags: existing?.tags || ['私房菜'],
      };
    }

    if (existing) {
      const idx = state.recipes.findIndex((r) => r.id === id);
      state.recipes[idx] = newRecipe;
      recordAction('edit_chunk', { chunkId: id, phrase: newRecipe.en || newRecipe.frame });
    } else {
      state.recipes.unshift(newRecipe);
      recordAction('add_chunk', { chunkId: id, phrase: newRecipe.en || newRecipe.frame });
    }

    const audioFile = el.recipeAudioFile.files?.[0];
    if (audioFile) {
      await saveCustomAudio(id, audioFile, audioFile.name);
      state.customAudioIds = await listCustomAudioIds();
      recordAction('upload_audio', { chunkId: id, phrase: newRecipe.en || newRecipe.frame });
    }

    saveRecipes(state.recipes);
    scheduleServerBackup();
    el.recipeForm.hidden = true;
    updateHud();
    renderRecipeManagerList();
    renderStage();
    showToast(existing ? '✏️ 菜谱已更新！' : '➕ 新菜谱已加入厨房菜单！', { celebrate: true });
  });

  // Export / Import / Reset
  el.exportDataBtn.addEventListener('click', () => {
    const json = exportAllDataJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chunk-kitchen-backup-${getLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 已导出全部学习记录与私房菜谱！');
  });

  el.importDataInput.addEventListener('change', async () => {
    const file = el.importDataInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importAllDataJson(text);
      state.recipes = loadRecipes();
      state.settings = loadSettings();
      syncToolbarToggles();
      updateHud();
      renderRecipeManagerList();
      renderStage();
      showToast('📂 备份已成功导入恢复！', { celebrate: true });
    } catch {
      showToast('❌ 导入失败，请确认选择的是正确的 JSON 备份文件');
    } finally {
      el.importDataInput.value = '';
    }
  });

  el.resetDefaultBtn.addEventListener('click', () => {
    if (!window.confirm('确定恢复初始 18 组美国日常精选菜单吗？（你的每日统计记录会保留）')) return;
    state.recipes = structuredClone(DEFAULT_RECIPES);
    saveRecipes(state.recipes);
    scheduleServerBackup();
    updateHud();
    renderRecipeManagerList();
    renderStage();
    showToast('🔄 已恢复初始精选菜单');
  });

  installDialogLightDismissFallback();
  installAccessibleFormAriaSync(el.recipeForm);
}

async function boot() {
  await tryHydrateFromServerBackup();
  state.recipes = loadRecipes();
  state.settings = loadSettings();
  state.diaries = loadDiaries();
  state.customAudioIds = await listCustomAudioIds();

  initVoices(populateVoiceSelect);
  syncToolbarToggles();
  bindEvents();

  startActiveTimeTracker();
  recordAction('session_open', {});

  updateHud();
  renderStage();
}

boot();
})();
