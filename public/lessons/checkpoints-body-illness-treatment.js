/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    "cold": {
      "title": "Cold open",
      "words": [
        [
          "me duele la cabeza",
          "My head hurts; doler takes definite articles el or la, never mi.",
          "es-ES"
        ],
        [
          "me duelen los pies",
          "My feet hurt; plural body parts require duelen with an -n.",
          "es-ES"
        ],
        [
          "la mano",
          "The hand; a classic feminine noun trap despite ending in -o.",
          "es-ES"
        ],
        [
          "estoy constipado",
          "I have a blocked-up head cold; famous false friend, never means constipated.",
          "es-ES"
        ],
        [
          "me he roto el brazo",
          "I have broken my arm; romper uses the irregular participle roto.",
          "es-ES"
        ]
      ],
      "qs": [
        {
          "q": "In Lucas's Draft 1 Doctor Card, why did Acento and Tense reject «me duele mi cabeza» and «me duele los pies»?",
          "o": [
            "doler never uses possessive mi (use la cabeza) and plural los pies needs duelen",
            "cabeza is masculine singular and pies takes singular duele",
            "doler must always be used in the preterite tense for aches",
            "possessive mi is required before every Spanish body part"
          ],
          "a": 0,
          "e": "With doler, always use definite articles (el/la/los/las) instead of mi, and match duelen to plural body parts like los pies."
        },
        {
          "q": "Why did Plaza warn Lucas about saying «estoy constipado» and «estoy fiebre»?",
          "o": [
            "estoy constipado means a blocked-up head cold, and fiebre needs tener (tengo fiebre)",
            "estoy constipado means constipated, and fiebre uses ser (soy fiebre)",
            "constipado is a noun, so it must pair with tengo constipado",
            "fiebre is an adjective that must agree with gender (fiebra)"
          ],
          "a": 0,
          "e": "estoy constipado/a is a false friend meaning having a sniffly head cold, while fiebre is a symptom noun requiring tengo fiebre."
        }
      ]
    },
    "doler": {
      "title": "Body parts & me duele / duelen",
      "words": [
        [
          "doler (o → ue)",
          "To hurt; works backwards like gustar so verb matches the body part.",
          "es-ES"
        ],
        [
          "el oído / los oídos",
          "Inner ear or ears; always use this word for earache, not oreja.",
          "es-ES"
        ],
        [
          "el estómago",
          "The stomach; masculine singular noun that always needs a written accent.",
          "es-ES"
        ],
        [
          "A Sofía le duele la garganta",
          "Sofía has a sore throat; place A plus person before le.",
          "es-ES"
        ],
        [
          "me duele mucho la espalda",
          "My back hurts a lot; use mucho after doler, never muy.",
          "es-ES"
        ],
        [
          "1 = DUELE, 2+ = DUELEN, ZERO 'MI'",
          "Memory hook: match singular or plural verb and replace mi with el/la."
        ]
      ],
      "qs": [
        {
          "q": "Which Spanish sentence accurately translates \"My teeth hurt a lot\" and \"Marcos has a stomach ache\"?",
          "o": [
            "Me duele muy los dientes. / Marcos duele el estomago.",
            "Me duelen mucho los dientes. / A Marcos le duele el estómago.",
            "Me duelen muy mis dientes. / A Marcos duele el estómago.",
            "Me duele mucho los dientes. / A Marcos le duelen el estómago."
          ],
          "a": 1,
          "e": "Plural los dientes takes duelen + mucho (never muy), and naming Marcos requires A Marcos + le duele el estómago (accent on ó)."
        },
        {
          "q": "How do you fix both errors in «Me duele mi mano y me duele la oreja» (for inner earache)?",
          "o": [
            "Me duele el mano y me duele el oído.",
            "Me duelen la mano y me duele la oreja.",
            "Me duele la mano y me duele el oído.",
            "Me duele mi mano y me duelen los orejas."
          ],
          "a": 2,
          "e": "Replace mi with feminine definite article la mano, and use inner ear el oído (accent on í) rather than outer ear la oreja."
        }
      ]
    },
    "symptoms": {
      "title": "Tener, estar & recent injuries",
      "words": [
        [
          "tengo fiebre / tos / gripe",
          "I have a fever, cough, or flu; tener plus fixed symptom nouns.",
          "es-ES"
        ],
        [
          "estoy mareado / mareada",
          "I feel dizzy; estar plus temporary adjective agreeing with patient gender.",
          "es-ES"
        ],
        [
          "me he roto la pierna",
          "I have broken my leg; reflexive perfect with irregular participle roto.",
          "es-ES"
        ],
        [
          "me he torcido el tobillo",
          "I have twisted or sprained my ankle; recent injury plus definite article.",
          "es-ES"
        ],
        [
          "me he hecho daño",
          "I have hurt myself; hacer uses the irregular past participle hecho.",
          "es-ES"
        ],
        [
          "TENER takes Things; ESTAR takes States",
          "Memory hook: nouns pair with tener, while agreeing condition adjectives use estar."
        ]
      ],
      "qs": [
        {
          "q": "Lucía says: \"I have a fever, I feel dizzy, and I have sprained my ankle.\" Which translation is spotless?",
          "o": [
            "Estoy fiebre, soy mareada y me he torcido mi tobillo.",
            "Tengo una fiebre, estoy mareado y me he torcido el tobillo.",
            "Tengo fiebre, estoy mareada y me he torcido el tobillo.",
            "Tengo fiebre, estoy mareada y me he rompido el tobillo."
          ],
          "a": 2,
          "e": "Use tengo fiebre (no una), feminine agreement estoy mareada for Lucía, and reflexive perfect me he torcido el tobillo."
        },
        {
          "q": "Which correction properly fixes «Soy enfermo y me he rompido la pierna» for a boy?",
          "o": [
            "Estoy enfermo y me he roto la pierna.",
            "Tengo enfermo y me he roto mi pierna.",
            "Estoy enferma y me he rompido la pierna.",
            "Soy enfermo y me he hecho la pierna."
          ],
          "a": 0,
          "e": "Temporary illness requires estar (Estoy enfermo), and romper has the irregular past participle roto (never rompido)."
        }
      ]
    },
    "pharmacy": {
      "title": "Pharmacy, remedies & desde hace",
      "words": [
        [
          "desde hace tres días",
          "For three days; ongoing symptoms stay in the Present tense plus duration.",
          "es-ES"
        ],
        [
          "la farmacia de guardia",
          "Twenty-four-hour duty pharmacy marked by Spain's glowing green cross.",
          "es-ES"
        ],
        [
          "las pastillas / el jarabe",
          "Tablets or pills and cough syrup from the Spanish pharmacy shelf.",
          "es-ES"
        ],
        [
          "una tirita / una venda",
          "A sticking plaster (Spain standard) and a bandage for sprains.",
          "es-ES"
        ],
        [
          "la receta",
          "A doctor's medical prescription (context distinguishes it from cooking recipe).",
          "es-ES"
        ],
        [
          "tienes que descansar en cama",
          "You have to rest in bed; advice modals always take an infinitive.",
          "es-ES"
        ]
      ],
      "qs": [
        {
          "q": "How do you translate \"I have had a cough for four days\" when the cough is still happening now?",
          "o": [
            "He tenido tos desde hace cuatro días.",
            "Tuve tos desde hace cuatro días.",
            "Tengo tos desde hace cuatro días.",
            "Estoy tos desde hace cuatro dias."
          ],
          "a": 2,
          "e": "Because the cough still continues now, Spanish locks the verb into the Present tense + desde hace + time (with accented días)."
        },
        {
          "q": "As a pharmacist speaking to a teenager (tú), which advice sentence is grammatically accurate?",
          "o": [
            "Tienes que tomas este jarabe dos veces al día y descansas.",
            "Tienes que tomar este jarabe dos veces al día y descansar en cama.",
            "Debes tomando este jarabe cada ocho horas y bebes agua.",
            "Hay que toma esta jarabe dos veces al día y descansar."
          ],
          "a": 1,
          "e": "Every advice frame (tienes que, debes, hay que) is followed directly by infinitives (tomar, descansar), and el jarabe is masculine (este)."
        }
      ]
    },
    "dialogue": {
      "title": "Doctor & pharmacy consultation",
      "words": [
        [
          "¿Qué te pasa?",
          "What is the matter with you? Classic doctor consultation opening question.",
          "es-ES"
        ],
        [
          "No me encuentro bien",
          "I do not feel well; natural patient opener in a clinic role-play.",
          "es-ES"
        ],
        [
          "¿Necesito una receta?",
          "Do I need a prescription? Key counter question at the doctor or pharmacy.",
          "es-ES"
        ],
        [
          "¿Cuánto cuesta? / ¿Cuánto cuestan?",
          "How much does it cost (singular) versus how much do they cost (plural)?",
          "es-ES"
        ],
        [
          "vuelve a la consulta",
          "Return to the clinic; doctor's closing advice if symptoms do not improve.",
          "es-ES"
        ]
      ],
      "qs": [
        {
          "q": "In the model consultation, the doctor says «Tienes un virus.» Which advice correctly follows «Debes…»?",
          "o": [
            "descansar en cama, beber mucha agua y tomar estas pastillas cada ocho horas",
            "descansas en cama, bebes mucha agua y tomas estas pastillas cada ocho horas",
            "descansado en cama, bebido agua y tomado pastillas cada ocho horas",
            "descansaré en cama, beberé agua y tomaré pastillas cada ocho horas"
          ],
          "a": 0,
          "e": "After Debes (you must), stack infinitives directly without conjugating them: descansar, beber, and tomar."
        },
        {
          "q": "At the pharmacy counter, you are buying a box of tablets (las pastillas). Which question matches plural items?",
          "o": [
            "Cuanto cuesta las pastillas?",
            "¿Cuánto cuesta las pastillas?",
            "¿Cuánto cuestan las pastillas?",
            "¿Qué cuestan las pastillas?"
          ],
          "a": 2,
          "e": "Plural las pastillas requires plural ¿Cuánto cuestan?, complete with both inverted question marks and the accent on Cuánto."
        }
      ]
    },
    "accident": {
      "title": "Past accidents & 3-tense arc",
      "words": [
        [
          "me caí / se cayó",
          "I fell / he or she fell; unstressed i between vowels becomes y.",
          "es-ES"
        ],
        [
          "fui al hospital",
          "I went to the hospital; irregular preterite fui takes zero written accent.",
          "es-ES"
        ],
        [
          "el médico me dio pastillas",
          "The doctor gave me pills; irregular preterite dio takes zero accent.",
          "es-ES"
        ],
        [
          "me hizo una radiografía",
          "Gave me an X-ray; irregular preterite hizo takes no written accent.",
          "es-ES"
        ],
        [
          "me puso una escayola",
          "Put a plaster cast on me; irregular preterite puso has no accent.",
          "es-ES"
        ],
        [
          "descansaré en casa",
          "I will rest at home; Simple Future finishes a top-band three-tense arc.",
          "es-ES"
        ]
      ],
      "qs": [
        {
          "q": "Which Preterite translation of \"Yesterday I fell off my bike, went to the hospital, and the doctor gave me pills\" has spotless accents?",
          "o": [
            "Ayer me cai de la bicicleta, fuí al hospital y el medico me dió pastillas.",
            "Ayer me caí de la bicicleta, fui al hospital y el médico me dio pastillas.",
            "Ayer me cayó de la bicicleta, fui a el hospital y el médico me dio pastillas.",
            "Ayer me caí de la bicicleta, fuí al hospital y el médico me dio pastillas."
          ],
          "a": 1,
          "e": "Keep accents on me caí and médico, contract a + el to al, and keep irregular preterites fui and dio completely accent-free."
        },
        {
          "q": "How do you finish «El médico me puso una venda, así que esta semana…» with a top-band future recovery plan?",
          "o": [
            "descansé en casa y no jugué al fútbol",
            "descansaré en casa y no jugaré al fútbol",
            "descanso en casa y no juego a el futbol",
            "descansar en casa y no jugar al fútbol"
          ],
          "a": 1,
          "e": "Use Simple Future descansaré and no jugaré (accented -é), fuse jugar + al before a sport, and keep the accent on fútbol."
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
