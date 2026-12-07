/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Episode 3: La comida preview',
      words: [
        ['la comida', 'food, or the midday meal in Spain', 'es-ES'],
        ['desayunar', 'to have breakfast (never use tener desayuno)', 'es-ES'],
        ['medio kilo de', 'half a kilo of (no un, no article after de)', 'es-ES'],
        ['la sopa está fría', 'the soup is cold (uses estar for a restaurant complaint)', 'es-ES']
      ],
      qs: [
        {
          q: "Which sentence fixes Lucas's breakfast and plural opinion error?",
          o: [
            'Tengo desayuno y me gusta las patatas.',
            'Desayuno y me gustan las patatas porque son deliciosas.',
            'Desayuno y me gusta las patatas porque es delicioso.',
            'Tengo desayuno y me gustan las patatas.'
          ],
          a: 1,
          e: 'Use the single verb desayunar (never tener desayuno) and plural gustan + son deliciosas for las patatas.'
        },
        {
          q: 'How do you fix the two preterite mistakes in "Ayer pagé y mi hermano pedió paella"?',
          o: [
            'Ayer pagué y mi hermano pidió paella.',
            'Ayer pagé y mi hermano pidió paella.',
            'Ayer pagué y mi hermano pedió paella.',
            'Ayer pago y mi hermano pide paella.'
          ],
          a: 0,
          e: 'Pagar adds u in yo preterite (pagué) and pedir shifts e→i in third-person preterite (pidió).'
        }
      ]
    },
    mealtimes: {
      title: 'Food, opinions & meal times',
      words: [
        ['desayunar / cenar', 'to have breakfast (7:30–8:30) / to have dinner (21:00–22:00)', 'es-ES'],
        ['almorzar / merendar', 'to have lunch (o→ue, 14:00–15:00) / afternoon snack (e→ie, 17:30–18:30)', 'es-ES'],
        ['me gustan las fresas', 'I like strawberries (plural gustan + mandatory article las)', 'es-ES'],
        ['el agua fría', 'cold water (feminine noun taking el in singular; plural las aguas)', 'es-ES'],
        ['el pescado / el pez', 'fish to eat on a plate / a living fish in water', 'es-ES'],
        ['3-Check Agreement Scan', 'Check Article, Verb (gusta/gustan, es/son), then Adjective ending on every opinion']
      ],
      qs: [
        {
          q: 'How do you translate "I love strawberries because they are sweet and healthy" into Spanish?',
          o: [
            'Me encanta fresas porque es dulce y sano.',
            'Me encantan fresas porque son dulces y sanos.',
            'Me encantan las fresas porque son dulces y sanas.',
            'Me encanta las fresas porque son dulce y sanas.'
          ],
          a: 2,
          e: 'Las fresas is feminine plural, so use me encantan + las + son + dulces y sanas.'
        },
        {
          q: 'Why does Spanish say "el agua fría" instead of "la agua fría"?',
          o: [
            'Agua is masculine in singular and feminine in plural.',
            'Singular agua takes el so two stressed a sounds do not clash, while staying feminine.',
            'All drinks in Spanish always use masculine el and masculine adjectives.',
            'Fría is invariable and never changes for masculine or feminine nouns.'
          ],
          a: 1,
          e: 'Agua is feminine (so the adjective is fría and plural is las aguas), but singular uses el to prevent two stressed a sounds colliding.'
        }
      ]
    },
    market: {
      title: 'Market weights, packs & prices',
      words: [
        ['cien gramos de / medio kilo de', '100 grams of / half a kilo (500 g) of (no article after de)', 'es-ES'],
        ['una barra de pan', 'a loaf of bread (baguette); container barra is feminine', 'es-ES'],
        ['una docena de huevos', 'a dozen (12) eggs; half a dozen is media docena de huevos', 'es-ES'],
        ['Póngame… / Quisiera…', 'Give me… / I would like… (polite formal usted market requests)', 'es-ES'],
        ['¿Cuánto es en total?', 'How much is it in total? (prices use con, e.g. tres euros con veinte)', 'es-ES'],
        ['Weight + DE + Naked Noun', 'Never add el/la/los/las after de, and never put un before medio']
      ],
      qs: [
        {
          q: 'Which market request is 100% grammatically accurate in Spanish?',
          o: [
            'Póngame un medio kilo de los tomates y una docena huevos.',
            'Póngame medio kilo de tomates y una docena de huevos, por favor.',
            'Póngame medio kilo de los tomates y un docena de huevos.',
            'Quisiera un medio kilo de tomates y media docena huevos.'
          ],
          a: 1,
          e: 'Never put un before medio, never add an article after de, and always keep de in una docena de huevos.'
        },
        {
          q: 'Apples cost €2.40/kg and oranges €1.80/kg. What is the total for "medio kilo de manzanas y un kilo de naranjas"?',
          o: [
            '€2.10 (Dos euros con diez)',
            '€3.60 (Tres euros con sesenta)',
            '€4.20 (Cuatro euros con veinte)',
            '€3.00 (Son tres euros)'
          ],
          a: 3,
          e: 'Half a kilo of apples is €2.40 ÷ 2 = €1.20, plus €1.80 for a kilo of oranges = €3.00 (Son tres euros).'
        }
      ]
    },
    ordering: {
      title: 'Ordering el menú del día',
      words: [
        ['el menú del día', 'weekday set lunch (13:30–16:00, €11–€16): starter, main, bread, drink, dessert/coffee', 'es-ES'],
        ['de primer plato / de segundo plato', 'for the starter / for the main course', 'es-ES'],
        ['de postre / para beber', 'for dessert / to drink (note preposition switch to para)', 'es-ES'],
        ['¿Qué me recomienda?', 'What do you recommend to me? (formal usted)', 'es-ES'],
        ['La cuenta, por favor.', 'The bill, please. (Waiters wait through la sobremesa until you ask)', 'es-ES'],
        ['pedir / preguntar', 'to order or ask for food / to ask a question', 'es-ES']
      ],
      qs: [
        {
          q: 'Using "3 De\u2019s and a Para (D-D-D-P)", how do you order salad for starter and still water to drink?',
          o: [
            'De primer plato quisiera la ensalada, y para beber un agua sin gas, por favor.',
            'Para primer plato quisiera la ensalada, y de beber un agua sin gas, por favor.',
            'De primer plato pregunté la ensalada, y de beber un agua sin gas.',
            'Para primer plato quiero ensalada, y para beber la agua sin gas.'
          ],
          a: 0,
          e: 'Courses take de (de primer plato, de segundo plato, de postre) and drinks switch to para (para beber).'
        },
        {
          q: 'Which verb should you use to say "I ordered a paella" in Spanish?',
          o: [
            'Pregunté una paella.',
            'Tomé preguntar una paella.',
            'Pedí una paella.',
            'Deseé preguntar una paella.'
          ],
          a: 2,
          e: 'Use pedir to order or ask for food (pedí una paella); preguntar only means to ask a question.'
        }
      ]
    },
    complaints: {
      title: 'Complaints, estar, faltar & diets',
      words: [
        ['Perdone, camarero / camarera', 'Excuse me, waiter / waitress (formal usted polite complaint opener)', 'es-ES'],
        ['La sopa está fría.', 'The soup is cold. (Always use estar for temporary restaurant complaints)', 'es-ES'],
        ['El vaso está sucio.', 'The glass is dirty. (La mesa está sucia in feminine)', 'es-ES'],
        ['Falta un tenedor. / Faltan dos vasos.', 'A fork is missing. / Two glasses are missing. (Agrees with item)', 'es-ES'],
        ['Soy vegetariano / vegetariana', 'I am vegetarian (drop un/una after ser for diets)', 'es-ES'],
        ['Tengo alergia a los mariscos.', 'I am allergic to seafood (keep a + definite article)', 'es-ES']
      ],
      qs: [
        {
          q: 'Why do we say "El gazpacho es una sopa fría" yet "La sopa de tomate está fría"?',
          o: [
            'Ser is for lunch dishes and estar is only for dinner dishes.',
            'Ser describes permanent nature (meant to be cold); estar reports a temporary problem now.',
            'Estar is only used with feminine nouns while ser is used with masculine nouns.',
            'Ser means very cold whereas estar means slightly warm.'
          ],
          a: 1,
          e: 'ESTAR = Emergency at the Table: temporary states like cold soup or a dirty glass always take estar.'
        },
        {
          q: 'How should a female student say "I am vegetarian and a spoon is missing" in Spanish?',
          o: [
            'Soy una vegetariana y faltan una cuchara.',
            'Estoy vegetariana y falta un cuchara.',
            'Soy vegetariano y faltan una cuchara.',
            'Soy vegetariana y falta una cuchara.'
          ],
          a: 3,
          e: 'Drop una after ser (Soy vegetariana) and use singular falta for one missing item (falta una cuchara).'
        }
      ]
    },
    cuisine: {
      title: 'Hispanic dishes & three tenses',
      words: [
        ['la paella / el gazpacho', 'Valencian saffron rice dish / Andalusian chilled tomato soup', 'es-ES'],
        ['la tortilla española / los churros', 'thick potato-and-egg omelette / Madrid fried dough with hot chocolate', 'es-ES'],
        ['pagué / almorcé', 'I paid (-gar → -gué) / I had lunch (-zar → -cé) in preterite', 'es-ES'],
        ['pedí / pidió / pidieron', 'I ordered / he or she ordered / they ordered (3rd-person e→i)', 'es-ES'],
        ['voy a probar / probaré', 'I am going to try (Immediate Future) / I will try (Simple Future)', 'es-ES'],
        ['T3 Sandwich', 'Extended writing plan: 1 Present sentence, 2 Preterite sentences, 1 Future sentence']
      ],
      qs: [
        {
          q: 'Spot and fix the two errors in: "Ayer mi hermano pedió tacos y yo almorzé ensalada."',
          o: [
            'Ayer mi hermano pidió tacos y yo almorcé ensalada.',
            'Ayer mi hermano pedió tacos y yo almorcé ensalada.',
            'Ayer mi hermano pidió tacos y yo almorzé ensalada.',
            'Ayer mi hermano pide tacos y yo almuerzo ensalada.'
          ],
          a: 0,
          e: 'Pedir shifts e→i in 3rd-person preterite (pidió), and almorzar (-zar) changes z→c in yo preterite (almorcé).'
        },
        {
          q: 'Which sentence correctly pairs Preterite + Simple Future for "Last Saturday I tried gazpacho and next week I will eat churros"?',
          o: [
            'El sábado pasado pruebo gazpacho y la semana que viene como churros.',
            'El sábado pasado probe gazpacho y la semana que viene comere churros.',
            'El sábado pasado probé gazpacho y la semana que viene comeré churros.',
            'El sábado pasado probí gazpacho y la semana que viene voy comer churros.'
          ],
          a: 2,
          e: 'Preterite yo of -ar probar is probé (no stem change, final accent), and Simple Future of comer is comeré.'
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
