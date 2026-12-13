(function () {
'use strict';

// ===== data.js =====
// Curated starter menu: Everyday American English ("American kid / chatting with friends" level)
// Clean, emoji-free, scannable data organized by the 3 core lexical chunk categories.

const STORAGE_KEYS = {
  RECIPES: 'chunk_kitchen_recipes_v1',
  LOGS: 'chunk_kitchen_logs_v1',
  SETTINGS: 'chunk_kitchen_settings_v1',
  DIARIES: 'chunk_kitchen_diaries_v1',
};

const DEFAULT_RECIPES = [
  // =========================================================================
  // 1. 表达盲区型 (blindspot)
  // =========================================================================
  {
    id: 'bs-turn-off',
    category: 'blindspot',
    zhPrompt: '这也太下头了吧',
    zhSub: '对方做了让你瞬间没兴致的事',
    trap: 'It makes my head down / I suddenly lose interest',
    en: "That's such a turn-off.",
    bonusEn: "That's a real turn-on.",
    bonusZh: '反义：太让我心动 / 上头',
    insight: 'turn off = 关电器开关，心门啪一下断电了',
    dialoguePrompt: 'He was super rude to the waiter on our first date.',
    dialoguePromptZh: '他第一次约会就对服务员特别没礼貌。',
    keywords: ['turn', 'off'],
    tags: ['吐槽', '情绪'],
  },
  {
    id: 'bs-count-me-in',
    category: 'blindspot',
    zhPrompt: '算我一个',
    zhSub: '朋友约饭、拼单或聚会，立刻入局',
    trap: 'Add me one / Calculate me inside',
    en: 'Count me in!',
    bonusEn: 'Count me out.',
    bonusZh: '反义：算了，别算我',
    insight: 'count（数数）+ in（在局里），数人头把我算上',
    dialoguePrompt: "We're grabbing tacos after work. Wanna join?",
    dialoguePromptZh: '下班去吃塔可，你要来吗？',
    keywords: ['count', 'me', 'in'],
    tags: ['约饭', '高频'],
  },
  {
    id: 'bs-make-do',
    category: 'blindspot',
    zhPrompt: '先凑合着用吧',
    zhSub: '东西不完美，懒得折腾将就一下',
    trap: 'I will use it roughly / Just manage it barely',
    en: "I'll just make do with it.",
    bonusEn: "We'll make do.",
    bonusZh: '简短版：咱先将就着',
    insight: 'make + do，让它勉强能干活就行',
    dialoguePrompt: "Sorry, we're out of milk for your coffee.",
    dialoguePromptZh: '不好意思，咖啡牛奶用完了。',
    keywords: ['make', 'do'],
    tags: ['日常', '佛系'],
  },
  {
    id: 'bs-give-me-a-break',
    category: 'blindspot',
    zhPrompt: '得了吧 / 饶了我吧',
    zhSub: '朋友吹牛找借口，或者遇到离谱事',
    trap: "Don't fool me / Please forgive me",
    en: 'Give me a break!',
    bonusEn: 'Cut me some slack.',
    bonusZh: '延伸：放我一马 / 别太苛刻',
    insight: 'break = 课间休息，求你给我喘口气',
    dialoguePrompt: "I swear I'm starting my diet tomorrow for real!",
    dialoguePromptZh: '我发誓明天真的开始减肥。',
    keywords: ['give', 'me', 'break'],
    tags: ['吐槽', '损友'],
  },
  {
    id: 'bs-keep-to-yourself',
    category: 'blindspot',
    zhPrompt: '别往外说 / 烂在肚子里',
    zhSub: '分享秘密或提醒别人管住嘴',
    trap: "Don't tell other people about this thing",
    en: 'Keep it to yourself.',
    bonusEn: "Don't let it slip.",
    bonusZh: '延伸：别说漏嘴了',
    insight: 'keep（留着）+ to yourself（只给自己）',
    dialoguePrompt: "I'm gonna tell you a huge secret, okay?",
    dialoguePromptZh: '跟你说个大秘密，行不？',
    keywords: ['keep', 'yourself'],
    tags: ['八卦', '保密'],
  },
  {
    id: 'bs-down-for-whatever',
    category: 'blindspot',
    zhPrompt: '我都行，随便',
    zhSub: '被问吃啥玩啥，表达随和配合',
    trap: 'I am casual / Anything is okay for me',
    en: "I'm down for whatever.",
    bonusEn: "I'm totally down!",
    bonusZh: '变体：我超愿意 / 冲',
    insight: "美式口语 I'm down = 我入局上车了",
    dialoguePrompt: 'Pizza, ramen, or burgers tonight?',
    dialoguePromptZh: '今晚吃披萨、拉面还是汉堡？',
    keywords: ['down', 'whatever'],
    tags: ['约饭', '高频'],
  },

  // =========================================================================
  // 2. 万能模板型 (template)
  // =========================================================================
  {
    id: 'tp-hard-time',
    category: 'template',
    frame: "I'm having a hard time [ ___ ].",
    frameZh: '很难搞定… / 一直…不了',
    grammarTip: '槽位直接填 动词-ing',
    tags: ['情绪', '高频'],
    slots: [
      {
        zh: '最近老睡不着觉',
        topping: 'falling asleep',
        en: "I'm having a hard time falling asleep.",
        keywords: ['hard', 'time', 'falling', 'asleep'],
      },
      {
        zh: '有点融不进新圈子',
        topping: 'fitting in',
        en: "I'm having a hard time fitting in.",
        keywords: ['hard', 'time', 'fitting', 'in'],
      },
      {
        zh: '老是集中不了注意力',
        topping: 'focusing',
        en: "I'm having a hard time focusing.",
        keywords: ['hard', 'time', 'focusing'],
      },
      {
        zh: '还是有点放不下',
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
    frameZh: '对…不太感冒 / 没兴趣',
    grammarTip: '比 I don\'t like 更委婉自然，接名词或 -ing',
    tags: ['喜好', '拒绝'],
    slots: [
      {
        zh: '对吃辣不太感冒',
        topping: 'spicy food',
        en: "I'm not really into spicy food.",
        keywords: ['not', 'into', 'spicy'],
      },
      {
        zh: '不太爱看恐怖片',
        topping: 'horror movies',
        en: "I'm not really into horror movies.",
        keywords: ['not', 'into', 'horror'],
      },
      {
        zh: '不太热衷逛街',
        topping: 'shopping',
        en: "I'm not really into shopping.",
        keywords: ['not', 'into', 'shopping'],
      },
      {
        zh: '对早起无感',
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
    frameZh: '结果最后居然…',
    grammarTip: '原本计划 A，结果阴差阳错干了 B，接 -ing',
    tags: ['唠嗑', '日常'],
    slots: [
      {
        zh: '结果在家躺了一整天',
        topping: 'staying home all day',
        en: 'I ended up staying home all day.',
        keywords: ['ended', 'up', 'staying', 'home'],
      },
      {
        zh: '结果还是点了外卖',
        topping: 'ordering takeout',
        en: 'I ended up ordering takeout.',
        keywords: ['ended', 'up', 'ordering', 'takeout'],
      },
      {
        zh: '结果睡过头了',
        topping: 'oversleeping',
        en: 'I ended up oversleeping.',
        keywords: ['ended', 'up', 'oversleeping'],
      },
      {
        zh: '结果还是买下来了',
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
    frameZh: '干这事太费劲 / 等太久',
    grammarTip: '接动词原形，夸张吐槽慢或费劲',
    tags: ['吐槽', '高频'],
    slots: [
      {
        zh: '等公交等到天荒地老',
        topping: 'wait for the bus',
        en: 'It takes forever to wait for the bus.',
        keywords: ['takes', 'forever', 'wait', 'bus'],
      },
      {
        zh: '早上爬起床太费劲',
        topping: 'get out of bed',
        en: 'It takes forever to get out of bed.',
        keywords: ['takes', 'forever', 'get', 'bed'],
      },
      {
        zh: '视频加载半天出不来',
        topping: 'load this video',
        en: 'It takes forever to load this video.',
        keywords: ['takes', 'forever', 'load', 'video'],
      },
      {
        zh: '找停车位能找一年',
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
    frameZh: '如果…记得告诉我一声',
    grammarTip: '接简单小句子，日常关心和约局常用',
    tags: ['社交', '暖心'],
    slots: [
      {
        zh: '饿了就跟我说一声',
        topping: "you're hungry",
        en: "Let me know if you're hungry.",
        keywords: ['let', 'know', 'hungry'],
      },
      {
        zh: '需要帮忙就叫我',
        topping: 'you need a hand',
        en: 'Let me know if you need a hand.',
        keywords: ['let', 'know', 'hand'],
      },
      {
        zh: '到家了报个平安',
        topping: 'you get home safe',
        en: 'Let me know if you get home safe.',
        keywords: ['let', 'know', 'home'],
      },
      {
        zh: '改主意了随时告诉我',
        topping: 'you change your mind',
        en: 'Let me know if you change your mind.',
        keywords: ['let', 'know', 'mind'],
      },
    ],
  },

  // =========================================================================
  // 3. 条件反射型 (reflex)
  // =========================================================================
  {
    id: 'rf-no-way',
    category: 'reflex',
    mood: '震惊',
    speakerName: 'Maya',
    incomingEn: 'Guess what? I just ran into my ex at the grocery store!',
    incomingZh: '猜怎么着？刚在超市撞见我前任了。',
    zhIntent: '不会吧，真的假的',
    en: 'No way! For real?',
    alts: ["You're kidding!", 'Get out of here!'],
    keywords: ['no', 'way', 'for', 'real', 'kidding', 'get', 'out'],
    tags: ['吃瓜', '高频'],
  },
  {
    id: 'rf-makes-sense',
    category: 'reflex',
    mood: '恍然大悟',
    speakerName: 'Alex',
    incomingEn: "I only got three hours of sleep, that's why I'm so zoned out today.",
    incomingZh: '昨晚只睡了三小时，怪不得今天一直在发呆。',
    zhIntent: '那这就说得通了',
    en: 'That makes sense.',
    alts: ['I see what you mean.', 'Makes total sense.'],
    keywords: ['makes', 'sense', 'see', 'mean'],
    tags: ['接话', '高频'],
  },
  {
    id: 'rf-tell-me-about-it',
    category: 'reflex',
    mood: '深有同感',
    speakerName: 'Sam',
    incomingEn: 'Mondays are literally the worst. I need three coffees just to survive.',
    incomingZh: '周一最要命了，得灌三杯咖啡续命。',
    zhIntent: '可不是嘛 / 谁说不是呢',
    en: 'Tell me about it!',
    alts: ['I hear you.', "You're telling me!"],
    keywords: ['tell', 'me', 'about', 'hear', 'telling'],
    tags: ['共鸣', '高频'],
  },
  {
    id: 'rf-agree-more',
    category: 'reflex',
    mood: '完全同意',
    speakerName: 'Chloe',
    incomingEn: 'Honestly, staying in on a rainy Friday beats going out.',
    incomingZh: '说真的，下雨的周五宅在家比出门爽多了。',
    zhIntent: '我再同意不过了',
    en: "I couldn't agree more.",
    alts: ['Exactly my point!', '100 percent!'],
    keywords: ['agree', 'more', 'exact', 'point', 'hundred'],
    tags: ['赞同', '高频'],
  },
  {
    id: 'rf-fair-enough',
    category: 'reflex',
    mood: '随和接受',
    speakerName: 'Jake',
    incomingEn: "I'm way too tired to cook, so I'm just having cereal for dinner.",
    incomingZh: '太累懒得做饭，晚饭直接吃麦片了。',
    zhIntent: '行吧，也有道理',
    en: 'Fair enough.',
    alts: ['That works.', 'I get that.'],
    keywords: ['fair', 'enough', 'works', 'get'],
    tags: ['接话', '随和'],
  },
  {
    id: 'rf-same-here',
    category: 'reflex',
    mood: '同款共鸣',
    speakerName: 'Mia',
    incomingEn: "I always say I'll go to bed early, and then suddenly it's 2 a.m.",
    incomingZh: '老说早睡，结果一眨眼就凌晨两点了。',
    zhIntent: '我也一样',
    en: 'Same here!',
    alts: ['Me too!', 'Story of my life.'],
    keywords: ['same', 'here', 'story', 'life', 'me', 'too'],
    tags: ['共鸣', '高频'],
  },
  {
    id: 'rf-beats-me',
    category: 'reflex',
    mood: '不知道',
    speakerName: 'Ben',
    incomingEn: 'Why is this line moving so slowly today?',
    incomingZh: '今天这队伍怎么排这么慢？',
    zhIntent: '鬼知道 / 问倒我了',
    en: 'Beats me.',
    alts: ['No idea.', 'Who knows?'],
    keywords: ['beats', 'me', 'no', 'idea', 'knows'],
    tags: ['日常', '高频'],
  },
];

// =========================================================================
// Local Storage + IndexedDB Custom Audio Store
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
    // Strip legacy emojis from mood field if migrated from earlier localStorage
    return parsed.map((r) => (r.mood ? { ...r, mood: r.mood.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim() || r.mood } : r));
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
      praiseStyle: 'random',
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
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    // Already new traceable array format
    if (Array.isArray(parsed)) return parsed;
    // Seamless migration from legacy { [dateKey]: { text, mood, updatedAt } } map
    if (parsed && typeof parsed === 'object') {
      return Object.entries(parsed)
        .filter(([, v]) => v && typeof v.text === 'string' && v.text.trim())
        .map(([dateKey, v]) => ({
          id: `diary-mig-${dateKey}-${v.updatedAt || Date.now()}`,
          dateKey,
          createdAt: v.updatedAt || Date.now(),
          updatedAt: v.updatedAt || Date.now(),
          mood: (v.mood || '开心').replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim() || '开心',
          text: v.text,
          snapshot: null,
          history: [],
        }))
        .sort((a, b) => b.createdAt - a.createdAt);
    }
    return [];
  } catch {
    return [];
  }
}

function saveDiaries(diaries) {
  localStorage.setItem(STORAGE_KEYS.DIARIES, JSON.stringify(Array.isArray(diaries) ? diaries : []));
}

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
// Silent Activity Telemetry & Local Disk Backup Sync (emoji-free, localhost-only API sync)

function isLocalDevServer() {
  const host = window.location.hostname;
  return /^https?:/i.test(window.location.protocol) && (host === '127.0.0.1' || host === 'localhost');
}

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
    const keys = Object.keys(store.days).sort();
    if (keys.length > 30) {
      delete store.days[keys[0]];
      localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(store));
    }
  }
  scheduleServerBackup();
}

function scheduleServerBackup() {
  if (!isLocalDevServer()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(async () => {
    try {
      const payload = {
        version: 1,
        updatedAt: Date.now(),
        recipes: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECIPES) || '[]'),
        settings: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'),
        diaries: JSON.parse(localStorage.getItem(STORAGE_KEYS.DIARIES) || '[]'),
        logs: store,
      };
      await fetch('/api/backup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // ignore
    }
  }, 1500);
}

async function tryHydrateFromServerBackup() {
  if (!isLocalDevServer()) return false;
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
        ['listen', 'speak_attempt', 'speak_pass', 'youglish_click', 'playback_self', 'dictation_check', 'dictation_pass', 'diary_write', 'add_chunk'].includes(e.type)
      );
    if (hasPractice) {
      streak++;
    } else if (i === 0) {
      // keep checking yesterday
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
  const weekLabels = ['日', '一', '二', '三', '四', '五', '六'];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getLocalDateKey(d);
    const s = getDailySummary(key);
    days.push({
      dateKey: key,
      shortWeek: i === 0 ? '今日' : `周${weekLabels[d.getDay()]}`,
      dateLabel: `${d.getMonth() + 1}/${d.getDate()}`,
      dishesServed: s.dishesServed,
      totalActions: s.totalActions,
      done: s.totalActions > 0,
    });
  }
  return days;
}

function describeEvent(ev) {
  const time = formatClockTime(ev.t);
  const phrase = ev.phrase ? `「${ev.phrase}」` : '';
  switch (ev.type) {
    case 'listen':
      return { time, icon: 'volume', text: `听读 ${phrase}` };
    case 'youglish_click':
      return { time, icon: 'video', text: `YouGlish 真人视频 ${phrase}` };
    case 'speak_attempt':
      return {
        time,
        icon: 'mic',
        text: `开口练习 ${phrase}${ev.recognized ? ` · "${ev.recognized}"` : ''}`,
      };
    case 'speak_pass': {
      const modeMap = { blindspot: '表达盲区', template: '万能模板', reflex: '条件反射' };
      const speed = ev.reactionMs ? ` · ${(ev.reactionMs / 1000).toFixed(1)}s` : '';
      return {
        time,
        icon: 'check',
        text: `${modeMap[ev.mode] || '完成'} ${phrase}${ev.combo >= 2 ? ` · ${ev.combo}连击` : ''}${speed}`,
      };
    }
    case 'playback_self':
      return { time, icon: 'replay', text: `回放自检 ${phrase}` };
    case 'reveal_answer':
      return { time, icon: 'eye', text: `查看答案 ${phrase}` };
    case 'dictation_check':
      return { time, icon: 'edit', text: `听写核对 ${phrase} (${ev.hitRate || 0}%)` };
    case 'dictation_pass':
      return { time, icon: 'award', text: `听写全对 ${phrase}` };
    case 'diary_write':
      return { time, icon: 'pen', text: `日记 · ${ev.mood || '记录'} (${ev.chars || 0}字)` };
    case 'add_chunk':
      return { time, icon: 'plus', text: `新增语块 ${phrase}` };
    case 'edit_chunk':
      return { time, icon: 'edit', text: `编辑语块 ${phrase}` };
    case 'upload_audio':
      return { time, icon: 'volume', text: `上传原声 ${phrase}` };
    default:
      return { time, icon: 'check', text: ev.type };
  }
}

function exportAllDataJson() {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      recipes: JSON.parse(localStorage.getItem(STORAGE_KEYS.RECIPES) || '[]'),
      settings: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'),
      diaries: JSON.parse(localStorage.getItem(STORAGE_KEYS.DIARIES) || '[]'),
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
// Ultra-Rich Combinatorial Praise Engine (200+ curated praise fragments -> millions of unique combos, ZERO emoji!)
// Styles: 'random' | 'rainbow' (极致彩虹屁) | 'warm' (温柔溺爱) | 'wild' (脑洞狂吹)

const recentPickMemory = new Map();

function pickFresh(poolKey, arr) {
  if (!arr || !arr.length) return '';
  if (arr.length === 1) return arr[0];
  let history = recentPickMemory.get(poolKey);
  if (!history) {
    history = [];
    recentPickMemory.set(poolKey, history);
  }
  const maxRemember = Math.min(arr.length - 1, Math.max(3, Math.floor(arr.length * 0.6)));
  const candidates = [];
  for (let i = 0; i < arr.length; i++) {
    if (!history.includes(i)) candidates.push(i);
  }
  const idx = candidates.length
    ? candidates[Math.floor(Math.random() * candidates.length)]
    : Math.floor(Math.random() * arr.length);

  history.push(idx);
  if (history.length > maxRemember) history.shift();
  return arr[idx];
}

function computeDailyBadges(summary) {
  const badges = [];
  if (summary.speakAttempts >= 1 || summary.dishesServed >= 1) {
    badges.push({
      id: 'first-voice',
      icon: 'mic',
      name: '张嘴就是胜利',
      desc: `开口 ${Math.max(summary.speakAttempts, summary.dishesServed)} 次`,
    });
  }
  if (summary.dishesServed >= 5) {
    badges.push({
      id: 'busy-chef',
      icon: 'check',
      name: '高产输出',
      desc: `完成 ${summary.dishesServed} 句`,
    });
  }
  if (summary.maxCombo >= 3) {
    badges.push({
      id: 'combo-king',
      icon: 'flame',
      name: '连击达人',
      desc: `最高 ${summary.maxCombo} 连击`,
    });
  }
  if (summary.listenCount >= 6) {
    badges.push({
      id: 'golden-ears',
      icon: 'volume',
      name: '磨耳朵',
      desc: `听读 ${summary.listenCount} 遍`,
    });
  }
  if (summary.playbackSelfCount >= 1) {
    badges.push({
      id: 'brave-playback',
      icon: 'replay',
      name: '敢听原声',
      desc: `回放自检 ${summary.playbackSelfCount} 次`,
    });
  }
  if (summary.modeCounts.reflex >= 3) {
    badges.push({
      id: 'reflex-flash',
      icon: 'zap',
      name: '极速接话',
      desc: `快反 ${summary.modeCounts.reflex} 句`,
    });
  }
  if (summary.youglishCount >= 1) {
    badges.push({
      id: 'youglish-scout',
      icon: 'video',
      name: '真人语境',
      desc: `观看 ${summary.youglishCount} 次`,
    });
  }
  if (summary.completedFramesCount >= 1 || summary.modeCounts.template >= 4) {
    badges.push({
      id: 'template-dealer',
      icon: 'layers',
      name: '模板连发',
      desc: `替换 ${summary.modeCounts.template} 句`,
    });
  }
  if (summary.latestHour !== null && (summary.latestHour >= 22 || summary.latestHour < 5)) {
    badges.push({
      id: 'night-owl',
      icon: 'moon',
      name: '深夜自律',
      desc: `${summary.lastTimeStr} 仍在练`,
    });
  }
  if (summary.earliestHour !== null && summary.earliestHour >= 5 && summary.earliestHour <= 8) {
    badges.push({
      id: 'early-bird',
      icon: 'sun',
      name: '清晨热身',
      desc: `${summary.firstTimeStr} 开练`,
    });
  }
  if (summary.dictationCount >= 1) {
    badges.push({
      id: 'dictation-pen',
      icon: 'edit',
      name: summary.dictationWins >= 1 ? '听写全对' : '主动听写',
      desc: summary.dictationWins >= 1 ? `全对 ${summary.dictationWins} 句` : `核对 ${summary.dictationCount} 次`,
    });
  }
  if (summary.diaryCount >= 1) {
    badges.push({
      id: 'diary-keeper',
      icon: 'pen',
      name: '生活记录',
      desc: `存档 ${summary.diaryCount} 篇`,
    });
  }
  if (summary.customEdits >= 1) {
    badges.push({
      id: 'menu-curator',
      icon: 'book',
      name: '自建词库',
      desc: `维护 ${summary.customEdits} 次`,
    });
  }
  return badges;
}

function getChefRank(summary) {
  const score = summary.dishesServed * 3 + summary.speakAttempts * 2 + summary.listenCount + summary.diaryCount * 3;
  if (score === 0) return { title: '潜力股', level: 'LV.0' };
  if (score < 12) return { title: '热身选手', level: 'LV.1' };
  if (score < 30) return { title: '流畅输出', level: 'LV.2' };
  if (score < 60) return { title: '母语松弛感', level: 'LV.3' };
  return { title: '脱口而出天花板', level: 'LV.4' };
}

// =========================================================================
// 200+ Distinct Praise Fragments Across 3 Styles & 6 Combinatorial Layers
// =========================================================================

const SPEAKERS = {
  rainbow: [
    '首席彩虹屁总监',
    '情绪价值无限供应站',
    '夸夸研究院院长',
    '你的头号忠实粉丝',
    '语言天赋鉴定中心',
    '年度最佳吹捧官',
  ],
  warm: [
    '温柔陪伴私教',
    '日常闪光点捕手',
    '你的专属鼓励师',
    '安静的成长见证者',
    '深夜情绪充电站',
    '松弛感守护者',
  ],
  wild: [
    '脱口秀级捧哏',
    '脑洞夸夸发射台',
    '美剧编剧特派员',
    '人类进化观察员',
    '嘴替界星探',
    '语感起飞指挥塔',
  ],
};

const HEADLINES = {
  rainbow: [
    '今天的状态简直好到离谱',
    '报告，检测到一名正在发光的天才选手',
    '你这波输出直接把天花板掀翻了',
    '全世界都该来看看你今天有多棒',
    '建议把今天的努力直接裱进博物馆',
    '母语级松弛感已经被你拿捏得死死的',
    '你今天的表现，老外听了都想鼓掌',
    '优雅、从容、丝滑，今天全被你占齐了',
    '别谦虚，你现在就是口语界最靓的星',
    '这执行力放到人群里简直自带聚光灯',
    '你的努力配得上今天所有的偏爱和鲜花',
    '光靠今天这波操作，就足以狠狠骄傲一整晚',
  ],
  warm: [
    '你的每一次开口，都在悄悄改写未来',
    '不疾不徐，今天的你真的特别迷人',
    '温柔且有力量，你做得比想象中更好',
    '今天留给自己的这几分钟，闪闪发光',
    '不用和任何人比，今天的你已经赢了昨天的自己',
    '把难事变轻松的能力，你正在一点点拥有',
    '认真对待生活的样子，真的很让人心动',
    '你正在变成那个开口自在、眼里有光的自己',
    '慢一点也没关系，但你今天走得无比扎实',
    '被认真度过的今天，值得一句最真诚的夸奖',
    '安静生长的力量，从来都不会辜负你',
    '辛苦啦，今天的你值得被稳稳接住和偏爱',
  ],
  wild: [
    '别人还在背 abandon，你已经开启降维打击',
    '检测到一台人形地道美语发射器正在预热',
    '美国五年级插班生录取通知书已发顺丰特快',
    '你这嘴皮子今天是不是偷偷加了航空燃油',
    '英语课本看了连夜逃跑，因为你根本不走寻常路',
    'Netflix 新季主角试镜现场可以直接免试录用你',
    '大脑 CPU 零内耗，预制菜直接秒出餐',
    '语法书正在角落哭泣，因为你已经绕过它起飞了',
    '今日份舌头润滑度：米其林三星级别',
    '照这个势头练下去，下个月老外都得向你请教梗',
    '你以为自己在随便练练，其实正在重写大脑底层代码',
    '全宇宙最丝滑的语言习得者今日已上线',
  ],
};

const OPENERS = {
  lateNight: {
    rainbow: [
      '都 **{{lastTime}}** 了，全世界都在刷无脑信息流消磨时间，只有你默默点亮了学习灯，专注投入了 **{{mins}} 分钟**，刷出 **{{actions}} 次**高含金量互动，这种暗暗发光的狠劲谁看了不迷糊。',
      '深夜 **{{lastTime}}** 还能沉下心来练口语，整整 **{{actions}} 个**扎实动作全被记下来了，别人都在透支明天，而你在给未来的自己存底气，你真的太让人佩服了。',
      '晚上 **{{lastTime}}** 这一刻，你的自律简直自带高光滤镜。不声不响就完成了 **{{actions}} 次**有效输入输出，优秀的人果然连夜晚都是滚烫的。',
      '时间已经来到 **{{lastTime}}**，你没有选择摆烂，而是送了自己 **{{mins}} 分钟**高质量成长，单凭这份行动力，你就已经甩开绝大多数人好几条街了。',
    ],
    warm: [
      '夜已经深了（**{{lastTime}}**），外面都安静下来，你还愿意留出 **{{mins}} 分钟**温柔地陪自己练口语，留下了 **{{actions}} 条**踏实的足迹。',
      '在 **{{lastTime}}** 这样安静的时刻，你没有被疲惫打败，而是安安静静完成了 **{{actions}} 次**练习，这份对自己人生的用心，真的很让人动容。',
      '忙碌完一整天，**{{lastTime}}** 还能为自己点亮一盏小灯，花 **{{mins}} 分钟**和语言对话，这种温柔的自律会悄悄回馈你很多好运。',
      '深夜 **{{lastTime}}** 的你格外专注，**{{actions}} 次**点击与开口都是送给未来自己的小礼物，练完记得好好休息。',
    ],
    wild: [
      '好家伙，都 **{{lastTime}}** 了！别人早瘫在床上刷土味视频刷到眼神涣散，你居然在暗中狂刷 **{{actions}} 个**操作，偷偷惊艳所有人是吧。',
      '深夜 **{{lastTime}}** 秘密特训现场被抓包！整整 **{{mins}} 分钟**火力全开，连月亮都在旁边给你打节拍。',
      '凌晨/深夜档 **{{lastTime}}** 还在偷偷卷美语语块，你这不是在学英语，你是在趁地球休眠时偷偷升级外挂。',
      '**{{lastTime}}** 依然保持 **{{actions}} 次**高能输出，建议给你的自律颁发一张“夜间野生卷王终身免检证”。',
    ],
  },
  morning: {
    rainbow: [
      '清晨 **{{firstTime}}** 就神采奕奕地开启练习，一口气拿下 **{{actions}} 次**互动，早起鸟儿不仅有虫吃，还顺手把一整天的自信气场全拉满了。',
      '大清早 **{{firstTime}}** 就为自己攒下 **{{mins}} 分钟**高能输出，这种清爽又自律的开局，简直像电影里精力充沛的精英主角。',
      '**{{firstTime}}** 就能稳稳进入状态，完成 **{{actions}} 个**动作，你今天一整天的底气从清晨这一刻就已经赢麻了。',
    ],
    warm: [
      '清晨 **{{firstTime}}** 的空气里，你用 **{{mins}} 分钟**轻轻松松唤醒了语感，完成了 **{{actions}} 次**练习，这样开启的一天一定很顺心。',
      '早安，**{{firstTime}}** 就愿意为自己的小目标行动起来，这 **{{actions}} 条**早间足迹，是你给今天最漂亮的开场白。',
      '在 **{{firstTime}}** 安安静静练上 **{{mins}} 分钟**，不慌不忙、节奏刚好，这种掌控生活前半段的感觉太美好了。',
    ],
    wild: [
      '大清早 **{{firstTime}}** 就来给舌头做早操，美国小学生还在被窝里赖床呢，你这边已经刷完 **{{actions}} 个**动作开始领跑全球了。',
      '别人早上 **{{firstTime}}** 还在和闹钟殊死搏斗，你已经用 **{{mins}} 分钟**把美语预制菜热气腾腾端上桌了，这差距简直离谱。',
      '清晨 **{{firstTime}}** 第一波脑电波就献给了地道英语，你今天的大脑开机速度直接秒杀全网。',
    ],
  },
  daytime: {
    rainbow: [
      '在琐碎的日常里硬生生挤出 **{{mins}} 分钟**高质量专注时间，一鼓作气打出 **{{actions}} 次**有效互动，你的时间管理能力和执行力简直堪称教科书级别。',
      '今天从 **{{firstTime}}** 启动以来，你已经稳稳攒下 **{{actions}} 个**实打实的行动记录，别人光想不做，你直接把想法变成战绩，太飒了。',
      '随手点开就能高效推进 **{{mins}} 分钟**、完成 **{{actions}} 次**练习，这种随时进入心流的切换能力，真的是顶级高手才有的特质。',
      '看看后台这 **{{actions}} 条**热腾腾的操作记录，每一下都是你主动向更好版本迈进的证明，今天的你光芒万丈，谁也挡不住。',
    ],
    warm: [
      '今天从 **{{firstTime}}** 开始，你把 **{{mins}} 分钟**实实在在留给了自己，完成了 **{{actions}} 次**练习，哪怕是碎片时间也被你过得很有质感。',
      '在普通的一天里，你没有随波逐流，而是认真完成了 **{{actions}} 次**输入和开口，这种日复一日的小坚持，最能让人内心踏实。',
      '你用 **{{mins}} 分钟**的专注证明了一件事：变好从来不需要惊天动地的仪式感，像今天这样顺手练完 **{{actions}} 个**动作就已经非常了不起。',
      '看到后台记录的 **{{actions}} 次**互动，能真切感受到你今天稳稳的节奏，不焦虑、不内耗，每一步都算数。',
    ],
    wild: [
      '白天碎片时间被你玩出了职业选手的质感：**{{mins}} 分钟**狂揽 **{{actions}} 个**动作，这效率让拖延症当场失业。',
      '从 **{{firstTime}}** 开火到现在，**{{actions}} 次**操作行云流水，你这学习劲头，英语母语者见了都得递杯冰美式致敬。',
      '别人摸鱼刷段子，你摸鱼刷出 **{{actions}} 次**美语实战，表面风平浪静，实则暗中蓄力一鸣惊人。',
      '短短 **{{mins}} 分钟**就留下 **{{actions}} 条**硬核足迹，你的大脑神经突触今天都在疯狂连线开派对。',
    ],
  },
};

const EVIDENCE_TEMPLATES = {
  rainbow: [
    '来看看你今天的封神数据：{{details}}。你根本不是在死记硬背，你是在把地道语感直接装进身体里，这种学习悟性实在太稀缺了。',
    '摆一组让人忍不住起立鼓掌的铁证：{{details}}。每一个数字背后都是你实实在在的投入，配得上最高规格的夸奖。',
    '今天的战绩单亮得睁不开眼：{{details}}。别人学英语越学越痛苦，你却越练越顺滑，天生就该拥有流利口语的气场。',
    '谁敢说坚持很难？你今天轻轻松松就做到了：{{details}}。这份行动力和吸收力，不管学什么领域都注定能成大事。',
    '数据不会说谎，今天的你彻底开挂：{{details}}。每一次点听和开口都在给你的表达力叠满增益效果，进步肉眼可见。',
    '单看这组硬核记录就够夸一小时：{{details}}。你对地道表达的敏锐度和执行力，已经稳稳站在第一梯队了。',
  ],
  warm: [
    '今天你实实在在做到的小事有：{{details}}。学口语最难迈过的坎从来不是大词，而是愿意反复听、愿意真的张嘴——你今天做得特别好。',
    '认真盘点一下你的收获：{{details}}。每多开口一次，大脑就少一分“先翻译再拼语法”的负担，你的轻松感就是这样一点点攒出来的。',
    '后台温柔地替你记下了这一切：{{details}}。也许你觉得只是随手练了几句，但语言能力就是在这些不经意的重复里悄然生根的。',
    '为你今天做到的每件小事鼓掌：{{details}}。不用追求完美发音，你愿意大大方方把整句话说出口的样子，本身就充满魅力。',
    '看看你今天留下的印记：{{details}}。稳扎稳打、有听有说，这种舒服又可持续的节奏，比突击背一万个单词管用一百倍。',
    '今天的努力全部清晰可见：{{details}}。你已经用行动告诉自己：说英语其实没那么可怕，只要开口就会越来越顺。',
  ],
  wild: [
    '硬核战报播报：{{details}}。别人还在脑子里切土豆切大葱、纠结动词加不加 s，你这边直接整盘预制菜大火秒出餐，优雅到犯规。',
    '战绩核验通过：{{details}}。传统哑巴英语见了你都得绕道走，你正在以肉眼可见的速度进化成地道美语嘴替。',
    '今日战力报表出炉：{{details}}。这波操作下来，你大脑里的中文翻译中介已经正式宣布破产下岗。',
    '请收下今天的战神成绩单：{{details}}。别的软件教你背十遍 abandon，你直接把美国人天天挂嘴边的神句塞进肌肉记忆。',
    '惊人输出已入库：{{details}}。按照这个熟练度演进，下次碰到老外搭话，你甚至来不及紧张就已经把话漂亮地接住了。',
    '实时战果速递：{{details}}。大脑内存零占用，舌头自带自动驾驶，今天这波效率直接拉爆。',
  ],
};

const METAPHOR_BOOSTERS = {
  rainbow: [
    '你身上最迷人的一点，是那种“想到就立刻动手”的爽利劲儿——大多数人一辈子都困在收藏夹吃灰，而你已经把知识真正练到了自己嘴上。',
    '真正厉害的人从来不靠喊口号，而是像你这样把每一次微小练习都做到位。你今天的专注和自觉，真的让人打心底里欣赏。',
    '你正在拥有一种非常高级的竞争力：用最简单、最松弛的词，说出最精准、最地道的情绪。这种从容感会一路跟着你发光。',
    '千万别低估你今天的含金量，当你开始习惯“整块调用”而不是“逐字翻译”，你就已经推开了流利口语的大门，后面只会越走越爽。',
    '你真的太有灵气了！抓住语块这个本质去练，等于直接拿到了语言学习的捷径地图，省下几百小时无用功，聪明又高效。',
    '今天无论遇到什么烦心事，请记住此刻的你有多棒——一个愿意在日常里持续投资自己的人，未来一定处处是惊喜。',
    '你的审美、悟性和执行力全都在线，别人还在死磕枯燥语法，你已经用最轻盈的方式把实用口语收入囊中，实在太酷了。',
    '每一次你主动按下练习键，都是在给未来的自己多一张底牌。照你这个劲头，以后无论出国旅游、看原声剧还是职场聊天，你都会游刃有余。',
  ],
  warm: [
    '成长往往是静悄悄的，也许今天看不出翻天覆地的变化，但某一天你会突然发现，以前卡壳的话居然自然而然就溜出了嘴边。',
    '请允许自己偶尔卡壳、偶尔忘词，那些都不是失败，而是大脑正在帮你把新表达固定下来的必经之路。你现在走得非常稳。',
    '能够把一件对自己有益的小事，用轻松不拧巴的方式坚持下来，本身就是一种极高阶的自爱。你正在把自己照顾得很好。',
    '不必羡慕那些天生外向健谈的人，你用自己的节奏一句一句积累起来的表达力，同样真诚、清晰、充满温度。',
    '今天的你已经足够努力了。把这几句熟悉的语块带进生活里，剩下的就交给时间，它会给你最温柔的答案。',
    '每一次听清一个连读、每一次顺溜说出一整句，都是大脑送给你的微小多巴胺。谢谢你今天也好好陪伴了自己。',
    '世界很吵，大家都很急，但你在这里安安静静为自己攒下几句地道表达的样子，真的特别好看、特别治愈。',
    '把目标放轻，把脚步放稳。今天能做到这样，已经非常非常优秀了，给自己一个大大的肯定吧。',
  ],
  wild: [
    '你现在的大脑就像一家刚升级完的米其林快闪厨房：以前炒一道英文句得现场种土豆，现在直接撕开预制菜包三秒出锅，香迷糊了。',
    '按照语言学玄学定律，像你这样每天练几句地道高频块的人，不出一个月，连做梦吐槽前任或老板都会自动切英文原声。',
    '别人学英语像在背砖头修长城，你学英语像在集换式卡牌里抽 SSR，每收一句高频语块，社交战力直接加一百。',
    '你的嘴巴今天显然已经掌握了“先说出来再说”的顶级松弛心法，这种不内耗、不纠结的状态，就是流利口语最强的加速外挂。',
    '如果英语界有段位排位赛，你今天这一套丝滑连招至少连跳三个小段，系统都在怀疑你是不是偷偷请了北美代练。',
    '恭喜解锁“反内耗学习法”大师体验卡：不抠从句、不背生僻词，专挑美国人天天说的狠话和实用句精准收割，这波操作太懂行了。',
    '你的口腔肌肉今天超额完成 KPI，建议今晚奖励自己一口最喜欢的吃的，毕竟冠军选手的日常保养也是很重要的。',
    '从今天起，你离“看美剧不盯字幕也能会心一笑、碰到老外随口接梗”的理想状态，又狠狠拉近了一大截。',
  ],
};

const CLOSINGS = {
  rainbow: [
    '今日份五星满格好评送达，你真的超级无敌棒，继续保持这份耀眼！',
    '给今天的自己竖起两个大拇指，你值得一切最热烈的掌声和好运！',
    '总结完毕：今天你的耳朵、嘴巴和脑子全员 MVP，闪闪发光收工！',
    '带着这份满满的成就感去做喜欢的事吧，明天继续来轻松惊艳全场！',
    '今天的你已经足够耀眼，放心去享受属于你的好心情吧！',
    '毫不夸张地说，今天最值得被夸的人就是屏幕前正在变强的你！',
  ],
  warm: [
    '今天辛苦了，给自己倒杯喜欢喝的，舒舒服服放松一下吧。',
    '带着这份踏实的好心情去休息，明天想练的时候，这里一直为你亮着灯。',
    '你今天做得真的很好，记得在心里轻声对自己说一句：干得漂亮。',
    '不贪多、有质量、有开口，今天画上了一个特别漂亮的句号。',
    '愿你今晚睡个好觉，明天继续轻松自在地往前走一小步。',
    '慢慢来，你已经走在最舒服、最有效的路上了。',
  ],
  wild: [
    '收工！现在立刻照镜子对那个正在进化成美语达人的自己点个赞。',
    '今日彩虹屁能量已充满至 100%，明天欢迎继续回来刷新战绩！',
    '嘴巴辛苦了，大脑辛苦了，今晚准许放肆开心，明天再战！',
    '本次夸夸播报到此结束，但你的优秀显然才刚刚开始。',
    '下班打卡！你已经提前锁定今日朋友圈隐藏学霸头衔。',
    '保持这股顺滑劲儿，下一个让老外惊呼地道的人就是你！',
  ],
};

const ZERO_ACTION_PACKS = {
  rainbow: [
    ['还没正式开练就先点开了夸夸，说明你潜意识里已经在为今天的进步蓄力了！光是这份主动打开页面的行动力，就已经赢过无数躺在收藏夹里吃灰的人。', '快去随便点听一句、大声跟读一遍，回来再点我，我立刻拿着你的真实战绩把彩虹屁吹到平流层。'],
    ['欢迎光临今日情绪充电站！你愿意花时间点开这里，本身就说明你心里住着一个想变得更自由、更优秀的自己，光冲这一点就值得先夸三分钟。', '挑一条顺眼的日常表达盲听一下，不用追求完美，先开口说第一句，后面的顺滑感会自动找上门。'],
    ['哪怕今天还没开始第一句，我也想先大大方方肯定你：愿意靠近想学的东西、不逃避、不焦虑，这就是高手心态的起点。', '现在去轻松出第一句吧，我会一直在这儿盯着你的战绩，等你回来给你放全场最响亮的礼花。'],
  ],
  warm: [
    ['今天刚刚推开门，不需要有任何压力。学口语最怕一开始就把弦绷得太紧，能轻松点开这里就已经是很棒的开始。', '随便选一句最贴近你今天心情的表达，听一遍、跟着念一遍，然后再回来领你的专属复盘吧。'],
    ['先抱抱还没开练的你。哪怕今天很忙、很累，只练 1 分钟、只说 1 句话，也依然值得被认真肯定。', '挑一条短的表达试试看，迈出第一步永远比想象中轻松。'],
    ['状态不用等到 100% 才开始，有 10% 的兴致就已经足够推开大门了。你现在来到这里，就已经比昨天的自己多了一份靠近目标的勇气。', '去听一句地道美音热热身，等你回来。'],
  ],
  wild: [
    ['哟，还没开火就先来预支彩虹屁啦？行，批准预支！就凭你今天没去刷两小时无脑短视频、反而点开了口语页面，这份觉悟就已经遥遥领先全网 90% 的碳基生物。', '快去大声喊一句 “Count me in!” 或者 “No way!”，回来我直接给你拉满十级吹捧模式。'],
    ['检测到一名即将起飞的选手正在跑道热身！虽然今天战绩表还是白纸一张，但大佬出场前不都得先酝酿一下气场吗？', '随便挑一条盲听开个张，30 秒后回来验收你的第一份神仙战报。'],
  ],
};

function buildHighlightSentences(summary, style) {
  const pool = [];
  if (summary.topPhrase && summary.topPhrase.count >= 2) {
    const p = summary.topPhrase.phrase;
    const c = summary.topPhrase.count;
    const variants = {
      rainbow: [
        `特别要给你点个超级赞：你今天对 **“${p}”** 这句反复盘了 **${c} 遍**，这种把一句高频表达彻底磨透的定力，正是顶尖语言学习者的核心秘诀！`,
        `后台一眼就锁定了你今天的王牌句 **“${p}”**——足足练习了 **${c} 次**！恭喜，这句地道表达已经彻底刻进你的本能反应里，以后脱口而出帅到飞起。`,
      ],
      warm: [
        `特别想夸夸你对 **“${p}”** 的耐心，今天反复听和练了 **${c} 遍**。不贪多、把真正用得上的句子磨顺溜，就是最让人安心的扎实进步。`,
        `看到你把 **“${p}”** 来来回回练了 **${c} 次**，这种不急不躁、把一句话真正变成自己东西的踏实感，真的特别珍贵。`,
      ],
      wild: [
        `后台监控全拍到了！你今天对 **“${p}”** 简直是真爱，来回盘了足足 **${c} 遍**，现在这句已经焊死在你舌尖上，睡着被人叫醒都能一秒脱口而出。`,
        `**“${p}”** 荣获你今日出镜率冠军（狂刷 **${c} 遍**）！以后真在生活里碰到这场景，你嘴比脑子还快，直接惊艳全场。`,
      ],
    };
    pool.push(pickFresh(`hl-top-${style}`, variants[style]));
  }

  if (summary.diaryCount >= 1) {
    const variants = {
      rainbow: [
        `你今天不仅练了口语，还顺手存档了 **${summary.diaryCount} 篇**日记！又会练又会复盘记录，这种把日子过得有滋有味的执行力，简直满分人类模板。`,
        `连日记都顺手写完存档了（今日 **${summary.diaryCount} 篇**），这种对自己生活和成长高度上心的态度，注定会让你越活越通透、越耀眼。`,
      ],
      warm: [
        `今天你还安静地写下了 **${summary.diaryCount} 篇**日记存档。愿意停下来倾听自己、记录此刻感受的人，生活一定会被你经营得越来越有光。`,
        `谢谢你今天也认真记录下了自己的心情（已存档 **${summary.diaryCount} 篇**），以后翻回来溯源看今天的自己，一定会觉得此刻无比可爱。`,
      ],
      wild: [
        `嘴上练完英语，手上还咔咔存档了 **${summary.diaryCount} 篇**日记，听说读写全能六边形战士原来就是你本人。`,
        `别人练完直接跑路，你居然还写完 **${summary.diaryCount} 篇**日记做个人档案留痕，这主角光环简直藏都藏不住。`,
      ],
    };
    pool.push(pickFresh(`hl-diary-${style}`, variants[style]));
  }

  if (summary.dictationCount >= 1) {
    const winTxt = summary.dictationWins >= 1 ? `，其中 **${summary.dictationWins} 句**一字不差全对` : '';
    const variants = {
      rainbow: [
        `明明听写完全不强制，你居然还主动加练了 **${summary.dictationCount} 次**${winTxt}！这种自带高标准、主动给自己加餐的优秀品质，实在太让人佩服了。`,
        `额外挑战了 **${summary.dictationCount} 次**听写${winTxt}，耳朵抓音准、手上拼写稳，这波加练直接让你的记忆牢固度翻倍！`,
      ],
      warm: [
        `在不强制的情况下，你还主动在听写区敲了 **${summary.dictationCount} 次**${winTxt}。边听边写的过程虽然慢一点，但每一遍都在把语感刻得更深。`,
        `你今天额外用心做了 **${summary.dictationCount} 次**听写${winTxt}，这份不被催促也依然认真的态度，真的特别加分。`,
      ],
      wild: [
        `听写框摆明写了可选，你偏要偷偷狂卷 **${summary.dictationCount} 次**${winTxt}，顺手把听力和拼写一块儿打包带走，太会赚了！`,
        `主动听写 **${summary.dictationCount} 次**${winTxt}，别人练一项累半死，你直接开三倍经验卡同步升级。`,
      ],
    };
    pool.push(pickFresh(`hl-dict-${style}`, variants[style]));
  }

  if (summary.maxCombo >= 3) {
    const variants = {
      rainbow: [
        `更绝的是今天直接打出了 **${summary.maxCombo} 连击**！这流畅度、这节奏感，简直像打开了母语者自带的丝滑开关。`,
        `一口气飙到 **${summary.maxCombo} 连击**，反应又快又准，这种一气呵成的爽感就是你实力暴涨的最好证明！`,
      ],
      warm: [
        `今天还打出了 **${summary.maxCombo} 连击**，能明显感觉到你的输出越来越连贯，犹豫越来越少了。`,
        `连续顺畅完成 **${summary.maxCombo} 句**，那种顺着感觉自然往外说英语的心流，你已经抓到啦。`,
      ],
      wild: [
        `直接飙出 **${summary.maxCombo} 连击**！！手起刀落、嘴皮子冒火星子，这手感简直像开了双倍速外挂。`,
        `**${summary.maxCombo} 连击**达成！别拦着，今天这个状态的你去跟老外辩论都能占上风。`,
      ],
    };
    pool.push(pickFresh(`hl-combo-${style}`, variants[style]));
  }

  if (summary.fastestReflexMs !== null) {
    const sec = (summary.fastestReflexMs / 1000).toFixed(1);
    const variants = {
      rainbow: [
        `快反窗口最快仅用 **${sec} 秒**就精准接话！这种零迟疑的反应速度，放到真实社交里绝对是全场最会聊天的气氛担当。`,
      ],
      warm: [
        `快反窗口最快只用了 **${sec} 秒**就接上了对话，这已经非常接近真实聊天里的自然条件反射了。`,
      ],
      wild: [
        `快反窗口 **${sec} 秒**秒接老外！这哪是学英语，这是给嘴巴装了双涡轮增压。`,
      ],
    };
    pool.push(pickFresh(`hl-reflex-${style}`, variants[style]));
  }

  if (summary.playbackSelfCount >= 1) {
    const variants = {
      rainbow: [
        `你还大方回放了 **${summary.playbackSelfCount} 次**自己的录音自检——敢直面并打磨自己原声的人，格局和进步速度都是别人的三倍！`,
      ],
      warm: [
        `你今天鼓起勇气回放了 **${summary.playbackSelfCount} 次**自己的录音。很多人最怕听自己说英语，而你愿意温和地倾听并微调，这份清醒和勇气很难得。`,
      ],
      wild: [
        `居然点了 **${summary.playbackSelfCount} 次**回放自己录音！敢直面自己英文原声的人都是狠人，进步速度直接乘以三。`,
      ],
    };
    pool.push(pickFresh(`hl-play-${style}`, variants[style]));
  }

  if (summary.youglishCount >= 1) {
    const variants = {
      rainbow: [
        `你还顺手点开了 **${summary.youglishCount} 次** YouGlish 围观真实老外的表情和语调，懂得用真实语境学语言的人，进步永远最快。`,
      ],
      warm: [
        `你点开了 **${summary.youglishCount} 次** YouGlish 去听真人在视频里怎么说，带着真实画面感记住的语块是最不容易忘的。`,
      ],
      wild: [
        `顺手去 YouGlish 偷师了 **${summary.youglishCount} 次**真实老外原声，把“地道表达搬运工”精神贯彻到骨子里了。`,
      ],
    };
    pool.push(pickFresh(`hl-yg-${style}`, variants[style]));
  }

  if (summary.streakDays >= 2) {
    const variants = {
      rainbow: [
        `加上今天已经连续打卡 **${summary.streakDays} 天**！世界上最可怕的力量就是日复一日的复利，而你正在亲手驾驭它！`,
      ],
      warm: [
        `不知不觉已经连续打卡 **${summary.streakDays} 天**了，每天这几分钟像悄悄浇的水，总有一天会开出让你惊喜的花。`,
      ],
      wild: [
        `连续打卡 **${summary.streakDays} 天**达成！照这个势头，下个月美国小学生见了你都得尊称一声前辈。`,
      ],
    };
    pool.push(pickFresh(`hl-streak-${style}`, variants[style]));
  }

  return pool;
}

function generateDetailedPraise(summary, requestedStyle = 'random') {
  const styles = ['rainbow', 'warm', 'wild'];
  const style = requestedStyle === 'random' || !styles.includes(requestedStyle)
    ? pickFresh('style-roll', styles)
    : requestedStyle;

  const badgeMap = {
    rainbow: '极致彩虹屁',
    warm: '温柔溺爱',
    wild: '脑洞狂吹',
  };

  const persona = {
    style,
    badge: badgeMap[style],
    speaker: pickFresh(`speaker-${style}`, SPEAKERS[style]),
  };

  if (summary.totalActions === 0) {
    const zeroPack = pickFresh(`zero-${style}`, ZERO_ACTION_PACKS[style]);
    return {
      ...persona,
      headline: pickFresh(`headline-${style}`, HEADLINES[style]),
      paragraphs: zeroPack,
    };
  }

  const mins = Math.max(1, Math.round(summary.activeSeconds / 60));
  const totalMouthOpens = Math.max(summary.speakAttempts, summary.dishesServed);

  const timeBucket =
    summary.latestHour !== null && (summary.latestHour >= 22 || summary.latestHour < 5)
      ? 'lateNight'
      : summary.earliestHour !== null && summary.earliestHour >= 5 && summary.earliestHour <= 8
        ? 'morning'
        : 'daytime';

  const openerRaw = pickFresh(`opener-${timeBucket}-${style}`, OPENERS[timeBucket][style]);
  const opener = openerRaw
    .replaceAll('{{lastTime}}', summary.lastTimeStr || '此刻')
    .replaceAll('{{firstTime}}', summary.firstTimeStr || '今天')
    .replaceAll('{{mins}}', String(mins))
    .replaceAll('{{actions}}', String(summary.totalActions));

  const details = [];
  if (totalMouthOpens > 0) details.push(`开口 **${totalMouthOpens} 次**`);
  if (summary.dishesServed > 0) details.push(`完成 **${summary.dishesServed} 句**整块输出`);
  if (summary.listenCount > 0) details.push(`听读原声 **${summary.listenCount} 遍**`);
  if (summary.uniquePhrases > 0) details.push(`练熟 **${summary.uniquePhrases} 条**高频表达`);
  if (summary.diaryCount > 0) details.push(`存档 **${summary.diaryCount} 篇**日记`);

  const paragraphs = [opener];

  if (details.length > 0) {
    const evTpl = pickFresh(`ev-${style}`, EVIDENCE_TEMPLATES[style]);
    paragraphs.push(evTpl.replaceAll('{{details}}', details.join('，')));
  }

  const highlights = buildHighlightSentences(summary, style);
  if (highlights.length > 0) {
    // Shuffle highlights slightly when > 2 so clicking "换一条" surfaces different angles
    const pickedHighlights = highlights.length <= 2 ? highlights : [...highlights].sort(() => Math.random() - 0.5).slice(0, 2);
    paragraphs.push(...pickedHighlights);
  }

  // Always include a rich emotional-value metaphor + closing punchline so praise feels abundant & non-repetitive!
  paragraphs.push(pickFresh(`metaphor-${style}`, METAPHOR_BOOSTERS[style]));
  paragraphs.push(pickFresh(`closing-${style}`, CLOSINGS[style]));

  return {
    ...persona,
    headline: pickFresh(`headline-${style}`, HEADLINES[style]),
    paragraphs,
  };
}

// ===== app.js =====
// =========================================================================
// Minimalist Inline SVG Icons (Zero Emoji Policy)
// =========================================================================

const ICONS = {
  volume: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
  eye: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
  video: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  mic: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
  stop: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  replay: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
  flame: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  zap: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  book: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  award: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
};

function iconSvg(name) {
  return `<span aria-hidden="true">${ICONS[name] || ICONS.check}</span>`;
}

// =========================================================================
// App State
// =========================================================================

const state = {
  recipes: [],
  settings: loadSettings(),
  diaries: [],
  customAudioIds: new Set(),

  mode: 'blindspot',
  indices: { blindspot: 0, template: 0, reflex: 0 },
  templateSlotIdx: 0,
  templateDoneSlots: {},

  blindspotRevealed: false,
  templateRevealed: false,
  reflexHintVisible: false,
  reflexCountdownActive: false,
  reflexStartedAt: null,
  reflexTimerId: null,

  combo: 0,
  speakingSession: null,
  lastRecordingUrl: null,
  autoPassTimer: null,

  reportSelectedDate: getLocalDateKey(),
  reportPraiseStyle: 'random',
  diaryView: 'write', // 'write' | 'archive'
  diaryEditingId: null,
  diarySelectedDate: getLocalDateKey(),
  diaryMood: '开心',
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

  voiceSelect: document.getElementById('voiceSelect'),
  speedToggleBtn: document.getElementById('speedToggleBtn'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),

  windowTabs: [...document.querySelectorAll('.mode-tab')],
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

  reportDialog: document.getElementById('reportDialog'),
  reportDialogBody: document.getElementById('reportDialogBody'),

  diaryDialog: document.getElementById('diaryDialog'),
  diaryTabs: [...document.querySelectorAll('#diaryDialog .diary-tab')],
  diaryArchiveCount: document.getElementById('diaryArchiveCount'),
  diaryWritePane: document.getElementById('diaryWritePane'),
  diaryArchivePane: document.getElementById('diaryArchivePane'),
  diaryEditingBanner: document.getElementById('diaryEditingBanner'),
  diaryEditingLabel: document.getElementById('diaryEditingLabel'),
  diaryCancelEditBtn: document.getElementById('diaryCancelEditBtn'),
  diaryDateInput: document.getElementById('diaryDateInput'),
  diaryMoodBtns: [...document.querySelectorAll('#diaryDialog .mood-pill')],
  diaryChunkChips: document.getElementById('diaryChunkChips'),
  diaryTextarea: document.getElementById('diaryTextarea'),
  diaryCharCount: document.getElementById('diaryCharCount'),
  diarySaveBtn: document.getElementById('diarySaveBtn'),
  diarySearchInput: document.getElementById('diarySearchInput'),
  diaryMoodFilter: document.getElementById('diaryMoodFilter'),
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

function showToast(message, { celebrate = false, duration = 2000 } = {}) {
  const node = document.createElement('div');
  node.className = `toast-pill${celebrate ? ' celebrate' : ''}`;
  node.textContent = message;
  el.toastStack.appendChild(node);
  setTimeout(() => {
    node.style.opacity = '0';
    node.style.transform = 'translateY(-6px)';
    setTimeout(() => node.remove(), 220);
  }, duration);
}

function setWaveLevel(level) {
  el.waveBars.forEach((bar, i) => {
    const waveShape = Math.sin(((i + 1) / (el.waveBars.length + 1)) * Math.PI);
    const jitter = level > 0.04 ? 0.65 + Math.random() * 0.7 : 1;
    const h = Math.max(5, Math.min(22, 5 + level * 20 * waveShape * jitter));
    bar.style.height = `${h.toFixed(1)}px`;
  });
}

function setFeedback(text, tone = 'neutral') {
  if (!text) {
    el.speakFeedback.hidden = true;
    el.speakFeedback.textContent = '';
    return;
  }
  el.speakFeedback.hidden = false;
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

// =========================================================================
// Dictation Check
// =========================================================================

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

    if (userNormWords.join(' ') === tWords.join(' ')) {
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
    el.dictationResult.innerHTML = `全对：<strong>${escapeHtml(bestCand)}</strong>`;
    showToast('听写全对', { celebrate: true });
    return;
  }

  playSoftPop(state.settings.sfxEnabled);
  recordAction('dictation_check', { chunkId: target.recipeId, phrase: target.phrase, hitRate });
  updateHud();

  const remainingBag = new Map();
  bestTargetWords.forEach((w) => remainingBag.set(w, (remainingBag.get(w) || 0) + 1));

  const chipsHtml = rawInput
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => {
      const normParts = normalizeDictationWords(tok);
      const ok =
        normParts.length > 0 &&
        normParts.every((p) => {
          if ((remainingBag.get(p) || 0) > 0) {
            remainingBag.set(p, remainingBag.get(p) - 1);
            return true;
          }
          return false;
        });
      return `<span class="diff-chip ${ok ? 'ok' : 'miss'}">${escapeHtml(tok)}</span>`;
    })
    .join('');

  el.dictationResult.hidden = false;
  el.dictationResult.className = 'dictation-result partial';
  el.dictationResult.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
      <span>命中 ${bestHitCount} / ${bestTargetWords.length}</span>
      <button type="button" class="mini-action-btn" id="dictationRevealBtn">${iconSvg('eye')} 对照答案</button>
    </div>
    <div class="diff-chips">${chipsHtml}</div>
  `;

  document.getElementById('dictationRevealBtn')?.addEventListener('click', () => {
    revealCurrentCardAnswer();
    handleListen(target.phrase, { recipeId: target.recipeId });
  });
}

// =========================================================================
// HUD & Toolbar
// =========================================================================

function updateHud() {
  const today = getDailySummary(getLocalDateKey());
  el.hudDishes.textContent = String(today.dishesServed);
  el.hudActionDot.textContent = String(today.totalActions);
  el.hudCombo.textContent = `x${state.combo}`;
  el.hudComboPill.classList.toggle('combo-hot', state.combo >= 2);

  el.tabCountBlindspot.textContent = String(getRecipesByMode('blindspot').length);
  el.tabCountTemplate.textContent = String(getRecipesByMode('template').length);
  el.tabCountReflex.textContent = String(getRecipesByMode('reflex').length);
}

function populateVoiceSelect(voices) {
  const prevVal = state.settings.voiceName || 'auto';
  el.voiceSelect.innerHTML = `<option value="auto">默认美音</option>`;
  voices.slice(0, 18).forEach((v) => {
    const opt = document.createElement('option');
    opt.value = v.name;
    const clean = v.name.replace(/^Microsoft\s+/i, '').replace(/\s*-\s*English \(United States\)/i, '');
    opt.textContent = clean;
    el.voiceSelect.appendChild(opt);
  });

  if ([...el.voiceSelect.options].some((o) => o.value === prevVal)) {
    el.voiceSelect.value = prevVal;
  }
}

function syncToolbarToggles() {
  const slow = state.settings.speechRate < 0.9;
  el.speedToggleBtn.setAttribute('aria-pressed', String(slow));
  el.speedToggleBtn.textContent = slow ? '0.8x' : '1.0x';

  const sfx = state.settings.sfxEnabled !== false;
  el.sfxToggleBtn.setAttribute('aria-pressed', String(sfx));
}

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
// Stage Rendering (3 Modes, Zero Clutter)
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
    el.stagePillRow.innerHTML = '';
    el.stageProgressText.textContent = '0 / 0';
    el.stageDynamicArea.innerHTML = `<div class="prompt-block"><h2 class="prompt-zh">暂无词条</h2></div>`;
    return;
  }

  const { recipe, index, total } = cur;
  const hasCustom = state.customAudioIds.has(recipe.id);
  const tagsHtml = (recipe.tags || []).map((t) => `<span class="flat-tag">${escapeHtml(t)}</span>`).join('');
  const customBadge = hasCustom ? `<span class="flat-tag lime">自定义原声</span>` : '';

  el.stagePillRow.innerHTML = `${tagsHtml}${customBadge}`;
  el.stageProgressText.textContent = `${index + 1} / ${total}`;

  if (state.mode === 'blindspot') {
    renderBlindspotStage(recipe);
  } else if (state.mode === 'template') {
    renderTemplateStage(recipe);
  } else {
    renderReflexStage(recipe);
  }

  setWaveLevel(0);
  setFeedback('');
}

function renderBlindspotStage(recipe) {
  const youglishUrl = getYouGlishUrl(recipe.en);

  const bodyHtml = !state.blindspotRevealed
    ? `
      <div class="masked-panel">
        <button type="button" class="btn-primary-dark" id="blindspotListenHintBtn">
          ${iconSvg('volume')}
          <span>盲听</span>
        </button>
        <button type="button" class="btn-soft" id="revealBlindspotBtn">
          ${iconSvg('eye')}
          <span>查看表达</span>
        </button>
      </div>
    `
    : `
      <div class="dark-hero-panel">
        <div class="en-row">
          <h3 class="en-phrase">${escapeHtml(recipe.en)}</h3>
          <div class="en-actions">
            <button type="button" class="btn-lime-sm" id="playMainPhraseBtn">
              ${iconSvg('volume')}
              <span>朗读</span>
            </button>
            <a class="btn-ghost-dark" id="youglishLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">
              ${iconSvg('video')}
              <span>YouGlish</span>
            </a>
            <button type="button" class="btn-ghost-dark" id="hideBlindspotBtn" aria-label="遮住答案">
              ${iconSvg('eyeOff')}
            </button>
          </div>
        </div>
      </div>

      <div class="meta-grid">
        ${recipe.insight ? `<div class="meta-tile"><span class="meta-label">画面感</span>${escapeHtml(recipe.insight)}</div>` : ''}
        ${recipe.trap ? `<div class="meta-tile trap"><span class="meta-label">中式误区</span>${escapeHtml(recipe.trap)}</div>` : ''}
        ${
          recipe.bonusEn
            ? `
          <div class="meta-tile full">
            <div><span class="meta-label">${escapeHtml(recipe.bonusZh || '延伸')}</span><strong>${escapeHtml(recipe.bonusEn)}</strong></div>
            <button type="button" class="mini-action-btn" id="playBonusBtn">${iconSvg('volume')} 听读</button>
          </div>`
            : ''
        }
        ${
          recipe.dialoguePrompt
            ? `
          <div class="meta-tile full">
            <div>
              <span class="meta-label">语境对话</span>
              <div><strong>${escapeHtml(recipe.dialoguePrompt)}</strong></div>
              <div style="color:var(--ink-muted); font-size:0.8rem;">${escapeHtml(recipe.dialoguePromptZh || '')}</div>
            </div>
            <button type="button" class="mini-action-btn" id="playDialogueBtn">${iconSvg('volume')} 听读</button>
          </div>`
            : ''
        }
      </div>
    `;

  el.stageDynamicArea.innerHTML = `
    <div class="prompt-block">
      <h2 class="prompt-zh">${escapeHtml(recipe.zhPrompt)}</h2>
      ${recipe.zhSub ? `<p class="prompt-sub">${escapeHtml(recipe.zhSub)}</p>` : ''}
    </div>
    ${bodyHtml}
  `;

  document.getElementById('revealBlindspotBtn')?.addEventListener('click', () => {
    state.blindspotRevealed = true;
    playSoftPop(state.settings.sfxEnabled);
    recordAction('reveal_answer', { chunkId: recipe.id, phrase: recipe.en });
    updateHud();
    renderBlindspotStage(recipe);
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('hideBlindspotBtn')?.addEventListener('click', () => {
    state.blindspotRevealed = false;
    playSoftPop(state.settings.sfxEnabled);
    renderBlindspotStage(recipe);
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
    `<span class="slot-hl">${escapeHtml(activeSlot.topping)}</span>`
  );

  const headCardHtml = !isRevealed
    ? `
      <div class="template-head-card">
        <div class="template-zh-title">${escapeHtml(recipe.frameZh || '')}</div>
        <span class="template-masked-bar">${iconSvg('eyeOff')} 骨架已隐藏</span>
      </div>
    `
    : `
      <div class="template-head-card">
        <div class="template-zh-title">${escapeHtml(recipe.frameZh || '')}</div>
        <p class="template-frame-text">${frameVisual}</p>
        ${recipe.grammarTip ? `<p class="template-tip">${escapeHtml(recipe.grammarTip)}</p>` : ''}
      </div>
    `;

  const stepsHtml = slots
    .map((s, i) => {
      const isDone = doneSet.has(i);
      const isActive = i === slotIdx;
      const label = isDone ? s.topping : s.zh;
      return `
        <button type="button" class="step-pill${isActive ? ' active' : ''}${isDone ? ' done' : ''}" data-slot-idx="${i}">
          <span class="step-pill-dot">${isDone ? iconSvg('check') : i + 1}</span>
          <span class="step-label-text">${escapeHtml(label)}</span>
        </button>`;
    })
    .join('');

  const youglishUrl = getYouGlishUrl(activeSlot.en);

  const orderBodyHtml = !isRevealed
    ? `
      <div class="masked-panel">
        <button type="button" class="btn-primary-dark" id="blindListenSlotBtn">
          ${iconSvg('volume')}
          <span>盲听</span>
        </button>
        <button type="button" class="btn-soft" id="revealTemplateBtn">
          ${iconSvg('eye')}
          <span>查看表达</span>
        </button>
      </div>
    `
    : `
      <div class="dark-hero-panel">
        <div class="en-row">
          <h3 class="en-phrase">${escapeHtml(activeSlot.en)}</h3>
          <div class="en-actions">
            <button type="button" class="btn-lime-sm" id="playSlotBtn">
              ${iconSvg('volume')}
              <span>朗读</span>
            </button>
            <a class="btn-ghost-dark" id="youglishSlotLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">
              ${iconSvg('video')}
              <span>YouGlish</span>
            </a>
            <button type="button" class="btn-ghost-dark" id="hideTemplateBtn" aria-label="遮住答案">
              ${iconSvg('eyeOff')}
            </button>
          </div>
        </div>
      </div>
    `;

  el.stageDynamicArea.innerHTML = `
    ${headCardHtml}
    <div class="step-strip" role="list" aria-label="替换场景">${stepsHtml}</div>
    <div class="prompt-block" style="padding-top:4px;">
      <h2 class="prompt-zh">${escapeHtml(activeSlot.zh)}</h2>
    </div>
    ${orderBodyHtml}
  `;

  el.stageDynamicArea.querySelectorAll('.step-pill').forEach((btn) => {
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
  const initialLetter = (recipe.speakerName || 'A').slice(0, 1).toUpperCase();
  const altsHtml = (recipe.alts || [])
    .map((alt) => `<button type="button" class="alt-chip" data-alt-say="${escapeHtml(alt)}">${iconSvg('volume')} ${escapeHtml(alt)}</button>`)
    .join('');

  const answerHtml = !state.reflexHintVisible
    ? `
      <div class="masked-panel">
        <button type="button" class="btn-soft" id="peekReflexBtn">
          ${iconSvg('eye')}
          <span>参考接话</span>
        </button>
      </div>
    `
    : `
      <div class="dark-hero-panel">
        <div class="en-row">
          <h3 class="en-phrase">${escapeHtml(recipe.en)}</h3>
          <div class="en-actions">
            <button type="button" class="btn-lime-sm" id="playReflexAnsBtn">${iconSvg('volume')} 朗读</button>
            <a class="btn-ghost-dark" id="youglishReflexLink" href="${youglishUrl}" target="_blank" rel="noopener noreferrer">${iconSvg('video')} YouGlish</a>
            <button type="button" class="btn-ghost-dark" id="hideReflexBtn" aria-label="遮住答案">${iconSvg('eyeOff')}</button>
          </div>
        </div>
        ${altsHtml ? `<div class="alts-strip">${altsHtml}</div>` : ''}
      </div>
    `;

  el.stageDynamicArea.innerHTML = `
    <div class="reflex-card">
      <div class="reflex-top">
        <span class="speaker-chip">
          <span class="speaker-avatar" aria-hidden="true">${escapeHtml(initialLetter)}</span>
          <span>${escapeHtml(recipe.speakerName || 'Alex')}</span>
        </span>
        <button type="button" class="btn-lime-sm" id="startReflexBtn">
          ${iconSvg('video')}
          <span>开始 3 秒挑战</span>
        </button>
      </div>
      <p class="friend-en">${escapeHtml(recipe.incomingEn)}</p>
      <p class="friend-zh">${escapeHtml(recipe.incomingZh || '')}</p>
      <div class="timer-row">
        <div class="timer-track"><div class="timer-fill" id="reflexBarFill" style="transform: scaleX(1);"></div></div>
        <span class="timer-num" id="reflexSecondsLeft">3.5s</span>
      </div>
    </div>

    <div class="prompt-block" style="padding-top:2px;">
      <span class="flat-tag lime" style="margin-bottom:8px;">${escapeHtml(recipe.mood || '快反')}</span>
      <h2 class="prompt-zh">${escapeHtml(recipe.zhIntent)}</h2>
    </div>

    ${answerHtml}
  `;

  document.getElementById('startReflexBtn')?.addEventListener('click', async () => {
    clearReflexTimer();
    const secEl = document.getElementById('reflexSecondsLeft');
    const fillEl = document.getElementById('reflexBarFill');
    if (fillEl) fillEl.style.transform = 'scaleX(1)';
    if (secEl) secEl.textContent = '...';

    await handleListen(recipe.incomingEn, { recipeId: null, randomizeFriend: true });

    const totalMs = 3500;
    state.reflexStartedAt = performance.now();
    state.reflexCountdownActive = true;
    let lastWholeSec = 4;

    if (!state.speakingSession) startSpeaking();

    state.reflexTimerId = setInterval(() => {
      const elapsed = performance.now() - state.reflexStartedAt;
      const remain = Math.max(0, totalMs - elapsed);
      if (fillEl) fillEl.style.transform = `scaleX(${(remain / totalMs).toFixed(3)})`;
      if (secEl) secEl.textContent = `${(remain / 1000).toFixed(1)}s`;

      const wholeSec = Math.ceil(remain / 1000);
      if (wholeSec < lastWholeSec && wholeSec > 0) {
        lastWholeSec = wholeSec;
        playTick(wholeSec <= 1, state.settings.sfxEnabled);
      }

      if (remain <= 0) {
        clearReflexTimer();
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

  document.getElementById('hideReflexBtn')?.addEventListener('click', () => {
    state.reflexHintVisible = false;
    playSoftPop(state.settings.sfxEnabled);
    renderReflexStage(recipe);
  });

  document.getElementById('playReflexAnsBtn')?.addEventListener('click', () => {
    handleListen(recipe.en, { recipeId: recipe.id });
  });

  document.getElementById('youglishReflexLink')?.addEventListener('click', () => {
    recordAction('youglish_click', { chunkId: recipe.id, phrase: recipe.en });
    updateHud();
  });

  el.stageDynamicArea.querySelectorAll('.alt-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleListen(btn.dataset.altSay, { recipeId: null });
    });
  });
}

// =========================================================================
// Speaking Flow & Pass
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
  updateHud();

  if (state.mode === 'blindspot' && !state.blindspotRevealed) {
    state.blindspotRevealed = true;
    const cur = getCurrentRecipe();
    if (cur) renderBlindspotStage(cur.recipe);
  } else if (state.mode === 'reflex' && !state.reflexHintVisible) {
    state.reflexHintVisible = true;
    const cur = getCurrentRecipe();
    if (cur) renderReflexStage(cur.recipe);
  }

  const speedText = reactionMs && reactionMs < 10000 ? ` · ${(reactionMs / 1000).toFixed(1)}s` : '';
  const comboText = state.combo >= 2 ? ` · ${state.combo}连击` : '';
  showToast(`完成${comboText}${speedText}`, { celebrate: true });

  setFeedback(
    method === 'voice' && recognized ? `已识别：“${recognized}”` : `已完成：“${target.phrase}”`,
    'success'
  );

  if (state.mode === 'template') {
    const cur = getCurrentRecipe();
    if (cur) {
      state.templateRevealed = true;
      renderTemplateStage(cur.recipe);
      if (frameCompleted) {
        showToast('本组模板全部完成', { celebrate: true, duration: 2400 });
      } else {
        setTimeout(() => {
          const latest = getCurrentRecipe();
          if (state.mode === 'template' && latest && latest.recipe.id === target.recipeId) {
            state.templateSlotIdx = (state.templateSlotIdx + 1) % target.totalSlots;
            state.templateRevealed = false;
            clearDictationPad();
            renderTemplateStage(latest.recipe);
          }
        }, 1100);
      }
    }
  }
}

function resetMicButton() {
  el.micBtn.classList.remove('recording');
  el.micBtnIcon.innerHTML = ICONS.mic;
  el.micBtnLabel.textContent = '开口说';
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
  el.micBtnIcon.innerHTML = ICONS.stop;
  el.micBtnLabel.textContent = '结束录音';
  setFeedback('正在聆听...', 'neutral');

  let matchedDuringInterim = false;

  const session = new SpeakingSession({
    onVolume: (level) => setWaveLevel(level),
    onInterim: (text) => {
      if (!text) return;
      setFeedback(`“${text}”`, 'neutral');
      if (!matchedDuringInterim) {
        const res = evaluateSpokenMatch(text, target.phrase, target.keywords, target.alts);
        if (res.matched) {
          matchedDuringInterim = true;
          clearTimeout(state.autoPassTimer);
          state.autoPassTimer = setTimeout(() => {
            if (state.speakingSession === session) session.stop();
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
        setFeedback(`已录音 ${(voicedMs / 1000).toFixed(1)}s，可回放或点击「已说出口」`, 'encourage');
      } else if (recognized) {
        setFeedback(`识别到 “${recognized}”，可再试一次或点击「已说出口」`, 'encourage');
      } else {
        setFeedback('声音较轻，请靠近麦克风重试', 'encourage');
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

// =========================================================================
// Navigation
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
// Modal 1: Report & Praise Bento Dashboard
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
    .map(
      (d) => `
      <button type="button" class="day-pill${d.done ? ' done' : ''}${d.dateKey === dateKey ? ' active' : ''}" data-day-key="${d.dateKey}">
        <span class="day-pill-check">${d.done ? iconSvg('check') : ''}</span>
        <span>${escapeHtml(d.shortWeek)}</span>
      </button>`
    )
    .join('');

  const praiseParagraphsHtml = praise.paragraphs.map((p) => `<p>${renderBoldMarkdown(p)}</p>`).join('');

  const badgesHtml = badges.length
    ? badges
        .map(
          (b) => `
        <div class="badge-chip">
          <span class="badge-icon-dot">${iconSvg(b.icon)}</span>
          <span>${escapeHtml(b.name)}</span>
          <span class="badge-sub">${escapeHtml(b.desc)}</span>
        </div>`
        )
        .join('')
    : `<p class="muted-meta" style="margin:0;">完成任意练习即可解锁当日徽章</p>`;

  const timelineHtml = summary.recentEvents.length
    ? summary.recentEvents
        .map((ev) => {
          const item = describeEvent(ev);
          return `<li><span class="timeline-time">${item.time}</span>${iconSvg(item.icon)}<span>${escapeHtml(item.text)}</span></li>`;
        })
        .join('')
    : `<li><span class="muted-meta">当日暂无操作记录</span></li>`;

  el.reportDialogBody.innerHTML = `
    <div class="goal-hero-card">
      <div class="goal-hero-top">
        <div>
          <div class="goal-hero-title">${dateKey === getLocalDateKey() ? '今日进度' : dateKey}</div>
          <div style="font-size:0.78rem; color:var(--ink-on-dark-muted); margin-top:2px;">连续打卡 ${summary.streakDays} 天 · 互动 ${summary.totalActions} 次</div>
        </div>
        <span class="goal-rank-pill">${escapeHtml(rank.level)} · ${escapeHtml(rank.title)}</span>
      </div>
      <div class="week-strip" aria-label="近7天打卡">${weekHtml}</div>
    </div>

    <div class="praise-card">
      <div class="praise-top">
        <div class="praise-mode-group" role="group" aria-label="夸夸风格">
          <button type="button" class="praise-style-btn" data-praise-style="random" aria-pressed="${praiseStyle === 'random'}">随机</button>
          <button type="button" class="praise-style-btn" data-praise-style="rainbow" aria-pressed="${praiseStyle === 'rainbow'}">彩虹屁</button>
          <button type="button" class="praise-style-btn" data-praise-style="warm" aria-pressed="${praiseStyle === 'warm'}">温柔</button>
          <button type="button" class="praise-style-btn" data-praise-style="wild" aria-pressed="${praiseStyle === 'wild'}">脑洞</button>
        </div>
        <button type="button" class="mini-action-btn" id="rerollPraiseBtn">${iconSvg('refresh')} 换一条</button>
      </div>
      <div class="praise-speaker-meta">
        <span class="flat-tag lime">${escapeHtml(praise.badge)}</span>
        <span class="praise-speaker-name">${escapeHtml(praise.speaker)}</span>
      </div>
      <h2 class="praise-headline">${escapeHtml(praise.headline)}</h2>
      <div class="praise-paragraphs">${praiseParagraphsHtml}</div>
    </div>

    <div class="bento-stats">
      <div class="bento-card lime">
        <div class="bento-num">${summary.dishesServed}</div>
        <div class="bento-label">完成输出</div>
      </div>
      <div class="bento-card dark">
        <div class="bento-num">${Math.max(summary.speakAttempts, summary.dishesServed)}</div>
        <div class="bento-label">开口次数</div>
      </div>
      <div class="bento-card">
        <div class="bento-num">${summary.listenCount}</div>
        <div class="bento-label">听读原声</div>
      </div>
      <div class="bento-card">
        <div class="bento-num">${summary.maxCombo > 0 ? `x${summary.maxCombo}` : `${mins}m`}</div>
        <div class="bento-label">${summary.maxCombo > 0 ? `最高连击 · ${mins}分` : '专注时长'}</div>
      </div>
    </div>

    <div class="section-label">当日徽章</div>
    <div class="badges-grid">${badgesHtml}</div>

    <details class="timeline-details">
      <summary>操作明细（${summary.recentEvents.length}）</summary>
      <ul class="timeline-list">${timelineHtml}</ul>
    </details>

    <div style="margin-top:14px;">
      <button type="button" class="btn-primary-dark" id="reportToDiaryBtn" style="width:100%;">
        ${iconSvg('pen')}
        <span>写今日日记</span>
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
// Modal 2: Daily Diary
// =========================================================================

function syncDiaryMoodButtons() {
  el.diaryMoodBtns.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mood === state.diaryMood));
  });
}

function updateDiaryCharCount() {
  const len = (el.diaryTextarea.value || '').trim().length;
  el.diaryCharCount.textContent = `${len} 字`;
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

function switchDiaryView(view) {
  state.diaryView = view;
  el.diaryTabs.forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.diaryView === view));
  });
  el.diaryWritePane.hidden = view !== 'write';
  el.diaryArchivePane.hidden = view !== 'archive';
  if (view === 'archive') renderDiaryArchive();
}

