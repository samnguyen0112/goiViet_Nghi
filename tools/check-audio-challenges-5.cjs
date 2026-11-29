// P5-10: verifies expanded FolkAudio (Web Audio API earcons + music ducking), fixed/softened 15 Canva cards (VI/EN),
// Canva host verdicts, two table modes (Sum vầy / Hội làng), timed folk dares and team rescue.
//   node tools/check-audio-challenges-5.cjs
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const { launch } = require('./perf/lib.cjs');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'verification/audio-challenges-5/answer-sound');
const PAGE = 'map-surroundings-preview-5.html';
const report = { started: new Date().toISOString(), checks: [], errors: [], failed: [] };

async function check(name, fn) {
  const started = Date.now();
  try {
    const detail = await fn();
    report.checks.push({ name, ok: true, ms: Date.now() - started, detail: detail === undefined ? null : detail });
    console.log('✓ ' + name);
  } catch (error) {
    report.checks.push({ name, ok: false, ms: Date.now() - started, error: String(error && error.stack || error).slice(0, 1600) });
    report.failed.push(name);
    console.log('✗ ' + name + '\n  ' + String(error && error.message || error).split('\n')[0]);
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const BASE = pathToFileURL(path.join(ROOT, PAGE)).href;
  const browser = await launch('real');
  const contexts = [];

  async function openPage({ width = 1366, height = 768, lang = 'vi', reduced = true, mobile = false } = {}) {
    const ctx = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    // Instrument Web Audio oscillator & biquad creation to confirm real synthesis runs.
    await ctx.addInitScript(() => {
      window.__audioNodes = { oscillators: 0, filters: 0, buffers: 0, duckCalls: 0 };
      const origCtx = window.AudioContext || window.webkitAudioContext;
      if (origCtx && origCtx.prototype) {
        const origOsc = origCtx.prototype.createOscillator;
        const origFilter = origCtx.prototype.createBiquadFilter;
        const origBuf = origCtx.prototype.createBufferSource;
        origCtx.prototype.createOscillator = function () { window.__audioNodes.oscillators++; return origOsc.apply(this, arguments); };
        origCtx.prototype.createBiquadFilter = function () { window.__audioNodes.filters++; return origFilter.apply(this, arguments); };
        origCtx.prototype.createBufferSource = function () { window.__audioNodes.buffers++; return origBuf.apply(this, arguments); };
      }
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    page.on('pageerror', e => report.errors.push({ type: 'pageerror', message: e.message }));
    page.on('console', m => { if (m.type() === 'error') report.errors.push({ type: 'console', message: m.text().slice(0, 300) }); });
    await page.route(/^https?:/, r => r.abort('blockedbyclient'));
    await page.goto(BASE + '?lang=' + lang, { waitUntil: 'load', timeout: 180000 });
    await page.waitForFunction(() => window.GoiVietPlayMode && window.GoiVietCanvaCards && window.GoiVietHomeIntro && window.FolkAudio, null, { timeout: 180000 });
    await page.evaluate(async () => {
      window.GoiVietHomeIntro.skip();
      closeIntroModal();
      await document.fonts.ready;
    });
    contexts.push(ctx);
    return page;
  }

  async function arriveAndOpenDeck(page, id) {
    await page.evaluate(pid => {
      closeDeckModal();
      state.activeCard = null;
      state.activeCardPlaceId = null;
      selectDemoPlace(pid);
      GoiVietJourneyPreview.start(pid);
    }, id);
    await page.waitForFunction(pid => GoiVietArrivalDemo.isSheetOpen() && document.getElementById('arrivalSheet').dataset.place === pid, id);
    await page.locator('#deck-open-' + id).evaluate(b => b.click());
    await page.locator('#deckModal.open').waitFor();
  }

  try {
    const page = await openPage({ width: 1366, height: 768, lang: 'vi' });

    await check('Mặc định là chế độ Sum vầy nhẹ nhàng và không tự ghi localStorage khi mở trang', async () => {
      const info = await page.evaluate(() => ({
        mode: window.GoiVietPlayMode.get(),
        attr: document.documentElement.dataset.playMode,
        stored: localStorage.getItem('goiviet-play-mode'),
        poolSize: window.GoiVietPlayMode.poolSize,
        settingsPressed: document.getElementById('btnPlayModeToggle').getAttribute('aria-pressed')
      }));
      assert.equal(info.mode, 'gentle');
      assert.equal(info.attr, 'gentle');
      assert.equal(info.stored, null);
      assert.equal(info.poolSize, 16);
      assert.equal(info.settingsPressed, 'false');
      return info;
    });

    await check('30 nhánh Canva VI/EN có hoạt động tại bàn, gợi chuyện và đáp án đúng vai', async () => {
      const audit = await page.evaluate(() => {
        const forbidden = /trả lời sai|đoán sai|chậm nhất|trẻ nhất|đấm vai|kèo tại nhà|45 giây|wrong answer|losing team|slowest|youngest|shoulder rub|home option|45 seconds/i;
        const canva = window.GoiVietCanvaCards;
        const missing = [];
        const hits = [];
        for (const id of canva.cards) {
          const card = { id };
          for (const lang of ['vi', 'en']) {
            window.GoiVietI18n.setLang(lang, { remember: false });
            for (const role of ['local', 'visitor']) {
              const q = canva.questionFor(card, role);
              const act = canva.activityFor(card, role);
              if (!q || !q.trim()) missing.push(`${id}.${role}.${lang}.q`);
              if (!act || !act.text || !act.text.trim()) missing.push(`${id}.${role}.${lang}.act`);
              if (!canva.topicFor(card, role)) missing.push(`${id}.${role}.${lang}.topic`);
              if (act && forbidden.test(act.text)) hits.push(`${id}.${role}.${lang}`);
            }
          }
        }
        window.GoiVietI18n.setLang('vi', { remember: false });
        const hnLocal = canva.guidanceFor({ id: 'hn-c2' }, 'local');
        const hnVisitor = canva.guidanceFor({ id: 'hn-c2' }, 'visitor');
        const qtLocal = canva.guidanceFor({ id: 'qt-c2' }, 'local');
        const hueCovers = canva.coverDescriptionsFor({ id: 'hue-c1' }, 'local').length;
        return { count: canva.cards.length, missing, hits, hnLocal, hnVisitor, qtLocal, hueCovers };
      });
      assert.equal(audit.count, 15);
      assert.deepEqual(audit.missing, []);
      assert.deepEqual(audit.hits, []);
      assert.equal(audit.hnLocal.label, 'Gợi chuyện');
      assert.match(audit.hnLocal.text, /chào hỏi/);
      assert.match(audit.hnVisitor.text, /góc phố/);
      assert.equal(audit.qtLocal.label, 'Xem đáp án');
      assert.match(audit.qtLocal.text, /259 km/);
      assert.equal(audit.hueCovers, 8);
      return audit;
    });

    await check('Âm báo sai có tiếng mõ, nốt trượt và tiếng tách, tách nhịp rõ trên dải âm loa nhỏ', async () => {
      const sound = await page.evaluate(async () => {
        const sampleRate = 48000;
        const ctx = new OfflineAudioContext(1, Math.round(0.62 * sampleRate), sampleRate);
        const highPass = ctx.createBiquadFilter();
        highPass.type = 'highpass';
        highPass.frequency.value = 350;
        highPass.connect(ctx.destination);
        FolkAudio.playAnswerWrong.call({
          getCtx: () => ({
            currentTime: ctx.currentTime,
            createOscillator: ctx.createOscillator.bind(ctx),
            createGain: ctx.createGain.bind(ctx),
            destination: highPass
          }),
          record() {},
          duck() {}
        });
        const samples = (await ctx.startRendering()).getChannelData(0);
        const rms = (from, to) => {
          const part = samples.subarray(Math.round(from * sampleRate), Math.round(to * sampleRate));
          return Math.sqrt(part.reduce((sum, value) => sum + value * value, 0) / part.length);
        };
        return {
          wood: rms(0.009, 0.043), gap: rms(0.088, 0.11), glide: rms(0.135, 0.25),
          snap: rms(0.44, 0.475), tail: rms(0.52, 0.62),
          peak: samples.reduce((peak, value) => Math.max(peak, Math.abs(value)), 0)
        };
      });
      assert.ok(sound.wood > 0.015 && sound.glide > 0.02 && sound.snap > 0.012);
      assert.ok(sound.gap < 0.002 && sound.tail < 0.001);
      assert.ok(sound.peak < 0.3, 'the synthesized output stays clear of clipping');
      return sound;
    });

    await check('Âm thanh FolkAudio (Web Audio API): chọn A/B/C, Đúng (streak 1 & 2), Sai, Chưa biết, Hoa Sen, Đổi hoạt động, Xong/Bỏ qua, Mốc 3 lá & Tắt âm', async () => {
      await arriveAndOpenDeck(page, 'hn');
      await page.evaluate(() => { FolkAudio._log.length = 0; window.__audioNodes.oscillators = 0; });

      // Card 1 (hn-c1, quiz): select option -> reveal CORRECT (streak 1) -> swap -> complete (done)
      await page.locator('.fanned-card[data-card-id="hn-c1"]').press('Enter');
      const c1Correct = await page.evaluate(() => state.activeCard.correctIndex);
      assert.equal(await page.locator('#btnAskFamilyHint').innerText(), 'Loại một đáp án sai');
      await page.click('#btnAskFamilyHint');
      const removed = await page.evaluate(() => state.eliminatedOptionIdx);
      assert.notEqual(removed, c1Correct);
      assert.equal(await page.locator(`#cardOptBtn-${removed}`).isDisabled(), true);
      assert.match(await page.locator('#cardHintBox').innerText(), /Đã loại phương án [ABC]/);
      await page.click(`#cardOptBtn-${c1Correct}`);
      await page.click('#btnRevealAnswer');
      const toneCorrect = await page.getAttribute('#answerExplanationBox', 'data-tone');
      const logAfterC1 = await page.evaluate(() => FolkAudio._log.map(e => `${e.type}${e.streak ? ':' + e.streak : ''}`));
      assert.equal(toneCorrect, 'correct');
      assert.ok(logAfterC1.includes('optionTap'), 'option tap played');
      assert.ok(logAfterC1.includes('answerCorrect:1'), 'correct streak 1 played');
      assert.ok(!logAfterC1.includes('unsealLotus'), 'auto-flip after reveal must not clash with unsealLotus');
      await page.screenshot({ path: path.join(OUT, '01-quiz-correct-gentle.png') });
      await page.click('#btnCompleteCardTurn');

      // Card 2 (hn-c3, quiz): select CORRECT -> streak 2 -> complete (skipped)
      await arriveAndOpenDeck(page, 'hn');
      await page.locator('.fanned-card[data-card-id="hn-c3"]').press('Enter');
      const c3Correct = await page.evaluate(() => state.activeCard.correctIndex);
      await page.click(`#cardOptBtn-${c3Correct}`);
      await page.click('#btnRevealAnswer');
      await page.click('#btnSkipCardActivity');
      const logAfterC2 = await page.evaluate(() => FolkAudio._log.map(e => `${e.type}${e.streak ? ':' + e.streak : ''}`));
      assert.ok(logAfterC2.includes('answerCorrect:2'), 'correct streak 2 played');
      assert.ok(logAfterC2.includes('cardComplete'), 'done played cardComplete');
      assert.ok(logAfterC2.includes('cardSkip'), 'skip played cardSkip');

      // Card 3 (hn-c4, quiz): select WRONG -> complete (done) -> milestone modal triggers milestoneFanfare
      await arriveAndOpenDeck(page, 'hn');
      await page.locator('.fanned-card[data-card-id="hn-c4"]').press('Enter');
      const c4Wrong = await page.evaluate(() => (state.activeCard.correctIndex + 1) % state.activeCard.options.length);
      await page.click(`#cardOptBtn-${c4Wrong}`);
      assert.equal(await page.evaluate(() => state.activeCardOutcome), null, 'selecting an option does not score it');
      await page.click('#btnRevealAnswer');
      await page.evaluate(() => revealCardAnswer(false));
      assert.equal(await page.getAttribute('#answerExplanationBox', 'data-tone'), 'wrong');
      const wrongHeading = await page.evaluate(index => {
        return `Bạn chọn ${cardOptionLetter(index)}. Đáp án đúng là ${cardOptionLetter(state.activeCard.correctIndex)}.`;
      }, c4Wrong);
      assert.equal(await page.locator('#answerStatusHeading').textContent(), wrongHeading);
      assert.equal(await page.locator('#btnFlipToBack').innerText(), 'Mở hoạt động Sum vầy →');
      assert.equal(await page.locator('#btnFestiveRescue').isVisible(), false);
      await page.click('button[onclick="swapCardActivity()"]');
      await page.click('#btnCompleteCardTurn');
      await page.waitForTimeout(350);
      assert.equal(await page.locator('#milestoneModal.open').isVisible(), true);
      const logAfterC3 = await page.evaluate(() => ({ log: FolkAudio._log.map(e => e.type), osc: window.__audioNodes.oscillators, filters: window.__audioNodes.filters }));
      assert.equal(logAfterC3.log.filter(type => type === 'answerWrong').length, 1, 'confirmed wrong answer plays once');
      assert.ok(logAfterC3.log.includes('milestoneFanfare'), '3-card milestone played milestoneFanfare');
      assert.ok(logAfterC3.osc >= 20 && logAfterC3.filters >= 4, 'real Web Audio synthesis nodes created');
      await page.evaluate(() => closeMilestoneAndContinue());

      // Explicit Lotus unseal + Don't know (revealLearn) + Mute check
      await arriveAndOpenDeck(page, 'hue');
      await page.locator('.fanned-card[data-card-id="hue-c2"]').press('Enter');
      await page.evaluate(() => { FolkAudio._log.length = 0; });
      await page.click('.conversation-wax-seal');
      await page.click('#btnDontKnowReveal');
      const logLearn = await page.evaluate(() => FolkAudio._log.map(e => e.type));
      assert.ok(logLearn.includes('unsealLotus'), 'explicit lotus tap played unsealLotus');
      assert.ok(logLearn.includes('revealLearn'), 'dont know played revealLearn');
      assert.equal(await page.getAttribute('#answerExplanationBox', 'data-tone'), 'learn');
      assert.equal(await page.locator('#btnFestiveRescue').isVisible(), false);

      // Mute suppresses audio
      const mutedCount = await page.evaluate(() => {
        state.soundEnabled = false;
        FolkAudio._log.length = 0;
        FolkAudio.playAnswerCorrect(1);
        FolkAudio.playAnswerWrong();
        FolkAudio.playUnsealLotus();
        const len = FolkAudio._log.length;
        state.soundEnabled = true;
        return len;
      });
      assert.equal(mutedCount, 0, 'muting silences all earcons');
      return { osc: logAfterC3.osc, filters: logAfterC3.filters, types: [...new Set(logAfterC3.log)] };
    });

    await check('Hội làng: đồng bộ cài đặt, dấu Lộc, hẹn giờ thử thách, cứu bồ, đổi hoạt động và phán quyết Canva', async () => {
      await arriveAndOpenDeck(page, 'hn');
      await page.evaluate(() => { state.drawnCardIdsByPlace.hn = []; state.activeCard = null; closeDeckModal(); });
      await arriveAndOpenDeck(page, 'hn');
      // Toggle Festive mode right on deck closed state
      await page.screenshot({ path: path.join(OUT, '02-deck-mode-gentle.png') });
      await page.click('.gv-mode-pill[data-play-mode="festive"]');
      await page.screenshot({ path: path.join(OUT, '03-deck-mode-festive.png') });
      const sync1 = await page.evaluate(() => ({
        mode: GoiVietPlayMode.get(),
        stored: localStorage.getItem('goiviet-play-mode'),
        settingsPressed: document.getElementById('btnPlayModeToggle').getAttribute('aria-pressed')
      }));
      assert.equal(sync1.mode, 'festive');
      assert.equal(sync1.stored, 'festive');
      assert.equal(sync1.settingsPressed, 'true');

      // Wrong answer opens a timed dare. Team rescue keeps keyboard focus.
      await page.locator('.fanned-card[data-card-id="hn-c1"]').press('Enter');
      const wrongIdx = await page.evaluate(() => (state.activeCard.correctIndex + 1) % state.activeCard.options.length);
      await page.click(`#cardOptBtn-${wrongIdx}`);
      await page.click('#btnRevealAnswer');
      await page.waitForTimeout(100);
      const festiveWrong = await page.evaluate(() => ({
        tag: document.getElementById('activityCategoryTag').textContent,
        text: document.getElementById('activityMainText').textContent,
        timer: document.getElementById('listeningTimerLabel').textContent,
        seconds: state.listeningTimerDuration,
        rescueVisible: !document.getElementById('btnFestiveRescue').hidden,
        overflow: document.getElementById('deckScrollBody').scrollHeight - document.getElementById('deckScrollBody').clientHeight
      }));
      assert.match(festiveWrong.tag, /^Thử thách Hội làng ·/);
      assert.equal(festiveWrong.seconds, 15);
      assert.equal(festiveWrong.timer, 'Hẹn giờ 15 giây');
      assert.equal(await page.locator('#btnFlipToBack').innerText(), 'Xem thử thách Hội làng →');
      assert.equal(festiveWrong.rescueVisible, true);
      assert.ok(festiveWrong.overflow <= 1, 'no vertical overflow in festive wrong state: ' + festiveWrong.overflow);
      await page.screenshot({ path: path.join(OUT, '04-festive-wrong-dare.png') });

      await page.click('#btnListeningTimer');
      assert.equal(await page.locator('#listeningTimerDisplay').textContent(), '0:15');
      await page.locator('#btnFestiveRescue').press('Enter');
      assert.equal(await page.getAttribute('#btnFestiveRescue', 'aria-pressed'), 'true');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'btnFestiveRescue');
      assert.match(await page.locator('#activityGentleNote').textContent(), /cùng làm/);
      await page.screenshot({ path: path.join(OUT, '05-festive-rescued.png') });

      // Switching to bonding cancels the countdown and keeps the dare dismissed.
      const swaps = await page.evaluate(() => state.activeCard.activities.length + 1);
      for (let i = 0; i < swaps; i++) {
        await page.click('button[onclick="swapCardActivity()"]');
        assert.equal(await page.locator('#btnFestiveRescue').isVisible(), false);
        assert.notEqual(await page.locator('#activityMainText').textContent(), festiveWrong.text);
      }
      assert.equal(await page.locator('#listeningTimerDisplay').isVisible(), false);
      assert.equal(await page.locator('#listeningTimerLabel').textContent(), 'Hẹn giờ 60 giây');

      // A correct answer shows one reward stamp.
      await page.click('#btnCompleteCardTurn');
      await page.evaluate(() => closeMilestoneAndContinue());
      await arriveAndOpenDeck(page, 'hn');
      await page.locator('.fanned-card[data-card-id="hn-c3"]').press('Enter');
      const rightIdx = await page.evaluate(() => state.activeCard.correctIndex);
      await page.click(`#cardOptBtn-${rightIdx}`);
      await page.click('#btnRevealAnswer');
      await page.waitForTimeout(100);
      assert.equal(await page.locator('#gvGoldKnowBadge').isVisible(), true);
      assert.equal(await page.locator('#gvGoldKnowBadge').textContent(), '✦ Lộc Văn Hóa');
      await page.screenshot({ path: path.join(OUT, '06-festive-right-reward.png') });
      await page.click('#btnCompleteCardTurn');
      await page.evaluate(() => closeMilestoneAndContinue());

      // The optional host verdict uses the same result flow as a quiz.
      await arriveAndOpenDeck(page, 'th');
      await page.locator('.fanned-card[data-card-id="th-c2"]').press('Enter');
      assert.equal(await page.locator('.canva-verdict-btn').count(), 0, 'the open question has no verdict buttons');
      assert.equal(await page.locator('.canva-hint summary').innerText(), 'Gợi chuyện');
      await page.click('[data-canva-role="visitor"]');
      assert.equal(await page.locator('.canva-hint summary').innerText(), 'Xem đáp án');
      const streakBeforeCanva = await page.evaluate(() => state.correctStreak);
      await page.evaluate(() => { FolkAudio._log.length = 0; });
      await page.click('.canva-verdict-btn.is-right');
      await page.click('.canva-verdict-btn.is-right');
      assert.equal(await page.evaluate(() => state.correctStreak), streakBeforeCanva);
      assert.equal(await page.evaluate(() => FolkAudio._log.filter(e => e.type === 'answerCorrect').length), 1);
      assert.equal(await page.getAttribute('.canva-verdict-btn.is-right', 'aria-pressed'), 'true');
      await page.click('.canva-verdict-btn.is-wrong');
      await page.click('.canva-verdict-btn.is-wrong');
      assert.equal(await page.getAttribute('.canva-verdict-btn.is-wrong', 'aria-pressed'), 'true');
      assert.equal(await page.locator('.canva-open').innerText(), 'Xem thử thách Hội làng →');
      await page.click('.canva-open');
      const canvaState = await page.evaluate(() => ({
        log: FolkAudio._log.map(e => e.type),
        challenge: document.querySelector('.activity-prompt-box').classList.contains('is-festive-challenge'),
        overflow: document.getElementById('deckScrollBody').scrollHeight - document.getElementById('deckScrollBody').clientHeight
      }));
      assert.ok(canvaState.log.includes('answerCorrect') && canvaState.log.includes('answerWrong') && canvaState.log.includes('unsealLotus'));
      assert.equal(canvaState.log.filter(type => type === 'answerWrong').length, 1, 'unchanged verdict plays once');
      assert.equal(canvaState.challenge, true);
      assert.ok(canvaState.overflow <= 1, 'Canva card no vertical overflow: ' + canvaState.overflow);
      await page.screenshot({ path: path.join(OUT, '07-canva-verdict-festive.png') });
      await page.click('button[onclick="swapCardActivity()"]');
      const normal = await page.locator('#activityMainText').textContent();
      await page.click('.canva-verdict-btn.is-right');
      await page.click('.canva-verdict-btn.is-wrong');
      assert.equal(await page.locator('#btnFestiveRescue').isVisible(), false);
      assert.equal(await page.locator('#activityMainText').textContent(), normal);
      // Changing the question role clears its former verdict.
      await page.click('[data-canva-role="local"]');
      assert.equal(await page.locator('.canva-verdict-btn').count(), 0);
      await page.click('[data-canva-role="visitor"]');
      assert.equal(await page.getAttribute('.canva-verdict-btn.is-wrong', 'aria-pressed'), 'false');
      assert.equal(await page.locator('#btnFestiveRescue').isVisible(), false);
      // Keep a festive result open for the bilingual and narrow viewport check below.
      await page.click('.canva-verdict-btn.is-wrong');
      return { festiveWrong, canvaLog: canvaState.log };
    });

    await check('Dấu Lộc, kỷ niệm, danh hiệu ở mốc ba lá, bưu thiếp PNG VI/EN và đặt lại phiên', async () => {
      const p3 = await openPage({ width: 1366, height: 768, lang: 'vi' });
      await p3.evaluate(() => GoiVietPlayMode.set('festive', { persist: false, sound: false }));

      // Correct answer and saved memory.
      await arriveAndOpenDeck(p3, 'hn');
      await p3.locator('.fanned-card[data-card-id="hn-c1"]').press('Enter');
      const right1 = await p3.evaluate(() => state.activeCard.correctIndex);
      await p3.click(`#cardOptBtn-${right1}`);
      await p3.click('#btnRevealAnswer');
      await p3.waitForTimeout(80);
      assert.equal(await p3.locator('#gvGoldKnowBadge').isVisible(), true);
      assert.equal(await p3.locator('#gvGoldKnowBadge').textContent(), '✦ Lộc Văn Hóa');
      await p3.click('#memoryDetailsDrawer summary');
      await p3.fill('#memoryPlaceInput', 'Hà Nội');
      await p3.fill('#memoryNoteInput', 'Mùa thu ăn cốm làng Vòng bên hồ');
      await p3.click('#btnSaveMemoryPlace');
      await p3.click('#btnCompleteCardTurn');

      // Another correct answer in a different region.
      await arriveAndOpenDeck(p3, 'hue');
      await p3.locator('.fanned-card[data-card-id="hue-c2"]').press('Enter');
      const right2 = await p3.evaluate(() => state.activeCard.correctIndex);
      await p3.click(`#cardOptBtn-${right2}`);
      await p3.click('#btnRevealAnswer');
      await p3.waitForTimeout(80);
      assert.equal(await p3.locator('#gvGoldKnowBadge').isVisible(), true);
      await p3.click('#btnCompleteCardTurn');

      // One rescued dare counts once, and is saved in the stamp with its activity.
      await arriveAndOpenDeck(p3, 'hcm');
      await p3.locator('.fanned-card[data-card-id="hcm-c2"]').press('Enter');
      const wrong3 = await p3.evaluate(() => (state.activeCard.correctIndex + 1) % state.activeCard.options.length);
      await p3.click(`#cardOptBtn-${wrong3}`);
      await p3.click('#btnRevealAnswer');
      await p3.waitForTimeout(80);
      assert.equal(await p3.locator('#gvGoldKnowBadge').isVisible(), false);
      const dare = await p3.locator('#activityMainText').textContent();
      await p3.click('#btnFestiveRescue');

      await p3.click('#btnCompleteCardTurn');
      await p3.waitForSelector('#milestoneModal.open');
      const stamp = await p3.evaluate(() => state.completedStamps.at(-1));
      assert.equal(stamp.rescued, true);
      assert.equal(stamp.activity, dare);
      const artist = await p3.evaluate(() => {
        const stamps = state.completedStamps;
        state.completedStamps = [stamps.at(-1)];
        try { return GoiVietPlayMode.getJourneyTitles().some(title => title.id === 'artist'); }
        finally { state.completedStamps = stamps; }
      });
      assert.equal(artist, false);
      const milestoneVI = await p3.evaluate(() => ({
        hidden: document.getElementById('milestoneTitlesBox').hidden,
        titles: [...document.querySelectorAll('#milestoneTitlesBox .gv-title-card strong')].map(el => el.textContent)
      }));
      assert.equal(milestoneVI.hidden, false);
      assert.ok(milestoneVI.titles.length >= 1 && milestoneVI.titles.length <= 2);
      await p3.screenshot({ path: path.join(OUT, '10-milestone-titles.png') });

      // Open Postcard from Milestone -> verify DOM titles, gold stamp pill, and PNG canvas draw in VI & EN
      await p3.evaluate(() => {
        const ctx = document.getElementById('postcardExportCanvas').getContext('2d');
        const orig = ctx.fillText.bind(ctx);
        window.__pngTexts = [];
        ctx.fillText = (text, ...args) => { window.__pngTexts.push(String(text)); return orig(text, ...args); };
      });
      await p3.click('button[onclick="openPostcardFromMilestone()"]');
      await p3.waitForSelector('#postcardModal.open');
      await p3.waitForTimeout(250);
      const postcardVI = await p3.evaluate(() => ({
        titlesHidden: document.getElementById('postcardTitlesStrip').hidden,
        titlePills: [...document.querySelectorAll('#postcardTitlesStrip .gv-postcard-title-pill')].map(el => el.textContent),
        goldPills: document.querySelectorAll('#postcardExploredContainer .gv-gold-stamp-pill').length,
        pngHasTitle: window.__pngTexts.some(t => t.includes('✦ ')),
        pngHasGoldStar: window.__pngTexts.some(t => t.startsWith('★ '))
      }));
      assert.equal(postcardVI.titlesHidden, false);
      assert.ok(postcardVI.titlePills.length >= 1);
      assert.equal(postcardVI.goldPills, 2, '2 correct cards show ★ Am hiểu gold pill');
      assert.equal(postcardVI.pngHasTitle, true, 'PNG canvas draws earned Journey Titles');
      assert.equal(postcardVI.pngHasGoldStar, true, 'PNG canvas marks correct stamps with ★');
      await p3.screenshot({ path: path.join(OUT, '11-postcard-titles-vi.png') });

      // Switch Postcard to EN -> verify zero Vietnamese diacritics in titles or PNG title line
      const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
      await p3.evaluate(() => { window.__pngTexts.length = 0; });
      await p3.click('#postcardModal [data-set-lang="en"]');
      await p3.waitForTimeout(200);
      const postcardEN = await p3.evaluate(() => ({
        pills: [...document.querySelectorAll('#postcardTitlesStrip .gv-postcard-title-pill')].map(el => el.textContent),
        goldPills: [...document.querySelectorAll('#postcardExploredContainer .gv-gold-stamp-pill')].map(el => el.textContent),
        pngTitles: window.__pngTexts.filter(t => t.includes('✦ '))
      }));
      for (const s of [...postcardEN.pills, ...postcardEN.goldPills, ...postcardEN.pngTitles]) {
        assert.equal(VI.test(s), false, 'Vietnamese leaked into Phase 3 EN postcard: ' + s);
      }
      assert.ok(postcardEN.pngTitles.length >= 1);

      // Session reset clears the outcome, streak and titles.
      await p3.evaluate(() => performSessionReset());
      const afterReset = await p3.evaluate(() => ({
        titles: GoiVietPlayMode.getJourneyTitles().length,
        outcome: state.activeCardOutcome,
        streak: state.correctStreak
      }));
      assert.deepEqual(afterReset, { titles: 0, outcome: null, streak: 0 });
      await p3.close();
      return { milestoneVI, postcardVI, postcardEN };
    });

    await check('Đáp ứng đa màn hình (1920, 1366, 390, 320), nền tối & song ngữ EN (không tràn, không sót chữ Việt)', async () => {
      await page.bringToFront();
      const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;
      await page.locator('#deckModal [data-set-lang="en"]').click();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('.canva-open').innerText(), 'See the festive dare →');
      const enText = await page.evaluate(() => ({
        verdict: [...document.querySelectorAll('.canva-verdict-btn')].map(b => b.textContent),
        tag: document.getElementById('activityCategoryTag').textContent,
        rescue: document.getElementById('btnFestiveRescue').textContent,
        timer: document.getElementById('listeningTimerLabel').textContent
      }));
      for (const s of [...enText.verdict, enText.tag, enText.rescue, enText.timer]) {
        assert.equal(VI.test(s), false, 'Vietnamese leaked in EN festive UI: ' + s);
      }

      const sizes = [];
      for (const [w, h] of [[1920, 1080], [390, 844], [320, 568]]) {
        await page.setViewportSize({ width: w, height: h });
        await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
        const box = await page.evaluate(() => {
          const b = document.getElementById('deckScrollBody');
          return { w: innerWidth, h: innerHeight, hOver: b.scrollWidth - b.clientWidth, vOver: b.scrollHeight - b.clientHeight };
        });
        assert.ok(box.hOver <= 1, `${w}x${h} horizontal overflow: ${box.hOver}`);
        assert.ok(box.vOver <= 1, `${w}x${h} vertical overflow: ${box.vOver}`);
        sizes.push(box);
      }
      await page.setViewportSize({ width: 1366, height: 768 });
      await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(OUT, '08-festive-en-dark.png') });
      return { enText, sizes };
    });

    await check('Mở lại thẻ đang chơi sau khi đổi chế độ ở ga khác và tải lại trang', async () => {
      const resume = await openPage();
      try {
        const visit = async id => {
          await resume.evaluate(pid => {
            selectDemoPlace(pid);
            GoiVietJourneyPreview.start(pid);
          }, id);
          await resume.waitForFunction(pid => GoiVietArrivalDemo.isSheetOpen() && document.getElementById('arrivalSheet').dataset.place === pid, id);
          await resume.locator('#deck-open-' + id).click();
        };
        await visit('hn');
        await resume.locator('.fanned-card[data-card-id="hn-c2"]').press('Enter');
        assert.equal(await resume.locator('.canva-verdict-btn').count(), 0);
        await resume.click('.canva-open');
        await resume.click('#btnSkipCardActivity');
        await resume.click('#deck-open-hn');
        await resume.locator('.fanned-card[data-card-id="hn-c1"]').press('Enter');
        const wrong = await resume.evaluate(() => (state.activeCard.correctIndex + 1) % state.activeCard.options.length);
        await resume.click('#cardOptBtn-' + wrong);
        await resume.click('#btnRevealAnswer');
        const gentle = await resume.locator('#activityMainText').innerText();
        assert.equal(await resume.locator('#btnFestiveRescue').isVisible(), false);
        await resume.keyboard.press('Escape');
        await visit('hue');
        await resume.click('.gv-mode-pill[data-play-mode="festive"]');
        await resume.keyboard.press('Escape');
        await visit('hn');
        assert.equal(await resume.evaluate(() => state.activeCard.id), 'hn-c1');
        assert.notEqual(await resume.locator('#activityMainText').innerText(), gentle);
        assert.equal(await resume.locator('#btnFestiveRescue').isVisible(), true);
        await resume.reload();
        await resume.waitForFunction(() => window.GoiVietPlayMode);
        assert.equal(await resume.evaluate(() => GoiVietPlayMode.get()), 'festive');
      } finally {
        await resume.close();
      }
    });

    await check('Cảm ứng 320×568: quạt bài, hai mặt, kích thước nút cứu bồ và hẹn giờ chạy đến hết', async () => {
      const mobile = await openPage({ width: 320, height: 568, mobile: true, reduced: false });
      try {
        await arriveAndOpenDeck(mobile, 'hn');
        await mobile.locator('.gv-mode-pill[data-play-mode="festive"]').tap();
        await mobile.waitForTimeout(300);
        const deckLayout = await mobile.evaluate(() => {
          const body = document.getElementById('deckScrollBody').getBoundingClientRect();
          const title = document.getElementById('deckModalHeading').getBoundingClientRect();
          const draw = document.getElementById('btnDrawCard').getBoundingClientRect();
          const mode = document.getElementById('gvDeckModeWrap').getBoundingClientRect();
          const fanBottom = Math.max(...[...document.querySelectorAll('.fanned-card')].map(card => card.getBoundingClientRect().bottom));
          return { titleVisible: title.top >= 0 && title.bottom <= body.top, drawVisible: draw.bottom <= body.bottom, fanClear: fanBottom <= mode.top };
        });
        assert.deepEqual(deckLayout, { titleVisible: true, drawVisible: true, fanClear: true });
        const card = mobile.locator('.fanned-card[data-card-id="hn-c1"]');
        const point = await card.evaluate(el => {
          const r = el.getBoundingClientRect();
          for (let y = r.top + 5; y < r.bottom; y += 5) {
            for (let x = r.left + 5; x < r.right; x += 5) {
              if (el.contains(document.elementFromPoint(x, y))) return { x, y };
            }
          }
          return null;
        });
        assert.ok(point, 'an exposed part of the card can be tapped');
        await mobile.screenshot({ path: path.join(OUT, '12-mobile-deck.png') });
        await mobile.touchscreen.tap(point.x, point.y);
        await mobile.waitForFunction(() => state.activeCard?.id === 'hn-c1');
        const wrong = await mobile.evaluate(() => (state.activeCard.correctIndex + 1) % state.activeCard.options.length);
        await mobile.locator('#cardOptBtn-' + wrong).tap();
        await mobile.locator('#btnRevealAnswer').tap();
        assert.equal(await mobile.locator('#btnFlipToBack').innerText(), 'Xem thử thách Hội làng →');
        assert.equal(await mobile.locator('.correct-reveal').evaluate(el => getComputedStyle(el).animationName), 'none');
        await mobile.locator('#btnFlipToBack').tap();
        const rescue = mobile.locator('#btnFestiveRescue');
        assert.ok((await rescue.boundingBox()).height >= 35);
        await rescue.tap();
        assert.equal(await rescue.getAttribute('aria-pressed'), 'true');
        await mobile.waitForTimeout(300);
        await mobile.screenshot({ path: path.join(OUT, '13-mobile-rescue.png') });
        await mobile.clock.install();
        await mobile.locator('#btnListeningTimer').tap();
        assert.equal(await mobile.locator('#listeningTimerDisplay').textContent(), '0:15');
        await mobile.clock.fastForward(15000);
        await mobile.waitForFunction(() => !state.listeningTimerId && state.listeningTimerSeconds === 0);
        assert.equal(await mobile.locator('#listeningTimerLabel').textContent(), 'Hẹn lại 15 giây');
        await mobile.locator('#btnSkipCardActivity').tap();
        await mobile.locator('#deckModal').waitFor({ state: 'hidden' });
        assert.equal(await mobile.evaluate(() => state.completedStamps.at(-1).rescued), false);
      } finally {
        await mobile.close();
      }
    });

    await check('Sổ tay hành khách & Hải trình biển đảo phát âm thanh đúng/sai/lật dấu và không làm bẩn state từ Sổ tay', async () => {
      const p2 = await openPage({ width: 1366, height: 768, lang: 'vi' });
      // Test Sea Post Office (family-voyage-5)
      await p2.evaluate(() => { FolkAudio._log.length = 0; window.GoiVietNaturalLandscape.openDetail('hoang-sa', document.body); });
      await p2.waitForSelector('#naturalIslandModal.open', { timeout: 15000 });
      await p2.click('[data-voyage-action="open-letter"]');
      await p2.click('.sea-more > summary');
      await p2.click('[data-voyage-action="deck"]');
      await p2.locator('[data-voyage-action="draw"]').first().click();
      await p2.waitForSelector('[data-voyage-action="option"]', { timeout: 5000 });
      await p2.locator('[data-voyage-action="option"]').first().click();
      await p2.click('[data-voyage-action="check"]');
      await p2.click('[data-voyage-action="complete"]');
      const seaLog = await p2.evaluate(() => FolkAudio._log.map(e => e.type));
      assert.ok(seaLog.includes('optionTap'), 'sea voyage optionTap');
      assert.ok(seaLog.includes('answerCorrect') || seaLog.includes('answerWrong'), 'sea voyage answer feedback');
      assert.ok(seaLog.includes('cardComplete'), 'sea voyage cardComplete');

      // Test Sổ tay (so-tay-5) opened from map "?" button
      await p2.keyboard.press('Escape');
      await p2.waitForTimeout(200);
      await p2.evaluate(() => { FolkAudio._log.length = 0; });
      await p2.click('#btnMapGuide');
      await p2.waitForFunction(() => window.GoiVietSoTay.inspect().open);
      await p2.evaluate(() => window.GoiVietSoTay.goTo(1));
      await p2.click('.st-fan-card >> nth=0');
      await p2.waitForFunction(() => window.GoiVietSoTay.inspect().cardDrawn);
      await p2.click('.st-option >> nth=0');
      await p2.click('[data-st-check]');
      await p2.click('.st-front [data-st-goto="2"]');
      await p2.click('[data-st-unseal]');
      await p2.waitForFunction(() => window.GoiVietSoTay.inspect().unsealed);
      await p2.click('[data-st-finish="done"]');
      const sotayLog = await p2.evaluate(() => FolkAudio._log.map(e => e.type));
      assert.ok(sotayLog.includes('optionTap'), 'sotay optionTap');
      assert.ok(sotayLog.includes('answerCorrect') || sotayLog.includes('answerWrong'), 'sotay answer feedback');
      assert.ok(sotayLog.includes('unsealLotus'), 'sotay unsealLotus');
      assert.ok(sotayLog.includes('cardComplete'), 'sotay cardComplete');
      return { seaLog: [...new Set(seaLog)], sotayLog: [...new Set(sotayLog)] };
    });

    await check('Audio ducking hook (GoiVietHomeMusicDuck) sẵn sàng và không gây lỗi', async () => {
      const ok = await page.evaluate(() => {
        const hasFn = typeof window.GoiVietHomeMusicDuck === 'function';
        if (hasFn) window.GoiVietHomeMusicDuck(300);
        return hasFn;
      });
      assert.equal(ok, true);
      return { hasDuckHook: ok };
    });

    assert.deepEqual(report.errors, [], 'zero page/console errors');
    const passed = report.checks.filter(c => c.ok).length;
    console.log(`\n${report.failed.length ? 'FAIL' : 'PASS'}: ${passed}/${report.checks.length} checks passed; ${report.errors.length} errors. Screenshots: ${OUT}`);
  } finally {
    fs.writeFileSync(path.join(OUT, 'checks.json'), JSON.stringify(report, null, 2));
    for (const c of contexts) await c.close().catch(() => {});
    await browser.close().catch(() => {});
  }
  if (report.failed.length || report.errors.length) process.exit(1);
})().catch(e => { console.error(e); process.exitCode = 1; });
