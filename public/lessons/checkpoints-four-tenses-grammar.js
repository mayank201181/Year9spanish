/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
  "cold": {
    "title": "Cold open",
    "words": [
      [
        "Los cuatro tiempos",
        "the four core tenses: Present, Preterite, Immediate and Simple Future",
        "es-ES"
      ],
      [
        "podemos / jugamos",
        "we can / we play; nosotros never stem-changes in the present boot",
        "es-ES"
      ],
      [
        "hablo / hablé",
        "I speak (present) vs I spoke (preterite with mandatory accent)",
        "es-ES"
      ],
      [
        "voy a viajar",
        "I am going to travel; never drop the preposition a",
        "es-ES"
      ],
      [
        "tendré / haré",
        "I will have / I will do (irregular simple future stems)",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "Which four core tenses make up the Year 9 Spanish engine introduced by Señora Ruiz?",
        "o": [
          "Present, Preterite, Immediate Future, and Simple Future",
          "Present, Imperfect, Subjunctive, and Passive",
          "Preterite, Pluperfect, Commands, and Future",
          "Only Present and Preterite for Year 9 essays"
        ],
        "a": 0,
        "e": "Top-band Year 9 Spanish paragraphs rest on controlling Present, Preterite, Immediate Future, and Simple Future accurately."
      },
      {
        "q": "Why did Acento shout '¡Alto!' at Lucas's line 'Ayer hablo con mi amigo' and 'hablarémos'?",
        "o": [
          "Because 'hablar' is an irregular -ER verb",
          "Because 'hablo' is present ('I speak'), not preterite 'hablé', and '-emos' never takes an accent",
          "Because 'ayer' only works with the Simple Future",
          "Because 'hablarémos' needs two accents instead of one"
        ],
        "a": 1,
        "e": "'Ayer' requires preterite 'hablé' (I spoke), not present 'hablo', and the simple future nosotros ending '-emos' never carries an accent."
      }
    ]
  },
  "present": {
    "title": "Present tense, boot verbs & yo-go",
    "words": [
      [
        "Boot stem-change rule",
        "stem vowel changes in yo, tú, él, ellos; never nosotros or vosotros"
      ],
      [
        "prefiero / preferimos",
        "I prefer (inside boot) vs we prefer (outside boot, regular)",
        "es-ES"
      ],
      [
        "juego / jugamos",
        "I play / we play; jugar is the only u-to-ue boot verb",
        "es-ES"
      ],
      [
        "tengo / hago / salgo",
        "I have / I do / I go out (yo-go verbs)",
        "es-ES"
      ],
      [
        "ser / estar",
        "identity or traits (soy, es) vs location or state (estoy, está)",
        "es-ES"
      ],
      [
        "desde hace",
        "for [duration] with present tense for ongoing actions",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "Why do 'nosotros preferimos' and 'nosotros podemos' NOT stem-change in the present tense?",
        "o": [
          "Because all -ER and -IR verbs are completely irregular in nosotros",
          "Because they sit outside the boot, where spoken stress shifts onto the verb ending",
          "Because nosotros only stem-changes in the preterite tense",
          "Because Spanish drops the stem vowel in plural subjects"
        ],
        "a": 1,
        "e": "Inside the boot (yo, tú, él, ellos), stress hits the stem vowel; in nosotros and vosotros, stress shifts to the ending so the stem stays regular."
      },
      {
        "q": "How do you translate 'Normally I play football, we sleep eight hours, and I have studied Spanish for three years'?",
        "o": [
          "Normalmente jugamos al fútbol, duermimos ocho horas y estudié español desde hace tres años.",
          "Normalmente juego al fútbol, duermimos ocho horas y estudio español desde hace tres años.",
          "Normalmente juego al fútbol, dormimos ocho horas y estudio español desde hace tres años.",
          "Normalmente jugo al fútbol, dormimos ocho horas y estudio español por tres años."
        ],
        "a": 2,
        "e": "'Juego' sits inside the u→ue boot, 'dormimos' stays regular outside the boot, and ongoing duration uses Present tense + 'desde hace'."
      }
    ]
  },
  "preterite": {
    "title": "Preterite: regulars, -car/-gar/-zar & irregulars",
    "words": [
      [
        "hablo / habló",
        "I speak (present) vs he or she spoke (preterite accent)",
        "es-ES"
      ],
      [
        "saqué / jugué / empecé",
        "I took / I played / I started (-car/-gar/-zar guard in yo only)",
        "es-ES"
      ],
      [
        "fui / fue",
        "I went or was / he, she, it went or was (no accent)",
        "es-ES"
      ],
      [
        "tuve / estuve",
        "I had (tener) / I was (estar); strong irregulars with zero accents",
        "es-ES"
      ],
      [
        "hice / hizo",
        "I did or made / he, she, it did (c to z, no accent)",
        "es-ES"
      ],
      [
        "vi / di",
        "I saw (ver) / I gave (dar); monosyllables never carry accents",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "Why does Spanish change 'sacar → saqué', 'llegar → llegué', and 'empezar → empecé' ONLY in the yo preterite?",
        "o": [
          "Because yo (-é) is the only preterite ending starting with 'e', which would alter the consonant sound",
          "Because all -AR verbs change spelling in every person of the past tense",
          "Because Spanish verbs never end in -é without a u before it",
          "Because 'sacar' and 'jugar' are u→ue boot verbs in the preterite"
        ],
        "a": 0,
        "e": "Before 'e', c softens and g turns harsh (and Spanish avoids 'ze'); since only yo (-é) starts with 'e', only yo changes spelling."
      },
      {
        "q": "Which sentence has ZERO accent or spelling errors in the preterite?",
        "o": [
          "Ayer jugé al baloncesto, hicé mis deberes, fuí al cine y mi hermana hico un pastel.",
          "Ayer jugué al baloncesto, hice mis deberes, fui al cine y mi hermana hizo un pastel.",
          "Ayer juegué al baloncesto, hice mis deberes, fui al cine y mi hermana hizó un pastel.",
          "Ayer jugué al baloncesto, hicé mis deberes, fuí al cine y mi hermana hizo un pastel."
        ],
        "a": 1,
        "e": "'-gar' becomes 'jugué' (with no u→ue boot), and strong irregulars 'hice', 'fui', and 'hizo' (c→z) carry zero written accents."
      }
    ]
  },
  "futures": {
    "title": "Immediate future vs regular simple future",
    "words": [
      [
        "el futuro próximo",
        "immediate future for near plans: present ir + a + infinitive",
        "es-ES"
      ],
      [
        "vamos a viajar",
        "we are going to travel; never drop a or conjugate verb two",
        "es-ES"
      ],
      [
        "el futuro simple",
        "simple future: full infinitive + -é, -ás, -á, -emos, -éis, -án",
        "es-ES"
      ],
      [
        "5 Accents, 1 Free Pass",
        "accent every simple future ending except nosotros (-emos)"
      ],
      [
        "iré / seré",
        "I will go / I will be; both ir and ser are 100% regular",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "What stays completely intact when you form a regular Simple Future verb like 'viajaré' or 'comeremos'?",
        "o": [
          "Only the first letter of the verb",
          "The entire infinitive (-ar, -er, or -ir stays attached before the future ending)",
          "The present-tense boot stem change",
          "The preposition 'a' right before the ending"
        ],
        "a": 1,
        "e": "Unlike Present and Preterite, Simple Future glues -é, -ás, -á, -emos, -éis, -án straight onto the FULL infinitive."
      },
      {
        "q": "Which Simple Future form obeys the '5 Accents, 1 Free Pass' rule?",
        "o": [
          "hablarémos (we will speak)",
          "viajare (I will travel)",
          "hablaremos (we will speak — no accent on -emos!)",
          "comeran (they will eat)"
        ],
        "a": 2,
        "e": "Five endings (-é, -ás, -á, -éis, -án) carry a written accent, while nosotros (-emos) gets a free pass because stress falls naturally on '-re-'."
      }
    ]
  },
  "irrfuture": {
    "title": "Irregular simple future stems (3 groups)",
    "words": [
      [
        "Drop-E (Po-Que-Sa-Ha)",
        "podr-, querr-, sabr-, habr- drop the infinitive -e-"
      ],
      [
        "habrá",
        "there will be (simple future of haber: habr- + -á)",
        "es-ES"
      ],
      [
        "Add-D (Te-Sa-Ve-Po)",
        "tendr-, saldr-, vendr-, pondr- swap the vowel for -d-"
      ],
      [
        "tendré / saldrán",
        "I will have / they will go out (Add-D stems)",
        "es-ES"
      ],
      [
        "haré / diré",
        "I will do / I will say (Short-2 stems: har-, dir-)",
        "es-ES"
      ]
    ],
    "qs": [
      {
        "q": "Which option correctly puts 'hacer (yo)', 'salir (ellos)', 'poder (tú)', and 'haber (there will be)' into the Simple Future?",
        "o": [
          "haceré, salirán, poderás, haberá",
          "haré, saldrán, podrás, habrá",
          "haré, salerán, podrás, habré",
          "hice, saldrán, pudrás, habrá"
        ],
        "a": 1,
        "e": "Use the irregular stems har- (haré), saldr- (saldrán), podr- (podrás), and habr- (habrá) with the standard simple future endings."
      },
      {
        "q": "What happens to the 6 Simple Future endings (-é, -ás, -á, -emos, -éis, -án) when you use an irregular stem like 'tendr-'?",
        "o": [
          "They lose all their written accents like irregular preterites",
          "They change to -e, -iste, -o, -imos, -isteis, -ieron",
          "They stay 100% identical to regular Simple Future endings",
          "They add an extra accent onto -emos (tendrémos)"
        ],
        "a": 2,
        "e": "In Simple Future, only the stem changes; the six endings (-é, -ás, -á, -emos, -éis, -án) stay 100% identical."
      }
    ]
  },
  "mixing": {
    "title": "Weaving all four tenses in exams",
    "words": [
      [
        "The R-Test",
        "compré (-ar- gone = past) vs compraré (full infinitive = future)"
      ],
      [
        "compré / compraré",
        "I bought (preterite) vs I will buy (simple future)",
        "es-ES"
      ],
      [
        "tengo / tuve / tendré",
        "I have / I had / I will have (tener across tenses)",
        "es-ES"
      ],
      [
        "sin embargo / por eso",
        "however / therefore; pivot connectives bridging time frames",
        "es-ES"
      ],
      [
        "4-Color Audit",
        "check at least 1 Preterite, 1 Present, 1 Near Future, 1 Simple Future"
      ]
    ],
    "qs": [
      {
        "q": "Using the R-Test, what is the exact difference between 'compré' and 'compraré'?",
        "o": [
          "'Compré' means 'I buy' (present) and 'compraré' means 'I bought' (past)",
          "'Compré' means 'I bought' (preterite: -ar- is gone) and 'compraré' means 'I will buy' (simple future: full infinitive + -é)",
          "Both mean 'I will buy', and the -ar- is optional",
          "'Compré' means 'he bought' and 'compraré' means 'we will buy'"
        ],
        "a": 1,
        "e": "Before -é, dropping -ar gives Preterite 'compré' (I bought), whereas keeping the full infinitive 'comprar' gives Simple Future 'compraré' (I will buy)."
      },
      {
        "q": "Which sentence fixes all three tense clashes in 'Normalmente jugué al tenis, pero ayer juego al fútbol y mañana voy a jugué'?",
        "o": [
          "Normalmente juego al tenis, pero ayer jugé al fútbol y mañana voy a jugar.",
          "Normalmente jugaba al tenis, pero ayer juego al fútbol y mañana voy a jugar.",
          "Normalmente juego al tenis, pero ayer jugué al fútbol y mañana voy a jugar.",
          "Normalmente jugaré al tenis, pero ayer jugué al fútbol y mañana voy a juego."
        ],
        "a": 2,
        "e": "'Normalmente' triggers Present boot 'juego', 'ayer' triggers Preterite '-gar' 'jugué', and 'voy a' requires infinitive 'jugar'."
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
