/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Episode 4: La vida sana preview',
      words: [
        ['la vida sana', 'healthy living or a healthy lifestyle', 'es-ES'],
        ['mucha agua', 'lots of water (agua is feminine, never mucho agua)', 'es-ES'],
        ['se debe comer', 'one should eat (always followed by an infinitive)', 'es-ES'],
        ['deberías acostarte', 'you should go to bed (personal tú flips -se to -te)', 'es-ES']
      ],
      qs: [
        {
          q: "Which sentence fixes Lucas's quantifier gender errors?",
          o: [
            'Bebo mucho agua y como demasiado patatas fritas.',
            'Bebo mucha agua y como demasiadas patatas fritas.',
            'Bebo mucha agua y como demasiado patatas fritas.',
            'Bebo mucho agua y como demasiadas patatas fritas.'
          ],
          a: 1,
          e: 'Agua is feminine singular (mucha agua) and patatas fritas is feminine plural (demasiadas patatas fritas).'
        },
        {
          q: 'How do you fix the two errors in "Deberías acostarse temprano; el deporte me ayuda relajarme"?',
          o: [
            'Deberías acostarte temprano; el deporte me ayuda a relajarme.',
            'Deberías acostarse temprano; el deporte me ayuda a relajarme.',
            'Deberías acostarte temprano; el deporte me ayuda relajarme.',
            'Deberías te acuestas temprano; el deporte me ayuda relajarme.'
          ],
          a: 0,
          e: 'Personal deberías flips reflexive -se to -te (acostarte), and ayudar always needs the preposition a before an infinitive.'
        }
      ]
    },
    diet: {
      title: 'Balanced diet & healthy habits',
      words: [
        ['llevar una dieta equilibrada', 'to follow a balanced diet', 'es-ES'],
        ['cinco raciones de fruta y verdura', 'five portions of fruit and vegetables (plural drops accent)', 'es-ES'],
        ['la comida basura / los refrescos azucarados', 'junk food / sugary fizzy drinks', 'es-ES'],
        ['demasiada grasa / demasiado azúcar', 'too much fat (feminine) / too much sugar (masculine)', 'es-ES'],
        ['en lugar de', 'instead of (contrasts healthy and unhealthy habits)', 'es-ES'],
        ['La Dieta Mediterránea', 'UNESCO-recognised diet of olive oil, fresh veg, legumes, oily fish, and nuts', 'es-ES']
      ],
      qs: [
        {
          q: 'Which Spanish sentence translates "Sugary fizzy drinks are unhealthy because they have too much sugar"?',
          o: [
            'Los refrescos azucarados es poco saludable porque tiene demasiada azúcar.',
            'Los refrescos azucarados son poco saludables porque tienen demasiada azúcar.',
            'Los refrescos azucarados son poco saludables porque tienen demasiado azúcar.',
            'Los refrescos azucarados son poco saludable porque tienen demasiados azúcar.'
          ],
          a: 2,
          e: 'Refrescos azucarados is masculine plural (son poco saludables, tienen), and azúcar is masculine singular (demasiado azúcar).'
        },
        {
          q: 'Why does "demasiada" end in -a in "Comí demasiada comida rápida" yet stay "demasiado" in "La comida es demasiado grasienta"?',
          o: [
            'Comida is masculine when paired with grasienta.',
            'Before a noun demasiado agrees like an adjective; before an adjective it is an unchanging adverb.',
            'Demasiado only agrees in the preterite tense, never in the present tense.',
            'Grasienta already ends in -a, so Spanish drops the -a on demasiado.'
          ],
          a: 1,
          e: 'Before a noun (comida rápida), demasiado acts as an adjective and agrees; before an adjective (grasienta), it is an adverb and never changes.'
        }
      ]
    },
    advice: {
      title: 'Giving lifestyle advice',
      words: [
        ['se debe / no se debe', 'one should / one must not (followed by infinitive)', 'es-ES'],
        ['hay que / no hay que', 'one must / must not (impersonal, never changes for person)', 'es-ES'],
        ['deberías / no deberías', 'you should / should not (polite personal advice; accent on í)', 'es-ES'],
        ['es imprescindible', 'it is essential to (followed directly by infinitive, no que)', 'es-ES'],
        ['para estar en forma', 'in order to keep fit (para + infinitive purpose clause)', 'es-ES'],
        ['One Conjugated Boss Per Clause', 'After any advice frame, leave the next verb in the infinitive']
      ],
      qs: [
        {
          q: 'Why is "No tienes que comer comida basura" a weak translation of "You must not eat junk food"?',
          o: [
            'No tienes que means "you do not have to" (optional); use no se debe or no deberías instead.',
            'Tener que cannot be followed by an infinitive verb in Spanish.',
            'Comida basura is feminine, so tienes que must change to tienes qua.',
            'No tienes que can only be used in the preterite past tense.'
          ],
          a: 0,
          e: 'No tienes que means "you do not have to" (optional). For strong advice against a habit, use no se debe or no deberías.'
        },
        {
          q: 'Which pair correctly translates (a) "One must go to bed early" and (b) "You should go to bed early"?',
          o: [
            '(a) Hay que acostarte temprano.  (b) Deberías acostarse temprano.',
            '(a) Hay que acuestas temprano.  (b) Deberías te acuestas temprano.',
            '(a) Hay que acostarse temprano.  (b) Deberías acostarte temprano.',
            '(a) Hay que acostarse temprano.  (b) Deberías acostarse temprano.'
          ],
          a: 2,
          e: 'Impersonal hay que keeps -se on the reflexive infinitive (acostarse), whereas personal tú deberías flips -se to -te (acostarte).'
        }
      ]
    },
    wellbeing: {
      title: 'Sport, sleep & mental wellbeing',
      words: [
        ['me ayuda a relajarme', 'it helps me to relax (always a after ayudar)', 'es-ES'],
        ['reduce el estrés / despeja la mente', 'it reduces stress / it clears the mind', 'es-ES'],
        ['me acuesto / me siento', 'I go to bed (o→ue reflexive) / I feel (e→ie reflexive)', 'es-ES'],
        ['tres veces a la semana', 'three times a week (always use a la / al, never en)', 'es-ES'],
        ['juego al tenis / hago natación', 'I play tennis (ball/racket sport) / I do swimming (individual)', 'es-ES'],
        ['el paseo / los polideportivos', 'relaxed Spanish evening walk / public municipal sports centres', 'es-ES']
      ],
      qs: [
        {
          q: 'How do you translate "I go out for a run three times a week because it helps me to relax and reduces stress"?',
          o: [
            'Salgo a correr tres veces en una semana porque me ayuda relajarme y reduce el estrés.',
            'Salgo a correr tres veces a la semana porque me ayuda a relajarme y reduce el estrés.',
            'Salo a correr tres veces a la semana porque me ayuda a relajar y reduce el estrés.',
            'Salgo correr tres veces a la semana porque me ayuda en relajarme y reduce el estrés.'
          ],
          a: 1,
          e: 'Use yo-go salgo a correr, frequency phrase tres veces a la semana, mandatory a after ayudar (me ayuda a relajarme), and accent on estrés.'
        },
        {
          q: 'Which sentence fills both gaps accurately: "Los martes ______ ______ tenis y los jueves ______ natación"?',
          o: [
            'Los martes hago al tenis y los jueves juego natación.',
            'Los martes juego el tenis y los jueves hago la natación.',
            'Los martes jugo al tenis y los jueves haco natación.',
            'Los martes juego al tenis y los jueves hago natación.'
          ],
          a: 3,
          e: 'Ball and racket games use jugar (u→ue: juego) + a + el (al tenis); individual activities like natación use yo-go hacer (hago natación).'
        }
      ]
    },
    resolutions: {
      title: 'Future health resolutions',
      words: [
        ['voy a beber / voy a acostarme', 'I am going to drink / go to bed (ir + a + inf.)', 'es-ES'],
        ['comeré / dormiré / comeremos', 'I will eat / sleep / we will eat (no accent on -emos)', 'es-ES'],
        ['haré / tendré / podré / saldré / pondré', 'will do / have / be able / go out / put (H-T-P-S-P)', 'es-ES'],
        ['dejaré de comer comida rápida', 'I will give up eating fast food (always infinitive after de)', 'es-ES'],
        ['Five Hats, One Bare Head (-emos)', 'Simple Future accents go on -é, -ás, -á, -éis, -án, never -emos']
      ],
      qs: [
        {
          q: 'Spot and fix both errors in: "El año que viene nosotros comerémos menos dulces y poderemos correr cinco kilómetros."',
          o: [
            'El año que viene nosotros comeremos menos dulces y podremos correr cinco kilómetros.',
            'El año que viene nosotros comerémos menos dulces y podremos correr cinco kilómetros.',
            'El año que viene nosotros comeremos menos dulces y poderemos correr cinco kilómetros.',
            'El año que viene nosotros comemos menos dulces y podré correr cinco kilómetros.'
          ],
          a: 0,
          e: 'Nosotros Simple Future (-emos) never carries an accent (comeremos), and poder uses the irregular stem podr- (podremos).'
        },
        {
          q: 'How do you say "From now on I will give up eating fast food and I will sleep eight hours"?',
          o: [
            'A partir de ahora dejaré de comiendo comida rápida y dormé ocho horas.',
            'A partir de ahora dejaré comer comida rápida y dormiré ocho horas.',
            'A partir de ahora dejaré de comer comida rápida y dormiré ocho horas.',
            'A partir de ahora voy dejar de comiendo comida rápida y dormiré ocho horas.'
          ],
          a: 2,
          e: 'Use dejar de + infinitive (dejaré de comer, never -ndo after a preposition!) and full infinitive + -é for dormiré.'
        }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
