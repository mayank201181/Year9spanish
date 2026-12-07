/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Las vacaciones", "holidays; always feminine plural in Spanish", "es-ES"],
        ["Three time frames", "connect present habits, preterite past trips, and future plans"],
        ["al campo", "to the countryside; a + el always contracts to al", "es-ES"],
        ["a pie", "on foot; uses a, never en pie", "es-ES"]
      ],
      qs: [
        {
          q: "Which three time frames does a top Year 9 Spanish holiday paragraph connect?",
          o: [
            "Present habits, preterite completed past trips, and future plans",
            "Only past tenses with zero present or future verbs",
            "Commands, present continuous, and passive verbs",
            "Present habits and future plans, avoiding past verbs"
          ],
          a: 0,
          e: "A strong Year 9 holiday story links present (where you usually go), preterite (what you did last summer), and immediate or simple future plans."
        },
        {
          q: "Why did Acento flag 'mi hermana tomo el sol' in Lucas's Draft 1?",
          o: [
            "Because 'sol' should be feminine ('la sol')",
            "Because dropping the accent turns 'tomó' (she sunbathed) into 'tomo' (I take)",
            "Because 'tomar' is an irregular verb like 'ir'",
            "Because 'hermana' needs a plural verb ending"
          ],
          a: 1,
          e: "Without the written accent on -ó, 'tomo' means 'I take/sunbathe' in the present tense instead of 'she sunbathed' (tomó)."
        }
      ]
    },
    destinations: {
      title: "Destinations, transport & companions",
      words: [
        ["¿Cuándo? / ¿Adónde?", "When? / Where to? (slots 1 and 2 of the holiday blueprint)", "es-ES"],
        ["al extranjero", "abroad; masculine singular noun contracts a + el to al", "es-ES"],
        ["a la costa", "to the coast; feminine destinations keep a la", "es-ES"],
        ["en autocar / en barco", "by coach / by boat; drop el or la after en", "es-ES"],
        ["a pie / a caballo", "on foot / on horseback; transport exceptions taking a, not en", "es-ES"],
        ["con mi familia / mis amigos", "with my family (sg.) / my friends (pl.); match mi and mis", "es-ES"]
      ],
      qs: [
        {
          q: "Which Spanish sentence correctly fills the gaps: 'Todos los años vamos ___ extranjero ___ barco, pero en la isla nos movemos ___ pie'?",
          o: [
            "a el / en el / en",
            "a la / en / a",
            "al / en / a",
            "al / a / en"
          ],
          a: 2,
          e: "Masculine 'el extranjero' contracts a + el → al; vehicles take bare 'en' (en barco); and walking is always 'a pie'."
        },
        {
          q: "How do you translate 'In summer I go to the coast by coach with my family'?",
          o: [
            "En Verano voy al costa en el autocar con mis familia.",
            "En verano voy a la costa en autocar con mi familia.",
            "En verano voy en la costa a autocar con mi familia.",
            "En verano voy a costa en autocar con mis familia."
          ],
          a: 1,
          e: "Seasons stay lowercase (en verano), feminine 'la costa' takes 'a la', vehicles drop the article after 'en' (en autocar), and singular 'familia' takes 'mi'."
        }
      ]
    },
    preterite: {
      title: "Regular preterite & the accent rule",
      words: [
        ["pretérito indefinido", "the preterite tense for completed past holiday actions", "es-ES"],
        ["visité / visitó", "I visited / he or she visited; -AR accents on yo and él/ella", "es-ES"],
        ["comí / comió", "I ate / he or she ate; -ER and -IR share identical endings", "es-ES"],
        ["nadó vs nado", "he/she swam (past) vs I swim (present); accents carry tense and person", "es-ES"],
        ["comimos", "we ate; -ER nosotros changes from present comemos to past comimos", "es-ES"],
        ["lo pasé fenomenal", "I had a fantastic time; also lo pasé bomba or lo pasé fatal", "es-ES"]
      ],
      qs: [
        {
          q: "What is the exact difference between 'Nado en el mar' and 'Nadó en el mar'?",
          o: [
            "'Nado' means 'we swim' and 'Nadó' means 'they swam'",
            "Both mean 'I swam', and the accent is optional",
            "'Nado' means 'I swim' (present), while 'Nadó' means 'he/she swam' (preterite)",
            "'Nado' means 'he/she swims', while 'Nadó' means 'I swam'"
          ],
          a: 2,
          e: "Unaccented 'nado' is present yo (I swim), whereas accented 'nadó' is preterite él/ella (he/she swam)."
        },
        {
          q: "How do you translate 'My sister swam in the sea, we ate paella, and I had a fantastic time'?",
          o: [
            "Mi hermana nadó en el mar, comimos paella y lo pasé fenomenal.",
            "Mi hermana nado en el mar, comemos paella y lo pase fenomenal.",
            "Mi hermana nadé en el mar, comimos paella y lo pasó fenomenal.",
            "Mi hermana nadó en el mar, comamos paella y lo pasé fenomenal."
          ],
          a: 0,
          e: "Ella (-AR) takes -ó (nadó), nosotros (-ER) takes -imos (comimos), and 'I had a fantastic time' is 'lo pasé fenomenal'."
        }
      ]
    },
    irregulars: {
      title: "Sound shield & irregular superstars",
      words: [
        ["saqué / practiqué", "I took photos / I practised; -car changes to -qué in yo only", "es-ES"],
        ["jugué / llegué", "I played / I arrived; -gar changes to -gué in yo only", "es-ES"],
        ["crucé / empecé", "I crossed / I started; -zar changes to -cé in yo only", "es-ES"],
        ["fui / fue", "I went or was; he/she/it went or was (ir & ser, no accent)", "es-ES"],
        ["hice / hizo", "I did or made / he, she, it did (hacer preterite, no accent)", "es-ES"],
        ["vi / tuve", "I saw (ver) / I had (tener); irregular preterites with zero accents", "es-ES"]
      ],
      qs: [
        {
          q: "Which set correctly puts 'ir, tomar, sacar, jugar' into the yo preterite for a trip to Tenerife?",
          o: [
            "fuí, tome, sacé, jugé",
            "fui, tomé, saqué, juegué",
            "fue, tomé, saqué, jugué",
            "fui, tomé, saqué, jugué"
          ],
          a: 3,
          e: "'Fui' has no accent, regular 'tomé' wears -é, '-car' becomes 'saqué', and '-gar' becomes 'jugué' with no u→ue boot."
        },
        {
          q: "Why do 'ir' (to go) and 'ser' (to be) share 'fui' and 'fue', and how do you tell them apart?",
          o: [
            "Add an accent (fuí / fué) whenever you mean 'went'",
            "They are identical accent-free twins; context separates 'fui a + place' (went) from 'fue + adjective' (was)",
            "'Fui' always belongs to 'ir' and 'fue' always belongs to 'ser'",
            "Use 'estuve' instead of 'fui' whenever talking about holidays"
          ],
          a: 1,
          e: "Ir and ser share identical accent-free preterite forms; context shows 'Fui a Málaga' (went) versus 'Fue increíble' (was)."
        }
      ]
    },
    futureweather: {
      title: "Future plans & 3-tense weather",
      words: [
        ["V-A-I chain", "immediate future formula: present ir + a + infinitive"],
        ["vamos a viajar", "we are going to travel; never drop a or conjugate verb two", "es-ES"],
        ["viajaré / haré", "I will travel / I will do; simple future adds endings to infinitive", "es-ES"],
        ["me gustaría ir", "I would like to go (wish frame + infinitive)", "es-ES"],
        ["hizo / hace / va a hacer sol", "it was / is / is going to be sunny (3-tense weather)", "es-ES"],
        ["mucho calor", "very hot; weather nouns with hacer take mucho, never muy", "es-ES"]
      ],
      qs: [
        {
          q: "Why does Spanish say 'Mañana va a hacer mucho calor' instead of 'muy calor'?",
          o: [
            "Because 'calor' (heat) is a noun, and nouns with 'hacer' take 'mucho', not 'muy'",
            "Because 'muy' can never be used in future-tense sentences",
            "Because 'calor' is plural in Spanish weather expressions",
            "Because 'mucho' replaces 'muy' before every Spanish adjective"
          ],
          a: 0,
          e: "'Calor', 'frío', 'sol', and 'viento' are nouns, so they take 'mucho'; 'muy' is only for adjectives like 'muy nublado' or 'muy caluroso'."
        },
        {
          q: "How do you rewrite 'Voy a visitar Madrid y voy a hacer muchas fotos' in the simple future ('I will…')?",
          o: [
            "Visito Madrid y hago muchas fotos.",
            "Visité Madrid y hice muchas fotos.",
            "Visitaré Madrid y haré muchas fotos.",
            "Visitaremos Madrid y haceré muchas fotos."
          ],
          a: 2,
          e: "Regular simple future adds -é to the whole infinitive (visitaré), while 'hacer' uses the irregular stem har- (haré)."
        }
      ]
    },
    narratives: {
      title: "Opinions & 3-tense narratives",
      words: [
        ["N → P → F Bridge", "Normalmente (present), Pasado (preterite), Futuro (future plan)"],
        ["sin embargo / aunque", "however / although; contrast connectives linking ideas", "es-ES"],
        ["lo mejor fue que", "the best thing was that (followed by a preterite verb)", "es-ES"],
        ["lo peor fue que", "the worst thing was that (balanced lowlight + preterite)", "es-ES"],
        ["las vacaciones fueron divertidas", "the holidays were fun; feminine plural verb and adjective", "es-ES"],
        ["fue bueno vs lo pasé bien", "ser + adjective (bueno/genial) vs lo pasé + adverb (bien)", "es-ES"]
      ],
      qs: [
        {
          q: "Which sentence fixes all three errors in 'El verano pasado fui en Grecia, las vacaciones fue fantástico y el año que viene voy viajar a Portugal'?",
          o: [
            "El verano pasado fui a Grecia, las vacaciones fueron fantásticas y el año que viene voy a viajar a Portugal.",
            "El verano pasado fui a Grecia, las vacaciones fue fantásticas y el año que viene voy viajar a Portugal.",
            "El verano pasado fui en Grecia, las vacaciones fueron fantásticos y el año que viene voy a viajar a Portugal.",
            "El verano pasado fuí a Grecia, las vacaciones fueron fantásticas y el año que viene voy a viajar a Portugal."
          ],
          a: 0,
          e: "Use 'a' after ir (fui a Grecia), feminine plural 'fueron fantásticas' for 'las vacaciones', and keep 'a' in 'voy a viajar'."
        },
        {
          q: "Why is 'El viaje fue bien' incorrect, and how should you fix it?",
          o: [
            "'Viaje' is feminine, so you must write 'fue buena'",
            "'Bien' is an adverb; use an adjective with 'ser' ('El viaje fue bueno / genial') or pair 'bien' with 'lo pasé' ('Lo pasé bien')",
            "'Fue' can only mean 'he went', never 'it was'",
            "You must replace 'bien' with 'mucho bien' after 'ser'"
          ],
          a: 1,
          e: "'Ser' describes a noun and needs an adjective (fue bueno / genial), while the adverb 'bien' describes how you spent time (lo pasé bien)."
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
