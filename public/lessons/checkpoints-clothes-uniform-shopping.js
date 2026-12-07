/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    "cold": {
      "title": "Episode 6: La ropa preview",
      "words": [
        [
          "la ropa",
          "clothes (always singular in Spanish: la ropa es cara)",
          "es-ES"
        ],
        [
          "el vestido",
          "the dress (grammatically masculine: un vestido negro)",
          "es-ES"
        ],
        [
          "este jersey",
          "this jumper (never esto before a masculine singular noun)",
          "es-ES"
        ],
        [
          "me quedan bien",
          "they fit me well (plural verb for plural garments)",
          "es-ES"
        ],
        [
          "pagué / me pondré",
          "I paid (-gar → -gué) / I will put on (irregular stem)",
          "es-ES"
        ]
      ],
      "qs": [
        {
          "q": "Which sentence fixes Lucas's clothing, colour order, and dress gender errors?",
          "o": [
            "Las ropas son caras y llevo una roja camiseta con una vestido negra.",
            "La ropa es cara y llevo una camiseta roja con un vestido negro.",
            "La ropa son caras y llevo una camiseta roja con una vestido negro.",
            "La ropa es cara y llevo una roja camiseta con un vestido negro."
          ],
          "a": 1,
          "e": "La ropa is always singular (es cara), colours go after the noun (camiseta roja), and el vestido is masculine (un vestido negro)."
        },
        {
          "q": "How do you fix the two tense mistakes in \"Ayer pagé y me poneré zapatos marrónes\"?",
          "o": [
            "Ayer pagué y me pondré zapatos marrones.",
            "Ayer pagé y me pondré zapatos marrónes.",
            "Ayer pagué y me poneré zapatos marrones.",
            "Ayer pago y me puse zapatos marrones."
          ],
          "a": 0,
          "e": "Pagar becomes pagué in yo preterite, ponerse becomes irregular me pondré in simple future, and plural marrones drops the accent."
        }
      ]
    },
    "clothes": {
      "title": "Clothes, colours & patterns",
      "words": [
        [
          "llevar / ponerse",
          "to wear / to put on (never bare vestir for wearing)",
          "es-ES"
        ],
        [
          "los vaqueros / las zapatillas",
          "jeans / trainers (Spain standard vocabulary)",
          "es-ES"
        ],
        [
          "los jerséis / el chándal",
          "jumpers (plural of el jersey) / tracksuit (accent on á)",
          "es-ES"
        ],
        [
          "marrones / azul marino",
          "brown plural (drops accent) / navy blue (invariable shade)",
          "es-ES"
        ],
        [
          "de rayas / de cuadros / de lunares",
          "striped / checked / polka-dot (invariable after any noun)",
          "es-ES"
        ],
        [
          "Article-First Audit",
          "Check un/una/unos/unas first to lock colour gender and number"
        ]
      ],
      "qs": [
        {
          "q": "How do you translate \"I wear a red dress and brown shoes\" into Spanish?",
          "o": [
            "Llevo una vestido roja y unos zapatos marrónes.",
            "Llevo un rojo vestido y unos zapatos marrones.",
            "Llevo un vestido rojo y unos zapatos marrones.",
            "Visto un vestido rojo y unos zapatos marrónes."
          ],
          "a": 2,
          "e": "Use llevar, masculine un vestido rojo (colour after noun), and plural marrones with no written accent."
        },
        {
          "q": "Which option fixes ALL three errors in \"Las ropas son muy cara y llevo una falda azula marina de cuadras\"?",
          "o": [
            "La ropa es muy cara y llevo una falda azul marino de cuadros.",
            "Las ropas son muy caras y llevo una falda azul marina de cuadros.",
            "La ropa es muy caro y llevo una falda azul marino de cuadras.",
            "La ropa es muy cara y llevo una azula marina falda de cuadros."
          ],
          "a": 0,
          "e": "La ropa is always singular (es muy cara), two-word azul marino never changes, and checked pattern is always de cuadros."
        }
      ]
    },
    "uniform": {
      "title": "Debating school uniform",
      "words": [
        [
          "el uniforme escolar",
          "school uniform (masculine noun: práctico e incómodo)",
          "es-ES"
        ],
        [
          "tengo que llevar / está prohibido llevar",
          "I have to wear / it is forbidden to wear",
          "es-ES"
        ],
        [
          "ahorra tiempo / iguala a los alumnos",
          "saves time / makes students equal (uses personal a)",
          "es-ES"
        ],
        [
          "Por un lado… sin embargo…",
          "On the one hand… however… (balanced contrast connectives)",
          "es-ES"
        ],
        [
          "Me gustaría llevar…",
          "I would like to wear… (ideal uniform wish)",
          "es-ES"
        ],
        [
          "P-P-C-W Formula",
          "Pro, Pivot (sin embargo), Con, then Wish for balanced debates"
        ]
      ],
      "qs": [
        {
          "q": "Which sentence upgrades BOTH grammar details in \"El uniforme es práctico y iguala los alumnos\"?",
          "o": [
            "El uniforme es práctica e iguala los alumnos.",
            "El uniforme es práctico y iguala a los alumnos.",
            "El uniforme es práctico e iguala a los alumnos.",
            "El uniforme es práctico e iguala al alumnos."
          ],
          "a": 2,
          "e": "Switch y to e before i- (e iguala) so two ee sounds do not blur, and add personal a before people (a los alumnos)."
        },
        {
          "q": "How do you translate \"On the one hand, uniform saves time in the morning, however it is uncomfortable\"?",
          "o": [
            "Por un lado, el uniforme ahorra tiempo por la mañana; sin embargo, es incómoda.",
            "Por un lado, el uniforme ahorra tiempo por la mañana; sin embargo, es incómodo.",
            "En un lado, la uniforme ahorra tiempo por la mañana; aunque, es incómodo.",
            "Por otro lado, el uniforme ahorra tiempo por la mañana; pero, es incomodo."
          ],
          "a": 1,
          "e": "Use Por un lado, masculine el uniforme with masculine incómodo (with accent on ó), and sin embargo for however."
        }
      ]
    },
    "demonstratives": {
      "title": "Demonstratives: este vs ese",
      "words": [
        [
          "este / esta / estos / estas",
          "this / these near me (keep the T; never esto before nouns)",
          "es-ES"
        ],
        [
          "ese / esa / esos / esas",
          "that / those further away (no T; never eso before nouns)",
          "es-ES"
        ],
        [
          "¿Qué talla usa?",
          "What clothes size do you wear? (pequeña, mediana, grande)",
          "es-ES"
        ],
        [
          "¿Qué número calza?",
          "What shoe size do you take? (footwear only)",
          "es-ES"
        ],
        [
          "¿Puedo probármela? / los probadores",
          "Can I try it on (fem.)? / the changing rooms",
          "es-ES"
        ],
        [
          "T-Rule Rhyme",
          "This and These have T's; That and Those, no T goes"
        ]
      ],
      "qs": [
        {
          "q": "Which question fixes BOTH errors in \"¿Tiene esto vestido en un número más grande?\"?",
          "o": [
            "¿Tiene ese vestido en un número más grande?",
            "¿Tiene esto vestido en una talla más grande?",
            "¿Tiene esta vestido en una talla más grande?",
            "¿Tiene este vestido en una talla más grande?"
          ],
          "a": 3,
          "e": "Use este (never neuter esto) before masculine singular vestido, and feminine una talla for clothes size instead of número."
        },
        {
          "q": "Why does \"¿Puedo probármela?\" (for la chaqueta) carry a written accent on á?",
          "o": [
            "All Spanish infinitives carry a written accent on the final -ar.",
            "Attaching me and la adds two syllables, so á keeps stress on pro-BAR.",
            "Only feminine garments add an accent to reflexive verbs.",
            "The accent marks past tense rather than an infinitive verb."
          ],
          "a": 1,
          "e": "Adding two attached pronouns (me + la) lengthens probar by two syllables, so Spanish writes á to preserve stress on pro-BAR."
        }
      ]
    },
    "shopping": {
      "title": "Fit, prices & Spanish sales",
      "words": [
        [
          "me queda bien / me quedan bien",
          "it fits me well (sg.) / they fit me well (pl.)",
          "es-ES"
        ],
        [
          "¿Cuánto cuesta? / ¿Cuánto cuestan?",
          "How much does it cost? (sg.) / do they cost? (pl.)",
          "es-ES"
        ],
        [
          "me lo / la / los / las llevo",
          "I will take it / them (pronoun matches the garment)",
          "es-ES"
        ],
        [
          "una ganga / las rebajas",
          "a bargain / Spain's sales (7 January and July–August)",
          "es-ES"
        ],
        [
          "con tarjeta / en efectivo",
          "by card / in cash (checkout payment methods)",
          "es-ES"
        ],
        [
          "4-Part Plural Echo",
          "Make demonstrative, cuestan, quedan, and los/las plural together"
        ]
      ],
      "qs": [
        {
          "q": "How do you translate \"How much do those jeans cost? They fit me well, I'll take them\"?",
          "o": [
            "¿Cuánto cuesta esos vaqueros? Me queda bien, me lo llevo.",
            "¿Cuánto cuestan estos vaqueros? Me quedan bien, me las llevo.",
            "¿Cuánto cuestan esos vaqueros? Me quedan bien, me los llevo.",
            "¿Cuánto cuestan eso vaqueros? Me quedan buenos, me los llevo."
          ],
          "a": 2,
          "e": "Lock all four plurals for masculine plural far vaqueros: esos + cuestan + me quedan bien + me los llevo."
        },
        {
          "q": "Why does a boy still say \"Esta camisa me queda pequeña\" (feminine pequeña)?",
          "o": [
            "Because pequeña agrees with the garment (la camisa), the subject of quedar.",
            "Because all fit adjectives after quedar are always feminine singular.",
            "Because quedar only uses feminine endings in the present tense.",
            "Because pequeña is an invariable adjective like naranja or rosa."
          ],
          "a": 0,
          "e": "Quedar works like gustar: the garment (la camisa) is the subject, so both verb and fit adjective agree with it."
        }
      ]
    },
    "tenses": {
      "title": "Outfits across four tenses",
      "words": [
        [
          "me pongo / me puse",
          "I put on (Present yo-go) / I put on (irregular Preterite)",
          "es-ES"
        ],
        [
          "voy a ponerme / me pondré",
          "I am going to put on / I will put on (pondr- stem)",
          "es-ES"
        ],
        [
          "pagué / busqué",
          "I paid (-gar → -gué) / I looked for (-car → -qué)",
          "es-ES"
        ],
        [
          "fui de compras",
          "I went shopping (Preterite of ir; no written accent)",
          "es-ES"
        ],
        [
          "costó / costaron",
          "it cost (sg. Preterite) / they cost (pl. Preterite)",
          "es-ES"
        ],
        [
          "Ponerse 4-Step Drill",
          "Recite me pongo, me puse, voy a ponerme, me pondré"
        ]
      ],
      "qs": [
        {
          "q": "Which sentence accurately translates \"Yesterday I looked for black trainers and they cost fifty euros\"?",
          "o": [
            "Ayer buscé unas zapatillas negras y costó cincuenta euros.",
            "Ayer busqué unas zapatillas negras y costaron cincuenta euros.",
            "Ayer busqué unos zapatillas negros y costaron cincuenta euros.",
            "Ayer busco unas zapatillas negras y costaron cincuenta euros."
          ],
          "a": 1,
          "e": "Buscar uses -car → -qué (busqué) to keep the hard k sound, and plural unas zapatillas negras takes plural costaron."
        },
        {
          "q": "How do you translate \"For the party I will put on a black dress\" in the Simple Future?",
          "o": [
            "Para la fiesta me poneré un vestido negro.",
            "Para la fiesta me puse un vestido negro.",
            "Para la fiesta me pondré una vestido negra.",
            "Para la fiesta me pondré un vestido negro."
          ],
          "a": 3,
          "e": "Ponerse has the irregular Simple Future stem pondr- (me pondré), and el vestido is masculine (un vestido negro)."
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
