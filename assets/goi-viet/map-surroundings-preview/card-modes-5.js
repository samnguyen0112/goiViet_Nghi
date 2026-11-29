/* Preview-5 table modes, short folk challenges and journey honours. */
(function () {
  'use strict';

  const STORAGE_KEY = 'goiviet-play-mode';
  const MODES = ['gentle', 'festive'];
  const byId = id => document.getElementById(id);
  const lang = () => (window.GoiVietI18n ? window.GoiVietI18n.lang() : 'vi');
  const T = (key, vars) => (window.GoiVietI18n ? window.GoiVietI18n.t(key, vars) : key);

  // Duration in seconds keeps the countdown aligned with the activity in both languages.
  const FESTIVE_POOL = [
    {
      id: 'rao-dac-san',
      cat: { vi: 'Khẩu nghệ', en: 'Street Call' },
      topics: ['Món ăn'],
      seconds: 15,
      vi: "Nói một câu giới thiệu một món ngon gợi nhớ {place}. Ai muốn có thể kể món mình nghĩ tới.",
      en: "Give a one-line introduction to a dish that reminds you of {place}. Anyone who wants to can share a dish of their own."
    },
    {
      id: 'ca-dao-noi',
      cat: { vi: 'Khẩu nghệ', en: 'Folk Verse' },
      topics: ['Văn hóa', 'Địa danh'],
      seconds: 20,
      vi: "Ai nhớ một câu ca dao về quê hương có thể nói câu đầu để cả nhà cùng nối. Bạn cũng có thể góp một từ gợi nhớ quê mình.",
      en: "If you know a folk verse about home, start it and let the family join in. You can also share one word that reminds you of home."
    },
    {
      id: 'huong-dan-vien',
      cat: { vi: 'Khẩu nghệ', en: 'Tour Guide' },
      topics: ['Địa danh', 'Nét đẹp'],
      seconds: 20,
      vi: "Làm hướng dẫn viên tại chỗ: kể một điều bạn muốn cả nhà cùng xem ở {place}.",
      en: "Play tour guide from your seat. Share one thing you would like the family to see in {place}."
    },
    {
      id: 'dong-dao-nhanh',
      cat: { vi: 'Khẩu nghệ', en: 'Quick Rhyme' },
      topics: ['Văn hóa'],
      seconds: 15,
      vi: "Ai muốn có thể nói một lời chúc ngắn hoặc góp một câu đồng dao mình nhớ.",
      en: "Anyone who wants to can share a short wish or a line from a rhyme they remember."
    },
    {
      id: 'dien-mon-an',
      cat: { vi: 'Sân khấu', en: 'Mime' },
      topics: ['Món ăn'],
      seconds: 15,
      vi: "Dùng vài động tác tay để gợi một món ngon ở {place}. Ai muốn có thể đoán cùng.",
      en: "Use a few hand gestures to suggest a dish from {place}. Anyone who wants to can guess."
    },
    {
      id: 'tao-dang-di-san',
      cat: { vi: 'Sân khấu', en: 'Table Pose' },
      topics: ['Địa danh', 'Nét đẹp'],
      seconds: 10,
      vi: "Dùng tay hoặc lời nói để gợi một hình dáng bạn nhớ ở {place}, chẳng hạn mái nhà, ngọn núi hay nhịp cầu.",
      en: "Use your hands or words to suggest a shape you remember from {place}, like a roof, a mountain or a bridge."
    },
    {
      id: 'nghe-thu-cong',
      cat: { vi: 'Sân khấu', en: 'Craft Mime' },
      topics: ['Nét đẹp', 'Văn hóa'],
      seconds: 15,
      vi: "Dùng tay gợi một động tác của nghề thủ công để mọi người đoán, chẳng hạn vuốt gốm hoặc dệt vải.",
      en: "Use your hands to suggest a craft for others to guess, such as shaping clay or weaving."
    },
    {
      id: 'tau-vao-ga',
      cat: { vi: 'Sân khấu', en: 'Conductor' },
      topics: ['Địa danh'],
      seconds: 15,
      vi: "Đóng vai trưởng tàu và nói một câu mời cả nhà ghé {place}.",
      en: "Play train conductor and invite the family to visit {place} in one sentence."
    },
    {
      id: 'nhip-trong-15s',
      cat: { vi: 'Nhịp trống', en: 'Drum Beat' },
      topics: ['Văn hóa', 'Nét đẹp'],
      seconds: 10,
      vi: "Vỗ tay hoặc gõ nhẹ ngón tay theo một nhịp ngắn. Ai muốn có thể đáp lại nhịp đó.",
      en: "Clap or tap a short beat. Anyone who wants to can echo it."
    },
    {
      id: 'ngan-nga-dan-ca',
      cat: { vi: 'Nhịp trống', en: 'Melody' },
      topics: ['Văn hóa'],
      seconds: 10,
      vi: "Bạn có thể ngân nga một đoạn ngắn hoặc kể tên một làn điệu dân ca mình nhớ.",
      en: "Hum a short phrase or name a folk tune you remember."
    },
    {
      id: 'ba-tu-noi-tiep',
      cat: { vi: 'Nhịp trống', en: '3 Words' },
      topics: ['Địa danh'],
      seconds: 15,
      vi: "Cùng góp tối đa ba từ gợi nhớ {place}. Mỗi người có thể nói một từ.",
      en: "Share up to three words that bring {place} to mind. Each person can offer one."
    },
    {
      id: 'vo-nhip-cheo-do',
      cat: { vi: 'Nhịp trống', en: 'Rowing Beat' },
      topics: ['Địa danh', 'Văn hóa'],
      seconds: 15,
      vi: "Tưởng tượng đang chèo thuyền và cùng vỗ hoặc gõ nhẹ bốn nhịp.",
      en: "Imagine rowing a boat and clap or tap four gentle beats together."
    },
    {
      id: 'moi-tra-chuc',
      cat: { vi: 'Nghi lễ ấm', en: 'Warm Ritual' },
      topics: ['Món ăn'],
      seconds: 15,
      vi: "Chọn một thức quà gợi nhớ {place} và nói một lời mời cả nhà thưởng thức trong tưởng tượng.",
      en: "Choose a treat that reminds you of {place} and invite the family to imagine sharing it."
    },
    {
      id: 'khen-nguoi-dung',
      cat: { vi: 'Nghi lễ ấm', en: 'Kind Words' },
      topics: ['Nét đẹp', 'Văn hóa'],
      seconds: 20,
      vi: "Nói một điều bạn thấy đẹp hoặc thú vị trong câu chuyện vừa nghe ở {place}.",
      en: "Share something you found beautiful or interesting in the story you just heard about {place}."
    },
    {
      id: 'dong-ky-niem',
      cat: { vi: 'Nghi lễ ấm', en: 'Memory Note' },
      topics: ['Nét đẹp', 'Địa danh'],
      seconds: 20,
      vi: "Chia sẻ một kỷ niệm gợi nhớ {place}, hoặc kể một điều bạn muốn trải nghiệm ở đó.",
      en: "Share a memory that reminds you of {place}, or something you would like to experience there."
    },
    {
      id: 'vo-tay-tri-an',
      cat: { vi: 'Nghi lễ ấm', en: 'Applause' },
      topics: ['Văn hóa', 'Nét đẹp'],
      seconds: 20,
      vi: "Mỗi người có thể góp một điều vừa biết thêm về {place}. Cả nhà có thể kết lượt bằng một nhịp vỗ nhẹ.",
      en: "Anyone can share one thing they just learned about {place}. Finish together with a gentle clap if you like."
    }
  ];

  function hashText(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function cleanPlaceName(place) {
    const raw = (place && (place.short || place.name)) || (lang() === 'en' ? 'Vietnam' : 'Việt Nam');
    return String(raw).replace(/^(Thành phố|Tỉnh|TP\.)\s+/i, '');
  }

  function formatChallenge(item, place) {
    if (!item) return null;
    const l = lang();
    const placeLabel = cleanPlaceName(place);
    const tpl = item[l] || item.vi;
    const cat = (item.cat && (item.cat[l] || item.cat.vi)) || '';
    return {
      id: item.id,
      seconds: item.seconds,
      text: tpl.replace(/\{place\}/g, placeLabel),
      kind: T('mode.festiveTag', { cat })
    };
  }

  function getFestiveChallenge(card, place) {
    if (!card) return null;
    const topic = window.GoiVietCanvaCards?.topicFor(card) || card.challengeTopic || contentVi(card, 'topic');
    const challenges = FESTIVE_POOL.filter(item => item.topics.includes(topic));
    if (!challenges.length) return null;
    const seed = `${card.id || ''}|${(place && place.id) || ''}`;
    const item = challenges[hashText(seed) % challenges.length];
    return formatChallenge(item, place);
  }

  function challengeTextById(id, place) {
    const item = FESTIVE_POOL.find(entry => entry.id === id);
    return item ? formatChallenge(item, place).text : '';
  }

  function get() {
    if (typeof state !== 'undefined' && MODES.includes(state.playMode)) return state.playMode;
    return 'gentle';
  }

  function isFestive() { return get() === 'festive'; }

  function set(nextMode, { persist = true, sound = true } = {}) {
    const mode = nextMode === 'festive' ? 'festive' : 'gentle';
    const changed = get() !== mode;
    if (typeof state !== 'undefined') state.playMode = mode;
    document.documentElement.dataset.playMode = mode;
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
    }
    if (changed && sound) {
      if (mode === 'festive') window.FolkAudio?.playPentatonicChime?.();
      else window.FolkAudio?.playOptionTap?.();
    }
    if (changed && typeof state !== 'undefined' && state.activeCard) {
      showCardActivity(state.activeCard, { resetTimer: true });
      window.GoiVietCanvaCards?.render(state.activeCard);
      window.GoiVietCardTable?.render(state.activeCard);
    }
    render();
    document.dispatchEvent(new CustomEvent('goiviet:playmodechange', { detail: { mode } }));
    if (changed && typeof announceSR === 'function') {
      announceSR(T(mode === 'festive' ? 'mode.srFestive' : 'mode.srGentle'));
    }
  }

  function toggle() { set(isFestive() ? 'gentle' : 'festive'); }

  function activateRescue() {
    if (!state.activeCard) return;
    const activity = currentCardActivity(state.activeCard);
    if (!activity.festive) return;
    state.festiveRescued = !state.festiveRescued;
    window.FolkAudio?.playOptionTap?.();
    renderCardBack(activity);
    announceSR(T(state.festiveRescued ? 'mode.rescueActive' : 'mode.rescueOffSR'));
  }

  // ---- Inclusive Journey Titles ("Danh hiệu hành trình" — Bonus Stars style for all generations)
  function getJourneyTitles() {
    if (typeof state === 'undefined') return [];
    const stamps = Array.isArray(state.completedStamps) ? state.completedStamps : [];
    const memories = Array.isArray(state.mentionedPlaces) ? state.mentionedPlaces : [];
    if (!stamps.length && !memories.length) return [];

    const correctCount = stamps.filter(s => s.outcome === 'correct').length;
    const memoryCount = memories.length;
    const activeBondCount = stamps.filter(s => s.statusKey !== 'js.stamp.skipped' && s.statusKey !== 'sea.stampSkipped').length;

    const regions = new Set();
    const placeIds = new Set([
      ...(state.exploredPlaceIds || []),
      ...stamps.map(s => s.placeId).filter(Boolean)
    ]);
    for (const rawId of placeIds) {
      const id = typeof normalizePlaceId === 'function' ? normalizePlaceId(rawId) : rawId;
      if (id === 'hoang-sa' || id === 'truong-sa') { regions.add('__islands__'); continue; }
      const p = typeof CULTURAL_PLACE_MAP !== 'undefined' ? CULTURAL_PLACE_MAP[id] : null;
      const reg = p ? (window.GoiVietContent ? window.GoiVietContent.vi(p, 'region') : p.region) : '';
      if (reg) regions.add(reg);
    }
    const regionCount = regions.size;

    const candidates = [];
    if (correctCount >= 2 || (correctCount >= 1 && correctCount >= memoryCount && stamps.length >= 2)) {
      candidates.push({
        id: 'scholar',
        score: correctCount * 3 + 2,
        name: T('mode.title.scholar'),
        desc: T('mode.title.scholarDesc', { n: correctCount })
      });
    }
    if (memoryCount >= 2 || (memoryCount >= 1 && stamps.length <= 3)) {
      candidates.push({
        id: 'memory',
        score: memoryCount * 3 + 1,
        name: T('mode.title.memory'),
        desc: T('mode.title.memoryDesc', { n: memoryCount })
      });
    }
    if (activeBondCount >= 2) {
      candidates.push({
        id: 'artist',
        score: activeBondCount * 2,
        name: T('mode.title.artist'),
        desc: T('mode.title.artistDesc', { n: activeBondCount })
      });
    }
    if (regionCount >= 2) {
      candidates.push({
        id: 'explorer',
        score: regionCount * 2 + 1,
        name: T('mode.title.explorer'),
        desc: T('mode.title.explorerDesc', { n: regionCount })
      });
    }
    if (!candidates.length && (stamps.length >= 1 || memoryCount >= 1)) {
      candidates.push({
        id: 'pioneer',
        score: 1,
        name: T('mode.title.pioneer'),
        desc: T('mode.title.pioneerDesc')
      });
    }
    return candidates.sort((a, b) => b.score - a.score).slice(0, 2);
  }

  function renderMilestoneTitles() {
    const box = byId('milestoneTitlesBox');
    if (!box) return;
    const titles = getJourneyTitles();
    if (!titles.length) {
      box.hidden = true;
      box.replaceChildren();
      return;
    }
    box.hidden = false;
    box.replaceChildren();

    const label = document.createElement('div');
    label.className = 'gv-titles-kicker';
    label.textContent = T('mode.titlesLabel');
    box.append(label);

    const list = document.createElement('div');
    list.className = 'gv-titles-grid';
    for (const item of titles) {
      const card = document.createElement('div');
      card.className = 'gv-title-card';
      card.dataset.titleId = item.id;
      const name = document.createElement('strong');
      name.textContent = `✦ ${item.name}`;
      const desc = document.createElement('small');
      desc.textContent = item.desc;
      card.append(name, desc);
      list.append(card);
    }
    box.append(list);

  }

  function renderPostcardTitles() {
    const strip = byId('postcardTitlesStrip');
    if (!strip) return;
    const titles = getJourneyTitles();
    if (!titles.length) {
      strip.hidden = true;
      strip.replaceChildren();
      return;
    }
    strip.hidden = false;
    strip.replaceChildren();
    const label = document.createElement('span');
    label.className = 'gv-postcard-titles-label';
    label.textContent = T('mode.titlesLabel') + ':';
    strip.append(label);
    for (const item of titles) {
      const pill = document.createElement('span');
      pill.className = 'gv-postcard-title-pill';
      pill.dataset.titleId = item.id;
      pill.textContent = `✦ ${item.name}`;
      pill.title = item.desc;
      strip.append(pill);
    }
  }

  let deckSwitchBar = null;
  let deckSwitchHint = null;
  let deckButtons = {};

  function ensureDeckModeBar() {
    if (deckSwitchBar) return;
    const closed = byId('deckClosedState');
    const drawBtn = byId('btnDrawCard');
    if (!closed || !drawBtn) return;

    const wrap = document.createElement('div');
    wrap.id = 'gvDeckModeWrap';
    wrap.className = 'gv-mode-wrap';

    const bar = document.createElement('div');
    bar.className = 'gv-mode-bar';
    bar.setAttribute('role', 'radiogroup');
    bar.setAttribute('aria-label', T('mode.groupLabel'));

    MODES.forEach(mode => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gv-mode-pill';
      btn.dataset.playMode = mode;
      btn.setAttribute('role', 'radio');
      btn.addEventListener('click', () => set(mode));
      btn.addEventListener('keydown', ev => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
        ev.preventDefault();
        const other = mode === 'gentle' ? 'festive' : 'gentle';
        set(other);
        deckButtons[other]?.focus();
      });
      bar.append(btn);
      deckButtons[mode] = btn;
    });

    const hint = document.createElement('p');
    hint.id = 'gvDeckModeHint';
    hint.className = 'gv-mode-hint';

    wrap.append(bar, hint);
    drawBtn.before(wrap);
    deckSwitchBar = bar;
    deckSwitchHint = hint;
  }

  function renderCardBack(activity) {
    const challenge = Boolean(activity.festive);
    const rescued = challenge && state.festiveRescued;
    const badge = byId('gvGoldKnowBadge');
    const rescueButton = byId('btnFestiveRescue');
    const note = byId('activityGentleNote');
    const prompt = note.parentElement;

    badge.hidden = !isFestive() || state.activeCardOutcome !== 'correct';
    badge.textContent = badge.hidden ? '' : T('mode.rewardStamp');
    rescueButton.hidden = !challenge;
    rescueButton.textContent = T('mode.rescueButton');
    rescueButton.setAttribute('aria-pressed', String(rescued));
    note.hidden = challenge && !rescued;
    note.textContent = rescued ? T('mode.rescueActive') : T('table.gentleNote');
    prompt.classList.toggle('is-festive-challenge', challenge);
    prompt.classList.toggle('is-festive-rescued', rescued);
  }

  function render() {
    const mode = get();
    document.documentElement.dataset.playMode = mode;
    ensureDeckModeBar();

    if (deckSwitchBar) {
      deckSwitchBar.setAttribute('aria-label', T('mode.groupLabel'));
      MODES.forEach(m => {
        const btn = deckButtons[m];
        if (!btn) return;
        const on = mode === m;
        btn.textContent = T(m === 'festive' ? 'mode.festive' : 'mode.gentle');
        btn.setAttribute('aria-checked', String(on));
        btn.tabIndex = on ? 0 : -1;
      });
    }
    if (deckSwitchHint) {
      deckSwitchHint.textContent = T(mode === 'festive' ? 'mode.festiveDesc' : 'mode.gentleDesc');
    }
    const settingsBtn = byId('btnPlayModeToggle');
    if (settingsBtn) {
      const on = mode === 'festive';
      settingsBtn.dataset.enabled = String(on);
      settingsBtn.setAttribute('aria-pressed', String(on));
    }
  }

  byId('btnFestiveRescue').addEventListener('click', activateRescue);
  render();

  window.GoiVietPlayMode = {
    get,
    set,
    toggle,
    isFestive,
    render,
    renderCardBack,
    getJourneyTitles,
    renderMilestoneTitles,
    renderPostcardTitles,
    getFestiveChallenge,
    challengeTextById,
    poolSize: FESTIVE_POOL.length
  };
})();