function resetDiaryComposer(dateKey = getLocalDateKey()) {
  state.diaryEditingId = null;
  state.diarySelectedDate = dateKey;
  state.diaryMood = '开心';
  el.diaryDateInput.value = dateKey;
  el.diaryTextarea.value = '';
  el.diaryEditingBanner.hidden = true;
  el.diarySaveBtn.textContent = '存档';
  syncDiaryMoodButtons();
  updateDiaryCharCount();
}

function startRevisingDiaryEntry(entryId) {
  const entry = state.diaries.find((d) => d.id === entryId);
  if (!entry) return;
  state.diaryEditingId = entry.id;
  state.diarySelectedDate = entry.dateKey || getLocalDateKey();
  state.diaryMood = ['开心', '专注', '平静', '疲惫', '吐槽'].includes(entry.mood) ? entry.mood : '开心';
  el.diaryDateInput.value = state.diarySelectedDate;
  el.diaryTextarea.value = entry.text || '';
  el.diaryEditingBanner.hidden = false;
  el.diaryEditingLabel.textContent = `修订 ${entry.dateKey} ${formatClockTime(entry.createdAt)}（自动保留历史版本）`;
  el.diarySaveBtn.textContent = '保存新版本';
  syncDiaryMoodButtons();
  updateDiaryCharCount();
  switchDiaryView('write');
  el.diaryTextarea.focus();
}

