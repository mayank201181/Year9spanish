/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Episode 7: Quedar y el cine preview',
      words: [
        ['¿Quedamos el sábado?', 'Shall we meet up on Saturday? (quedar = meet; quedarse = stay)', 'es-ES'],
        ['tengo que hacer', 'I have to do (always follow tengo que with an infinitive)', 'es-ES'],
        ['emocionante', 'exciting (never use the false friend excitante for a film)', 'es-ES'],
        ['trata de', 'it is about (used in present tense for film plot summaries)', 'es-ES']
      ],
      qs: [
        {
          q: "Which sentence fixes Lucas's meeting-plan errors in Draft 1?",
          o: [
            '¿Me quedo en Sábado a las una delante de el cine?',
            '¿Quedamos el sábado a la una delante del cine?',
            '¿Quedamos en sábado a la una delante de el cine?',
            '¿Me quedo el sábado a las una delante del cine?'
          ],
          a: 1,
          e: 'Use quedar (meet up), lowercase el sábado, singular a la una, and contraction del (de + el).'
        },
        {
          q: 'How do you fix "Ayer ví una película; es sobre un héroe"?',
          o: [
            'Ayer vi una película; trata de un héroe.',
            'Ayer ví una película; trata de un héroe.',
            'Ayer vi una película; es sobre un héroe.',
            'Ayer vio una película; tiene lugar en un héroe.'
          ],
          a: 0,
          e: 'One-syllable vi takes no written accent, and Spanish plot summaries use idiomatic trata de.'
        }
      ]
    },
    quedar: {
      title: 'Arranging a meeting (¿Quedamos…?)',
      words: [
        ['¿Te gustaría ir al cine?', 'Would you like to go to the cinema? (a + el contracts to al)', 'es-ES'],
        ['a la una y media', 'at 1:30 (1 o’clock is singular a la; 2–12 take a las)', 'es-ES'],
        ['a las siete menos cuarto', 'at 6:45 (step up to 7 and subtract menos cuarto)', 'es-ES'],
        ['delante del centro comercial', 'in front of the shopping centre (de + el contracts to del)', 'es-ES'],
        ['el sábado / los domingos', 'on Saturday / on Sundays (days use lowercase el, never en)', 'es-ES'],
        ['El «Cine de Verano»', 'Spanish open-air summer cinema in plazas at 10 p.m. with pipas', 'es-ES']
      ],
      qs: [
        {
          q: 'How do you translate "at 6:45 p.m. in front of the shopping centre"?',
          o: [
            'a las seis menos cuarto de la tarde delante de el centro comercial',
            'a las siete menos cuarto de la tarde delante del centro comercial',
            'a la siete menos cuarto de la tarde delante del centro comercial',
            'a las seis y cuarto de la tarde delante de la centro comercial'
          ],
          a: 1,
          e: 'For 6:45, step up to 7 and subtract menos cuarto (a las siete menos cuarto), and contract de + el to del.'
        },
        {
          q: 'Which sentence fixes all three mistakes in "¿Quieres ir a el parque en domingo a las una y cuarto?"',
          o: [
            '¿Quieres ir al parque en domingo a la una y cuarto?',
            '¿Quieres ir a el parque el domingo a la una y cuarto?',
            '¿Quieres ir al parque el domingo a la una y cuarto?',
            '¿Quieres ir al parque el Domingo a las una y cuarto?'
          ],
          a: 2,
          e: 'Contract a + el to al parque, use lowercase el domingo (never en), and use singular a la una y cuarto.'
        }
      ]
    },
    excuses: {
      title: 'Accepting & making polite excuses',
      words: [
        ['¡Sí, me encantaría!', 'Yes, I would love to! (wrap reactions in inverted ¡ … !)', 'es-ES'],
        ['Lo siento, no puedo porque…', 'I’m sorry, I can’t because… (polite refusal opener)', 'es-ES'],
        ['cuidar a mi hermano pequeño', 'to look after my little brother (mandatory personal a before people)', 'es-ES'],
        ['pasear al perro', 'to walk the dog (personal a + el contracts to al)', 'es-ES'],
        ['¿Qué tal el domingo?', 'How about Sunday? (friendly counter-proposal in a Sandwich Refusal)', 'es-ES'],
        ['T-Q vs P-Q-D Que-Filter', 'Only tener que takes que; poder, querer, deber go straight to infinitive']
      ],
      qs: [
        {
          q: 'Which polite refusal follows the Modal + Infinitive Lock-In Rule and personal "a" accurately?',
          o: [
            'Lo siento, no puedo que salir porque tengo que hago mis deberes.',
            'Lo siento, no puedo porque tengo que cuidar mi hermano pequeño.',
            'Lo siento, no puedo porque tengo que cuidar a mi hermano pequeño.',
            'Lo siento, no puedo porque tengo cuidar a mi hermano pequeño.'
          ],
          a: 2,
          e: 'Use tengo que + infinitive cuidar, plus the mandatory personal a before mi hermano pequeño.'
        },
        {
          q: 'Choose the accurate Spanish for "Why can’t you come? — Because I have to tidy my bedroom."',
          o: [
            '¿Por qué no puedes venir? — Porque tengo que ordenar mi dormitorio.',
            '¿Porque no puedes que venir? — Por qué tengo ordenar mi dormitorio.',
            '¿Por qué no puedes que venir? — Porque tengo que ordeno mi dormitorio.',
            '¿Porque no puedes venir? — Porque tengo que ordenar mi dormitorio.'
          ],
          a: 0,
          e: 'Question "Why?" is ¿Por qué? (2 words, accent); poder drops que; "Because" is Porque; tener keeps que + infinitive.'
        }
      ]
    },
    genres: {
      title: 'Film genres, features & opinions',
      words: [
        ['las películas de ciencia ficción', 'science-fiction films (use plural me gustan / me encantan + las)', 'es-ES'],
        ['el argumento / la banda sonora', 'the plot (m.) / the soundtrack (f.)', 'es-ES'],
        ['los efectos especiales', 'the special effects (m. pl., takes plural son)', 'es-ES'],
        ['entretenido / emocionante', 'entertaining (-o has 4 forms) / exciting (-e adds -s in plural)', 'es-ES'],
        ['Prefiero… a…', 'I prefer… to… (stem-changing e→ie; pairs with más… que)', 'es-ES'],
        ['Ser vs Estar (aburrido)', 'La película es aburrida (film quality) vs Estoy aburrido (my feeling)']
      ],
      qs: [
        {
          q: 'How do you translate "I love science-fiction films because the special effects are impressive and the plot is exciting"?',
          o: [
            'Me encanta películas de ciencia ficción porque los efectos especiales es impresionante y el argumento es excitante.',
            'Me encantan las películas de ciencia ficción porque los efectos especiales son impresionantes y el argumento es emocionante.',
            'Me encantan las películas de ciencia ficción porque los efectos especiales son impresionantes y el argumento es excitante.',
            'Me encanta las películas de ciencia ficción porque los efectos especiales son impresionantes y el argumento está emocionante.'
          ],
          a: 1,
          e: 'Match plural las películas with me encantan, plural efectos with son impresionantes, and use emocionante (never excitante).'
        },
        {
          q: 'Which sentence correctly compares animated films to documentaries with adjective agreement?',
          o: [
            'Prefiero las películas de animación a los documentales porque son más divertidas.',
            'Prefiero películas de animación que los documentales porque son más divertidos.',
            'Prefiero las películas de animación a los documentales porque son más divertido.',
            'Prefero las películas de animación a los documentales porque es más divertidas.'
          ],
          a: 0,
          e: 'Stem-changing prefiero takes definite articles + a, and divertidas matches feminine plural las películas.'
        }
      ]
    },
    reviews: {
      title: 'Writing a film review (Crítica de cine)',
      words: [
        ['fui / fue / vi / vio', '4 Short Kings: 1-syllable preterites with zero written accents', 'es-ES'],
        ['Trata de… / Tiene lugar en…', 'It is about… / It takes place in… (present tense plot summary)', 'es-ES'],
        ['Lo mejor fue… / lo peor fue…', 'The best thing was… / the worst thing was… (balanced verdict)', 'es-ES'],
        ['La vi / La recomiendo', 'I saw it / I recommend it (feminine la before verb; lo for documental)', 'es-ES'],
        ['VOSE / Los Premios Goya', 'Original audio + Spanish subtitles / Spain’s equivalent of the Oscars', 'es-ES'],
        ['V-P-B-F Review Blueprint', 'Viewed (Preterite), Plot (Present), Balance, then Future plan & rating']
      ],
      qs: [
        {
          q: 'Which translation of "I saw it yesterday and I recommend it" (for la película) is 100% accurate?',
          o: [
            'La ví ayer y la recomiendo.',
            'Lo vi ayer y lo recomiendo.',
            'La vi ayer y la recomiendo.',
            'Vi la ayer y recomiendo la.'
          ],
          a: 2,
          e: 'Feminine direct object pronoun la goes directly before each verb, and monosyllabic vi takes zero accent.'
        },
        {
          q: 'How do you say "The best thing was the soundtrack, but the worst thing was the ending. I give it three stars out of five"?',
          o: [
            'Lo mejor fué la banda sonora, pero lo peor fué el final. Doy tres estrellas de cinco.',
            'Lo mejor fue la banda sonora, pero lo peor fue el final. Le doy tres estrellas de cinco.',
            'El mejor fue la banda sonora, pero el peor fue el final. La doy tres estrellas de cinco.',
            'Lo mejor es la banda sonora, pero lo peor fue el final. Le doy tres estrellas en cinco.'
          ],
          a: 1,
          e: 'Use Lo mejor fue / lo peor fue (no accent on fue!) and Le doy tres estrellas de cinco.'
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
