/* Oriya's Table - "Cook your own recipe" page.
 * Paste -> split into steps (cook-engine.js) -> check/edit steps -> cooking mode.
 * Everything is kept in this browser (localStorage). Nothing is sent anywhere.
 */
(function () {
    'use strict';
    var E = window.CookEngine;
    var KEY = 'cookPaste.v1';
    var $ = function (id) { return document.getElementById(id); };
    // The page's words follow the site's language switch (i18n.js sets <html lang>).
    // The recipe itself stays in whatever language it was pasted in.
    var EN = document.documentElement.lang === 'en';
    function L(he, en) { return EN ? en : he; }
    function isHe(t) { return /[\u0590-\u05FF]/.test(t || ''); }
    function stepOf(n, total) { return L('שלב ' + n + ' מתוך ' + total, 'Step ' + n + ' of ' + total); }

    var SAMPLE_TITLE_HE = 'פסטה שמנת ופטריות';
    var SAMPLE_HE = [
        'מצרכים:',
        '- 250 גרם פסטה פנה',
        '- 1 בצל קצוץ דק',
        '- 3 שיני שום כתושות',
        '- 250 גרם פטריות פרוסות',
        '- 2 כפות שמן זית',
        '- 1 מיכל שמנת מתוקה (250 מ"ל)',
        '- חצי כוס מי פסטה',
        '- מלח ופלפל לפי הטעם',
        '',
        'הכנה:',
        '1. מרתיחים סיר גדול של מים עם מלח ומבשלים את הפסטה 8-10 דקות. שומרים חצי כוס ממי הבישול ומסננים.',
        '2. במחבת מחממים את שמן הזית, מוסיפים את הבצל ומטגנים עד שהבצל שקוף.',
        '3. מוסיפים את השום ומטגנים דקה, ואז מוסיפים את הפטריות ומטגנים עד להזהבה.',
        '4. מוסיפים את השמנת ומבשלים על אש נמוכה 3 דקות (לא להרתיח חזק).',
        '5. מוסיפים את הפסטה ומי הפסטה, מערבבים ומתבלים במלח ופלפל.',
        'בתאבון'
    ].join('\n');
    var SAMPLE_TITLE_EN = 'Creamy mushroom pasta';
    var SAMPLE_EN = [
        'Ingredients:',
        '- 250 g penne pasta',
        '- 1 onion, finely chopped',
        '- 3 garlic cloves, crushed',
        '- 250 g mushrooms, sliced',
        '- 2 tbsp olive oil',
        '- 1 cup heavy cream (250 ml)',
        '- 1/2 cup pasta water',
        '- Salt and pepper to taste',
        '',
        'Instructions:',
        '1. Bring a large pot of salted water to a boil and cook the pasta for 8-10 minutes. Save half a cup of the cooking water and drain.',
        '2. Heat the olive oil in a pan, add the onion and fry until it turns translucent.',
        '3. Add the garlic and fry for a minute, then add the mushrooms and fry until golden.',
        '4. Add the cream and cook over low heat for 3 minutes (don\'t let it boil hard).',
        '5. Add the pasta and the pasta water, stir and season with salt and pepper.',
        'Enjoy!'
    ].join('\n');

    // ---------- state ----------
    var state = load() || { current: null, recent: [] };
    // current = { id, title, steps, unused, index, timers: [{id, label, step, endAt, left, paused, done}], auto, started }

    function load() {
        try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
    }
    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
    }

    // ---------- screens ----------
    var screens = { paste: $('cp-paste'), edit: $('cp-edit'), cook: $('cp-cook'), finish: $('cp-finish') };
    function show(name) {
        screens.paste.hidden = name !== 'paste';
        screens.edit.hidden = name !== 'edit';
        screens.cook.hidden = name !== 'cook';
        screens.finish.hidden = name !== 'finish';
        document.body.classList.toggle('cook-open', name === 'cook' || name === 'finish');
        if (name !== 'cook') releaseWake();
        if (name === 'paste') renderPaste();
        window.scrollTo(0, 0);
    }

    // ---------- 1. paste ----------
    function renderPaste() {
        var cur = state.current;
        var resume = $('cp-resume');
        if (cur && cur.started && cur.steps && cur.steps.length) {
            resume.hidden = false;
            $('cp-resume-title').textContent = cur.title;
            $('cp-resume-step').textContent = stepOf(cur.index + 1, cur.steps.length);
        } else resume.hidden = true;

        var list = $('cp-recent');
        list.innerHTML = '';
        var recent = (state.recent || []).filter(function (r) { return !(cur && cur.started && r.id === cur.id); });
        $('cp-recent-wrap').hidden = !recent.length;
        recent.forEach(function (r) {
            var li = document.createElement('li');
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'cp-recent-btn';
            b.textContent = r.title;
            var small = document.createElement('span');
            small.textContent = r.steps.length + L(' שלבים', ' steps');
            b.appendChild(small);
            b.addEventListener('click', function () {
                state.current = JSON.parse(JSON.stringify(r));
                state.current.index = 0; state.current.timers = []; state.current.started = false;
                save(); openEdit();
            });
            li.appendChild(b);
            list.appendChild(li);
        });
    }

    // Room for a full recipe, story and tips included (about 25 pages of text).
    var MAX_CHARS = 60000;
    // The box grows with the recipe, so a long paste is easy to read and fix.
    function growBox() {
        var box = $('cp-text');
        box.style.height = 'auto';
        box.style.height = Math.max(box.scrollHeight + 2, 0) + 'px';
    }
    $('cp-text').addEventListener('input', growBox);

    $('cp-sample').addEventListener('click', function () {
        $('cp-title').value = L(SAMPLE_TITLE_HE, SAMPLE_TITLE_EN);
        $('cp-text').value = L(SAMPLE_HE, SAMPLE_EN);
        growBox();
        $('cp-text').focus();
    });

    $('cp-form').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var text = $('cp-text').value;
        var err = $('cp-error');
        if (text.replace(/\s/g, '').length < 20) {
            err.textContent = L('נראה שהמתכון קצר מדי. הדבק את המצרכים ואת שלבי ההכנה.', 'The recipe looks too short. Paste the ingredients and the steps.');
            err.hidden = false; $('cp-text').focus(); return;
        }
        if (text.length > MAX_CHARS) {
            err.textContent = L('המתכון ארוך מאוד (יותר מ־60,000 תווים). הדבק רק את המצרכים ואת שלבי ההכנה.', 'This recipe is very long (over 60,000 characters). Paste just the ingredients and the steps.');
            err.hidden = false; $('cp-text').focus(); return;
        }
        var r = E.parseRecipe(text, $('cp-title').value);
        if (!r.steps.length) {
            err.textContent = L('לא מצאתי שלבי הכנה. נסה להוסיף שורה "הכנה:" לפני השלבים.', 'I couldn\'t find any steps. Try adding a line that says "Instructions:" before them.');
            err.hidden = false; return;
        }
        err.hidden = true;
        state.current = { id: String(Date.now()), title: r.title, steps: r.steps, unused: r.unused, index: 0, timers: [], auto: state.current ? !!state.current.auto : false, started: false };
        save();
        openEdit();
    });

    $('cp-resume-go').addEventListener('click', function () { openCook(); });
    $('cp-resume-drop').addEventListener('click', function () {
        if (state.current) { state.current.started = false; state.current.timers = []; }
        save(); renderPaste();
    });

    // ---------- 2. edit ----------
    function openEdit() {
        show('edit');
        renderEdit();
    }

    function renderEdit() {
        var cur = state.current;
        $('cp-edit-h').textContent = cur.title;
        $('cp-edit-sub').textContent = cur.steps.length + L(' שלבים קטנים. אפשר לתקן טקסט או למחוק שלב לפני שמתחילים.', ' small steps. You can fix the text or delete a step before you start.');
        var unused = $('cp-unused');
        if (cur.unused && cur.unused.length) {
            unused.hidden = false;
            unused.textContent = L('לא מצאתי שלב שמשתמש ב: ', 'No step uses: ') + cur.unused.join(', ') + L('. אם צריך, הוסף אותם לשלב המתאים.', '. If you need them, add them to the right step.');
        } else unused.hidden = true;

        var ol = $('cp-steps');
        ol.innerHTML = '';
        cur.steps.forEach(function (s, i) {
            var li = document.createElement('li');
            li.className = 'step-item cp-step';
            var n = document.createElement('span');
            n.className = 'step-num';
            n.textContent = i + 1;
            li.appendChild(n);
            var body = document.createElement('div');
            body.className = 'cp-step-body';
            var meta = [];
            if (s.section) meta.push(s.section);
            if (s.timer) meta.push('⏱ ' + s.timer.label);
            if (meta.length) {
                var m = document.createElement('p');
                m.className = 'cp-step-meta';
                m.textContent = meta.join(' · ');
                body.appendChild(m);
            }
            if (s.take && s.take.length) {
                var take = document.createElement('p');
                take.className = 'cp-step-take';
                take.textContent = L('קח: ', 'Take: ') + s.take.join(' · ');
                body.appendChild(take);
            }
            var ta = document.createElement('textarea');
            ta.className = 'cp-input cp-step-text';
            ta.rows = 1;
            ta.value = s.text;
            ta.setAttribute('aria-label', L('טקסט של שלב ', 'Text of step ') + (i + 1));
            ta.addEventListener('input', function () {
                s.text = ta.value;
                s.timer = E.findTimer(ta.value) || null;
                save();
            });
            body.appendChild(ta);
            if (s.done) {
                var d = document.createElement('p');
                d.className = 'cp-step-done';
                d.textContent = '✓ ' + s.done;
                body.appendChild(d);
            }
            if (s.warn) {
                var w = document.createElement('p');
                w.className = 'cp-step-warn';
                w.textContent = L('זהירות: ', 'Careful: ') + s.warn;
                body.appendChild(w);
            }
            var del = document.createElement('button');
            del.type = 'button';
            del.className = 'cp-step-del';
            del.textContent = L('מחק שלב', 'Delete step');
            del.setAttribute('aria-label', L('מחק את שלב ', 'Delete step ') + (i + 1));
            del.addEventListener('click', function () {
                cur.steps.splice(i, 1);
                save(); renderEdit();
                toast(L('השלב נמחק', 'Step deleted'));
            });
            body.appendChild(del);
            li.appendChild(body);
            ol.appendChild(li);
        });
        $('cp-start').disabled = !cur.steps.length;
    }

    $('cp-edit-back').addEventListener('click', function () { show('paste'); });
    $('cp-add-step').addEventListener('click', function () {
        state.current.steps.push({ section: '', take: [], text: '', done: '', warn: '', tip: '', timer: null, kind: 'cook' });
        save(); renderEdit();
        var all = document.querySelectorAll('.cp-step-text');
        if (all.length) all[all.length - 1].focus();
    });
    $('cp-start').addEventListener('click', function () {
        var cur = state.current;
        cur.steps = cur.steps.filter(function (s) { return s.text && s.text.trim(); });
        if (!cur.steps.length) return;
        cur.index = 0; cur.timers = []; cur.started = true;
        rememberRecent(cur);
        save();
        openCook();
    });

    function rememberRecent(cur) {
        var copy = { id: cur.id, title: cur.title, steps: cur.steps, unused: cur.unused };
        state.recent = [copy].concat((state.recent || []).filter(function (r) { return r.id !== cur.id; })).slice(0, 5);
    }

    // ---------- 3. cook ----------
    var wake = null;
    function keepScreenOn() {
        if (!('wakeLock' in navigator) || wake) return;
        navigator.wakeLock.request('screen').then(function (w) {
            wake = w;
            w.addEventListener('release', function () { wake = null; });
        }).catch(function () { /* not allowed: fine */ });
    }
    function releaseWake() { if (wake) { wake.release().catch(function () {}); wake = null; } }
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible' && !screens.cook.hidden) keepScreenOn();
    });

    function openCook() {
        var cur = state.current;
        if (!cur || !cur.steps.length) return;
        cur.started = true;
        save();
        // Steps read in the recipe's own language and direction.
        var heRecipe = isHe(cur.steps.map(function (x) { return x.text; }).join(' '));
        screens.cook.dir = heRecipe ? 'rtl' : 'ltr';
        screens.cook.lang = heRecipe ? 'he' : 'en';
        show('cook');
        $('cp-auto').checked = !!cur.auto;
        keepScreenOn();
        renderCook(true);
        $('cp-next').focus();
    }

    function renderCook(speakIt) {
        var cur = state.current;
        var s = cur.steps[cur.index];
        var total = cur.steps.length;
        $('cp-count').textContent = stepOf(cur.index + 1, total);
        $('cp-bar').style.width = ((cur.index + 1) / total * 100) + '%';
        setText('cp-section', s.section);
        var take = $('cp-take');
        var tl = $('cp-take-list');
        tl.innerHTML = '';
        if (s.take && s.take.length) {
            s.take.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; tl.appendChild(li); });
            take.hidden = false;
        } else take.hidden = true;
        $('cp-text-big').textContent = s.text;
        $('cp-text-big').classList.toggle('cp-text-long', s.text.length > 110);
        setText('cp-done', s.done ? '✓ ' + s.done : '');
        setText('cp-warn', s.warn ? L('זהירות: ', 'Careful: ') + s.warn : '');
        setText('cp-tip', s.tip ? L('טיפ: ', 'Tip: ') + s.tip : '');

        var tb = $('cp-timer-btn');
        var running = s.timer && cur.timers.filter(function (t) { return t.step === cur.index && !t.done; })[0];
        if (s.timer && !running) {
            tb.hidden = false;
            tb.textContent = L('⏱ הפעל טיימר ', '⏱ Start a timer: ') + E.formatTime(s.timer.seconds);
        } else tb.hidden = true;

        var next = cur.steps[cur.index + 1];
        $('cp-next-up').textContent = next ? L('הבא בתור: ', 'Up next: ') + shorten(next.text, 60) : L('זה השלב האחרון', 'This is the last step');
        $('cp-next').textContent = next ? L('סיימתי, הבא', 'Done, next') : L('סיימתי! בתאבון', 'Done! Enjoy');
        $('cp-prev').disabled = cur.index === 0;
        renderTimers();
        if (speakIt && cur.auto) speakStep();
    }

    function setText(id, text) { var el = $(id); el.textContent = text || ''; el.hidden = !text; }
    function shorten(t, n) { return t.length > n ? t.slice(0, n - 1).trim() + '…' : t; }

    function move(delta) {
        var cur = state.current;
        var ni = cur.index + delta;
        if (ni < 0) return;
        if (ni >= cur.steps.length) { finish(); return; }
        cur.index = ni;
        save();
        stopSpeaking();
        renderCook(true);
    }

    function finish() {
        var cur = state.current;
        cur.started = false;
        cur.timers = [];
        save();
        stopSpeaking();
        show('finish');
        $('cp-new').focus();
    }

    $('cp-next').addEventListener('click', function () { move(1); });
    $('cp-prev').addEventListener('click', function () { move(-1); });
    $('cp-exit').addEventListener('click', function () { stopSpeaking(); show('paste'); });
    $('cp-again').addEventListener('click', function () { state.current.index = 0; state.current.timers = []; openCook(); });
    $('cp-new').addEventListener('click', function () {
        $('cp-title').value = ''; $('cp-text').value = '';
        show('paste'); $('cp-text').focus();
    });
    document.addEventListener('keydown', function (e) {
        if (screens.cook.hidden) return;
        if (e.target && /TEXTAREA|INPUT/.test(e.target.tagName)) return;
        if (e.key === 'Escape') { stopSpeaking(); show('paste'); }
        else if (e.key === 'ArrowLeft') move(1);   // RTL: left is forward
        else if (e.key === 'ArrowRight') move(-1);
    });
    var touchX = null;
    screens.cook.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    screens.cook.addEventListener('touchend', function (e) {
        if (touchX === null) return;
        var dx = e.changedTouches[0].clientX - touchX;
        touchX = null;
        if (Math.abs(dx) > 70) move(dx > 0 ? 1 : -1); // RTL: swipe right = next
    });

    // ---------- timers (keep running while you move between steps) ----------
    var tick = null;
    $('cp-timer-btn').addEventListener('click', function () {
        var cur = state.current;
        var s = cur.steps[cur.index];
        if (!s.timer) return;
        cur.timers.push({ id: String(Date.now()), label: shorten(s.text, 28), step: cur.index, total: s.timer.seconds, endAt: Date.now() + s.timer.seconds * 1000, left: s.timer.seconds, paused: false, done: false });
        save();
        unlockAudio();
        renderCook(false);
        if (s.timer.background) toast(L('הטיימר רץ ברקע. אפשר להמשיך לשלב הבא.', 'The timer keeps running in the background. You can go on to the next step.'));
    });

    function timeLeft(t) { return t.paused ? t.left : Math.max(0, Math.round((t.endAt - Date.now()) / 1000)); }

    function renderTimers() {
        var cur = state.current;
        var box = $('cp-timers');
        box.innerHTML = '';
        if (!cur || !cur.timers.length) { box.hidden = true; stopTick(); return; }
        box.hidden = false;
        cur.timers.forEach(function (t) {
            var chip = document.createElement('div');
            chip.className = 'cp-timer' + (t.done ? ' cp-timer-done' : '');
            var lab = document.createElement('span');
            lab.className = 'cp-timer-label';
            lab.textContent = t.label;
            var time = document.createElement('span');
            time.className = 'cp-timer-time';
            time.textContent = t.done ? L('נגמר!', 'Time\'s up!') : E.formatTime(timeLeft(t));
            chip.appendChild(time);
            chip.appendChild(lab);
            if (!t.done) {
                var pause = document.createElement('button');
                pause.type = 'button';
                pause.className = 'cp-timer-btn-sm';
                pause.textContent = t.paused ? L('המשך', 'Resume') : L('השהה', 'Pause');
                pause.addEventListener('click', function () {
                    if (t.paused) { t.endAt = Date.now() + t.left * 1000; t.paused = false; }
                    else { t.left = timeLeft(t); t.paused = true; }
                    save(); renderTimers();
                });
                chip.appendChild(pause);
            }
            var x = document.createElement('button');
            x.type = 'button';
            x.className = 'cp-timer-btn-sm';
            x.textContent = t.done ? L('סגור', 'Close') : L('בטל', 'Cancel');
            x.addEventListener('click', function () {
                cur.timers = cur.timers.filter(function (o) { return o !== t; });
                save(); renderCook(false);
            });
            chip.appendChild(x);
            box.appendChild(chip);
        });
        startTick();
    }

    function startTick() { if (!tick) tick = setInterval(onTick, 1000); }
    function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
    function onTick() {
        var cur = state.current;
        if (!cur || screens.cook.hidden) return;
        var changed = false;
        cur.timers.forEach(function (t) {
            if (!t.done && !t.paused && timeLeft(t) <= 0) { t.done = true; changed = true; alarm(t); }
        });
        if (changed) save();
        renderTimers();
    }

    // ---------- sound, vibration, voice ----------
    var audio = null;
    function unlockAudio() {
        try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) { audio = null; }
    }
    function beep(at) {
        if (!audio) return;
        var o = audio.createOscillator(), g = audio.createGain();
        o.frequency.value = 880; o.type = 'sine';
        g.gain.setValueAtTime(0.0001, audio.currentTime + at);
        g.gain.exponentialRampToValueAtTime(0.35, audio.currentTime + at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + at + 0.35);
        o.connect(g); g.connect(audio.destination);
        o.start(audio.currentTime + at); o.stop(audio.currentTime + at + 0.4);
    }
    function alarm(t) {
        beep(0); beep(0.5); beep(1);
        if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
        toast(L('הטיימר נגמר: ', 'Timer done: ') + t.label);
        say(L('הטיימר נגמר. ', 'Timer done. ') + t.label);
    }

    var heVoice = null;
    function pickVoice() {
        if (!('speechSynthesis' in window)) return;
        var voices = window.speechSynthesis.getVoices() || [];
        heVoice = voices.filter(function (v) { return /^(he|iw)/i.test(v.lang); })[0] || null;
    }
    if ('speechSynthesis' in window) {
        pickVoice();
        window.speechSynthesis.onvoiceschanged = pickVoice;
    }
    function say(text) {
        if (!('speechSynthesis' in window)) return false;
        var u = new SpeechSynthesisUtterance(text);
        if (isHe(text)) {
            u.lang = 'he-IL';
            if (heVoice) u.voice = heVoice;
        } else u.lang = 'en-US';
        u.rate = 0.95;
        window.speechSynthesis.speak(u);
        return true;
    }
    function stopSpeaking() { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); }
    function speakStep() {
        var s = state.current.steps[state.current.index];
        stopSpeaking();
        var parts = [];
        if (s.take && s.take.length) parts.push(L('קח עכשיו: ', 'Take now: ') + s.take.join(', ') + '.');
        parts.push(s.text + '.');
        if (s.done) parts.push(s.done + '.');
        if (s.warn) parts.push(L('זהירות: ', 'Careful: ') + s.warn);
        var ok = say(parts.join(' '));
        if (!ok) toast(L('הדפדפן הזה לא יודע להקריא בקול.', 'This browser can\'t read out loud.'));
        else if (!heVoice && isHe(s.text)) toast(L('אם לא שומעים עברית, צריך להתקין קול עברי בהגדרות הטלפון.', 'If you can\'t hear Hebrew, add a Hebrew voice in your phone\'s settings.'));
    }
    $('cp-speak').addEventListener('click', function () { unlockAudio(); speakStep(); });
    $('cp-auto').addEventListener('change', function () {
        state.current.auto = $('cp-auto').checked;
        save();
        unlockAudio();
        if (state.current.auto) speakStep(); else stopSpeaking();
    });

    // ---------- toast ----------
    var toastTimer = null;
    function toast(text) {
        var el = $('cp-toast');
        el.textContent = text;
        el.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.hidden = true; }, 3500);
    }

    // ---------- start ----------
    show('paste');
})();