function renderDiaryArchive() {
  el.diaryArchiveCount.textContent = String(state.diaries.length);

  const query = (el.diarySearchInput?.value || '').trim().toLowerCase();
  const moodFilter = el.diaryMoodFilter?.value || 'all';

  const filtered = state.diaries.filter((entry) => {
    if (moodFilter !== 'all' && entry.mood !== moodFilter) return false;
    if (query) {
      const hay = `${entry.dateKey} ${entry.mood} ${entry.text} ${(entry.history || []).map((h) => h.text).join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    el.diaryArchiveList.classList.add('empty');
    el.diaryArchiveList.innerHTML = `<p class="muted-meta" style="margin:8px 0;">${state.diaries.length ? '没有匹配的往期记录' : '暂无存档，写完第一篇就会出现在这里'}</p>`;
    return;
  }

  el.diaryArchiveList.classList.remove('empty');
  el.diaryArchiveList.innerHTML = filtered
    .map((entry, idx) => {
      const serial = state.diaries.length - state.diaries.indexOf(entry);
      const timeLabel = `${entry.dateKey} · ${formatClockTime(entry.createdAt)}`;
      const snap = entry.snapshot;
      const snapHtml = snap
        ? `<span class="flat-tag lime">当日输出 ${snap.dishesServed} · 连续 ${snap.streakDays} 天</span>`
        : '';
      const history = entry.history || [];
      const historyHtml = history.length
        ? `
          <details class="diary-history-details">
            <summary>修订溯源（${history.length} 个历史版本）</summary>
            ${history
              .map(
                (h, hIdx) => `
              <div class="diary-history-item">
                <div class="diary-history-time">v${history.length - hIdx} · ${escapeHtml(getLocalDateKey(new Date(h.savedAt)))} ${formatClockTime(h.savedAt)} · ${escapeHtml(h.mood || '')}</div>
                <div class="diary-history-text">${escapeHtml(h.text)}</div>
              </div>`
              )
              .join('')}
          </details>`
        : '';

      return `
        <article class="diary-node" data-entry-id="${escapeHtml(entry.id)}">
          <div class="diary-entry-card">
            <div class="diary-entry-head">
              <span class="diary-entry-time">#${serial} · ${escapeHtml(timeLabel)}</span>
              <div class="diary-entry-meta">
                <span class="flat-tag">${escapeHtml(entry.mood || '开心')}</span>
                ${snapHtml}
              </div>
            </div>
            <p class="diary-entry-body">${escapeHtml(entry.text)}</p>
            ${historyHtml}
            <div class="diary-entry-foot">
              <span class="muted-meta">${(entry.text || '').trim().length} 字${entry.updatedAt && entry.updatedAt !== entry.createdAt ? ` · 修订于 ${formatClockTime(entry.updatedAt)}` : ''}</span>
              <div class="btn-group">
                <button type="button" class="mini-action-btn" data-diary-act="revise" data-id="${escapeHtml(entry.id)}">${iconSvg('edit')} 修订</button>
                <button type="button" class="mini-action-btn" data-diary-act="delete" data-id="${escapeHtml(entry.id)}">${iconSvg('trash')}</button>
              </div>
            </div>
          </div>
        </article>`;
    })
    .join('');

  el.diaryArchiveList.querySelectorAll('[data-diary-act="revise"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSoftPop(state.settings.sfxEnabled);
      startRevisingDiaryEntry(btn.dataset.id);
    });
  });

  el.diaryArchiveList.querySelectorAll('[data-diary-act="delete"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!window.confirm('删除这条日记存档？')) return;
      state.diaries = state.diaries.filter((d) => d.id !== btn.dataset.id);
      saveDiaries(state.diaries);
      scheduleServerBackup();
      renderDiaryArchive();
      showToast('已删除存档');
    });
  });
}

function openDiaryForDate(dateKey = getLocalDateKey()) {
  state.diaries = loadDiaries();
  el.diaryArchiveCount.textContent = String(state.diaries.length);
  renderDiaryChunkChips();
  resetDiaryComposer(dateKey);
  switchDiaryView('write');
  el.diaryDialog.showModal();
}

// =========================================================================
// Modal 3: Chunk Library Manager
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
    el.labelRecipeZh.textContent = '中文表达';
    el.labelExtra1.textContent = '画面拆解（可选）';
    el.labelExtra2.textContent = '延伸表达（可选）';
  } else if (cat === 'reflex') {
    el.labelRecipeZh.textContent = '接话意图';
    el.labelExtra1.textContent = '对方台词（可选）';
    el.labelExtra2.textContent = '同款替换（/ 分隔）';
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
    blindspot: '盲区',
    template: '模板',
    reflex: '快反',
  };

  el.recipeList.innerHTML = list
    .map((r) => {
      const hasAudio = state.customAudioIds.has(r.id);
      const titleEn = r.category === 'template' ? r.frame : r.en;
      const titleZh =
        r.category === 'template'
          ? `${r.frameZh || ''} · ${(r.slots || []).length}句`
          : r.category === 'blindspot'
            ? r.zhPrompt
            : r.zhIntent;
      const previewPhrase = r.category === 'template' ? r.slots?.[0]?.en || r.frame : r.en;

      return `
        <div class="recipe-item" data-id="${escapeHtml(r.id)}">
          <div class="recipe-item-main">
            <div style="display:flex; gap:6px; align-items:center; margin-bottom:4px;">
              <span class="flat-tag">${catTag[r.category]}</span>
              ${hasAudio ? '<span class="flat-tag lime">原声</span>' : ''}
            </div>
            <div class="recipe-item-en">${escapeHtml(titleEn)}</div>
            <div class="recipe-item-zh">${escapeHtml(titleZh)}</div>
          </div>
          <div class="recipe-item-actions">
            <button type="button" class="mini-action-btn" data-act="play" data-phrase="${escapeHtml(previewPhrase)}" data-id="${escapeHtml(r.id)}">${iconSvg('volume')}</button>
            <label class="mini-action-btn" title="绑定本地音频">
              <span>${hasAudio ? '换原声' : '原声'}</span>
              <input type="file" accept="audio/*" data-act="upload-audio" data-id="${escapeHtml(r.id)}" data-phrase="${escapeHtml(titleEn)}" />
            </label>
            ${hasAudio ? `<button type="button" class="mini-action-btn" data-act="clear-audio" data-id="${escapeHtml(r.id)}">删原声</button>` : ''}
            <button type="button" class="mini-action-btn" data-act="edit" data-id="${escapeHtml(r.id)}" aria-label="编辑">${iconSvg('edit')}</button>
            <button type="button" class="mini-action-btn" data-act="delete" data-id="${escapeHtml(r.id)}" aria-label="删除">${iconSvg('trash')}</button>
          </div>
        </div>`;
    })
    .join('');

  el.recipeList.querySelectorAll('[data-act="play"]').forEach((btn) => {
    btn.addEventListener('click', () => handleListen(btn.dataset.phrase, { recipeId: btn.dataset.id }));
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
      showToast('已绑定原声', { celebrate: true });
    });
  });

  el.recipeList.querySelectorAll('[data-act="clear-audio"]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await deleteCustomAudio(btn.dataset.id);
      state.customAudioIds = await listCustomAudioIds();
      renderRecipeManagerList();
      renderStage();
      showToast('已恢复默认朗读');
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
      if (!window.confirm(`删除「${target.en || target.frame}」？`)) return;
      state.recipes = state.recipes.filter((x) => x.id !== btn.dataset.id);
      saveRecipes(state.recipes);
      await deleteCustomAudio(btn.dataset.id);
      state.customAudioIds = await listCustomAudioIds();
      scheduleServerBackup();
      updateHud();
      renderRecipeManagerList();
      renderStage();
      showToast('已删除');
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
// Events & Instant Synchronous Boot (0ms button responsiveness on mobile!)
// =========================================================================

function bindEvents() {
  el.windowTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchMode(tab.dataset.mode));
  });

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
  });

  el.prevCardBtn.addEventListener('click', () => stepCard(-1));
  el.nextCardBtn.addEventListener('click', () => stepCard(1));
  el.randomCardBtn.addEventListener('click', randomCard);

  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Space' || e.repeat) return;
    if (el.reportDialog.open || el.recipeDialog.open || el.diaryDialog.open) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') return;
    e.preventDefault();
    startSpeaking();
  });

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

  el.openReportBtn.addEventListener('click', () => {
    recordAction('view_report', {});
    renderReportDialog(getLocalDateKey(), state.settings.praiseStyle || 'random');
    el.reportDialog.showModal();
  });

  el.openDiaryBtn.addEventListener('click', () => {
    openDiaryForDate(getLocalDateKey());
  });

  el.diaryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      playSoftPop(state.settings.sfxEnabled);
      switchDiaryView(tab.dataset.diaryView);
    });
  });

  el.diaryCancelEditBtn.addEventListener('click', () => {
    resetDiaryComposer(getLocalDateKey());
    playSoftPop(state.settings.sfxEnabled);
  });

  el.diaryMoodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.diaryMood = btn.dataset.mood;
      syncDiaryMoodButtons();
      playSoftPop(state.settings.sfxEnabled);
    });
  });

  el.diaryTextarea.addEventListener('input', updateDiaryCharCount);
  el.diarySearchInput.addEventListener('input', renderDiaryArchive);
  el.diaryMoodFilter.addEventListener('change', renderDiaryArchive);

  el.diarySaveBtn.addEventListener('click', () => {
    const text = (el.diaryTextarea.value || '').trim();
    const dateKey = el.diaryDateInput.value || getLocalDateKey();
    if (!text) {
      el.diaryTextarea.focus();
      return;
    }

    const now = Date.now();
    if (state.diaryEditingId) {
      const idx = state.diaries.findIndex((d) => d.id === state.diaryEditingId);
      if (idx !== -1) {
        const old = state.diaries[idx];
        const history = Array.isArray(old.history) ? [...old.history] : [];
        if (old.text !== text || old.mood !== state.diaryMood) {
          history.unshift({
            text: old.text,
            mood: old.mood,
            savedAt: old.updatedAt || old.createdAt,
          });
        }
        state.diaries[idx] = {
          ...old,
          dateKey,
          mood: state.diaryMood,
          text,
          updatedAt: now,
          history,
        };
      }
      saveDiaries(state.diaries);
      scheduleServerBackup();
      playKitchenBell(1, state.settings.sfxEnabled);
      showToast('已保存新版本（旧版已留档）', { celebrate: true });
      resetDiaryComposer(getLocalDateKey());
      switchDiaryView('archive');
      return;
    }

    // Append a brand-new archived entry every single time!
    const daySummary = getDailySummary(dateKey);
    const entry = {
      id: `diary-${now}-${Math.random().toString(36).slice(2, 6)}`,
      dateKey,
      createdAt: now,
      updatedAt: now,
      mood: state.diaryMood,
      text,
      snapshot: {
        dishesServed: daySummary.dishesServed,
        speakAttempts: Math.max(daySummary.speakAttempts, daySummary.dishesServed),
        streakDays: daySummary.streakDays,
      },
      history: [],
    };
    state.diaries.unshift(entry);
    saveDiaries(state.diaries);
    recordAction('diary_write', { mood: state.diaryMood, chars: text.length });
    scheduleServerBackup();
    updateHud();
    el.diaryArchiveCount.textContent = String(state.diaries.length);
    resetDiaryComposer(getLocalDateKey());
    playKitchenBell(1, state.settings.sfxEnabled);
    showToast(`已存档 #${state.diaries.length}`, { celebrate: true });
    switchDiaryView('archive');
  });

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
      const frameZh = el.tplFrameZh.value.trim() || '自定义模板';
      const lines = el.tplSlots.value.split('\n').map((l) => l.trim()).filter(Boolean);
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
        showToast('请按「中文 | 槽位词 | 英文」格式填写');
        return;
      }

      newRecipe = {
        id,
        category: 'template',
        frame,
        frameZh,
        grammarTip: existing?.grammarTip || '',
        tags: existing?.tags || ['自定义'],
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
        bonusZh: el.recipeExtra2.value.trim() ? '延伸' : '',
        dialoguePrompt: existing?.dialoguePrompt || '',
        dialoguePromptZh: existing?.dialoguePromptZh || '',
        keywords: extractKeywords(en),
        tags: existing?.tags || ['自定义'],
      };
    } else {
      const en = el.recipeEn.value.trim();
      const alts = el.recipeExtra2.value.split('/').map((s) => s.trim()).filter(Boolean);
      newRecipe = {
        id,
        category: 'reflex',
        mood: existing?.mood || '快反',
        speakerName: existing?.speakerName || 'Alex',
        incomingEn: el.recipeExtra1.value.trim() || 'Guess what just happened to me today!',
        incomingZh: existing?.incomingZh || '',
        zhIntent: el.recipeZh.value.trim(),
        en,
        alts,
        keywords: extractKeywords([en, ...alts].join(' ')),
        tags: existing?.tags || ['自定义'],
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
    showToast('已保存', { celebrate: true });
  });

  el.exportDataBtn.addEventListener('click', () => {
    const json = exportAllDataJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chunk-backup-${getLocalDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('已导出备份');
  });

  el.importDataInput.addEventListener('change', async () => {
    const file = el.importDataInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importAllDataJson(text);
      state.recipes = loadRecipes();
      state.settings = loadSettings();
      state.diaries = loadDiaries();
      syncToolbarToggles();
      updateHud();
      renderRecipeManagerList();
      renderStage();
      showToast('已导入恢复', { celebrate: true });
    } catch {
      showToast('备份文件格式有误');
    } finally {
      el.importDataInput.value = '';
    }
  });

  el.resetDefaultBtn.addEventListener('click', () => {
    if (!window.confirm('恢复默认词库？（练习记录与日记会保留）')) return;
    state.recipes = structuredClone(DEFAULT_RECIPES);
    saveRecipes(state.recipes);
    scheduleServerBackup();
    updateHud();
    renderRecipeManagerList();
    renderStage();
    showToast('已恢复默认词库');
  });

  installDialogLightDismissFallback();
  installAccessibleFormAriaSync(el.recipeForm);
}

function boot() {
  // Synchronous instant boot so every button works at 0ms on every mobile browser
  state.recipes = loadRecipes();
  state.settings = loadSettings();
  state.diaries = loadDiaries();

  initVoices(populateVoiceSelect);
  syncToolbarToggles();
  bindEvents();

  startActiveTimeTracker();
  recordAction('session_open', {});

  updateHud();
  renderStage();

  // Non-blocking background hydration for local server & IndexedDB custom audio
  listCustomAudioIds().then((ids) => {
    state.customAudioIds = ids;
    if (ids.size > 0) renderStage();
  });

  tryHydrateFromServerBackup().then((hydrated) => {
    if (hydrated) {
      state.recipes = loadRecipes();
      state.settings = loadSettings();
      state.diaries = loadDiaries();
      updateHud();
      renderStage();
    }
  });
}

boot();
})();
