import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1 — Foundations: Invitations, Time, Places & Polite Excuses
  // =========================================================================
  {
    id: "social-plans-films-m1",
    title: "MCQ Paper 1 — Invitations, Excuses & Film Essentials",
    questions: [
      {
        id: "social-plans-films-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Distinguish quedar vs quedarse",
        question: "Which Spanish question naturally asks a friend \"Shall we meet up on Saturday?\"",
        options: [
          "¿Nos quedamos en sábado?",
          "¿Quedamos a el sábado?",
          "¿Quedamos el sábado?",
          "¿Quedar el sábado?",
        ],
        answerIndex: 2,
        hints: [
          "Check which verb means 'to arrange to meet up' rather than 'to stay'.",
          "Days of the week use *el* (never *en* or *a*) to mean 'on'.",
        ],
        explanation:
          "**¿Quedamos el sábado?** uses non-reflexive **quedar** (*to meet up*) in the *nosotros* present plus **el** before a day of the week. *¿Nos quedamos?* means *Shall we stay?*, and *en sábado* is a literal English error.",
      },
      {
        id: "social-plans-films-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Check a la vs a las",
        question: "How do you say \"at 1:30\" in Spanish?",
        options: [
          "a la una y media",
          "a las una y media",
          "en la una y media",
          "a la una y cuarto",
        ],
        answerIndex: 0,
        hints: [
          "To say 'at' a clock time, Spanish uses *a* (not *en*).",
          "One o'clock is singular, so check whether *la* or *las* agrees with *una*.",
        ],
        explanation:
          "**a la una y media** is correct because 1 o'clock is singular (**a la una**) and *y media* means *half past*. *a las una* wrongly mixes plural *las* with singular *una*, and *y cuarto* means *quarter past*.",
      },
      {
        id: "social-plans-films-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Step up and subtract for menos cuarto",
        question: "Your friend texts: *«Quedamos a las ocho menos cuarto delante del cine.»* At what time are you meeting?",
        options: [
          "8:15",
          "8:45",
          "7:15",
          "7:45",
        ],
        answerIndex: 3,
        hints: [
          "Translate *menos* literally: does it mean 'plus' or 'minus'?",
          "Start at 8:00 (*las ocho*) and subtract a quarter of an hour (*menos cuarto*).",
        ],
        explanation:
          "**7:45** is *a las ocho menos cuarto* (literally *eight minus a quarter*). *8:15* would be *a las ocho y cuarto*, and *8:45* would be *a las nueve menos cuarto*.",
      },
      {
        id: "social-plans-films-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Article-weld check: a+el → al, de+el → del",
        question: "Choose the grammatically accurate sentence to say \"Let's meet in front of the shopping centre.\"",
        options: [
          "Quedamos delante de el centro comercial.",
          "Quedamos delante del centro comercial.",
          "Quedamos delante al centro comercial.",
          "Quedamos delante la centro comercial.",
        ],
        answerIndex: 1,
        hints: [
          "*delante* is always followed by *de*.",
          "When *de* sits right before masculine singular *el*, what must happen?",
        ],
        explanation:
          "**Quedamos delante del centro comercial.** is correct because *delante de* + masculine *el* contracts obligatorily to **del**. Writing *de el* uncontracted or swapping to *al* is incorrect.",
      },
      {
        id: "social-plans-films-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "accepting-making-excuses",
        strategy: "Match tone to enthusiastic acceptance",
        question: "Your friend asks: *«¿Te gustaría ir a la bolera esta tarde?»* Which response accepts enthusiastically?",
        options: [
          "¡Sí, me encantaría! ¡Qué buena idea!",
          "¡Qué pena! No puedo esta tarde.",
          "Lo siento, quizá otro día.",
          "No me gusta nada la bolera.",
        ],
        answerIndex: 0,
        hints: [
          "Look for an expression meaning 'I would love to' rather than an apology.",
        ],
        explanation:
          "**¡Sí, me encantaría! ¡Qué buena idea!** means *Yes, I would love to! What a great idea!* Both *¡Qué pena!* (*What a shame!*) and *Lo siento, quizá otro día* decline the invitation.",
      },
      {
        id: "social-plans-films-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Modal + infinitive lock-in",
        question: "Complete the polite excuse accurately: *«Lo siento, no puedo salir porque ___ mis deberes.»*",
        options: [
          "tengo que hago",
          "tengo hacer",
          "tengo que hacer",
          "puedo que hacer",
        ],
        answerIndex: 2,
        hints: [
          "How do you say 'I have to' in Spanish — does *tener* need *que*?",
          "Should the second verb (*hacer*) be conjugated or stay in the infinitive?",
        ],
        explanation:
          "**tengo que hacer** is correct: *tener que* always takes the **infinitive** (*hacer*). *tengo que hago* wrongly conjugates both verbs, and *tengo hacer* omits the mandatory *que*.",
      },
      {
        id: "social-plans-films-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check personal a before people",
        question: "Which sentence accurately says \"I have to look after my little sister\"?",
        options: [
          "Tengo que cuidar mi hermana pequeña.",
          "Tengo que cuidar a mi hermana pequeña.",
          "Tengo que cuido a mi hermana pequeña.",
          "Tengo cuidar de mi hermana pequeña.",
        ],
        answerIndex: 1,
        hints: [
          "Check whether Spanish needs a special preposition before a specific person who receives the action.",
          "Also check that *tengo que* is followed by an infinitive, not a conjugated verb.",
        ],
        explanation:
          "**Tengo que cuidar a mi hermana pequeña.** includes both **que** + infinitive *cuidar* and the mandatory **personal a** before *mi hermana pequeña*. Dropping *a* or conjugating *cuido* loses accuracy marks.",
      },
      {
        id: "social-plans-films-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check que-filter on modal verbs",
        question: "Which Spanish sentence is grammatically **correct**?",
        options: [
          "No puedo que venir al cine hoy.",
          "Debo que estudiar para el examen.",
          "Quiero que ir a tomar un helado.",
          "Debo ordenar mi dormitorio hoy.",
        ],
        answerIndex: 3,
        hints: [
          "Remember the T-Q vs P-Q-D rule: only *tener que* uses *que* before an infinitive.",
          "Check which modal verb goes straight into the infinitive without an extra *que*.",
        ],
        explanation:
          "**Debo ordenar mi dormitorio hoy.** correctly places the infinitive *ordenar* directly after *debo* with no *que*. *poder*, *deber*, and *querer* never take *que* before an infinitive with the same subject.",
      },
      {
        id: "social-plans-films-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "film-genres-opinions",
        strategy: "Match Spanish cinema nouns to English",
        question: "What does *«las películas de ciencia ficción»* mean in English?",
        options: [
          "adventure films",
          "historical films",
          "science-fiction films",
          "detective films",
        ],
        answerIndex: 2,
        hints: [
          "Break down the two cognates: *ciencia* and *ficción*.",
        ],
        explanation:
          "**science-fiction films** translates *las películas de ciencia ficción*. Adventure films are *películas de aventuras*, historical films are *películas históricas*, and detective films are *películas policiacas*.",
      },
      {
        id: "social-plans-films-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Match gustar/encantar to singular vs plural noun",
        question: "Complete the opinion accurately: *«___ las películas de acción porque son muy entretenidas.»*",
        options: [
          "Me encantan",
          "Me encanta",
          "Me gusta",
          "Le gusta",
        ],
        answerIndex: 0,
        hints: [
          "Look at the subject of the verb: is *las películas de acción* singular or plural?",
          "With *gustar* and *encantar*, plural nouns require an *-n* on the verb.",
        ],
        explanation:
          "**Me encantan** agrees with the plural noun *las películas de acción*. Using singular *me encanta* or *me gusta* fails to match the plural subject.",
      },
      {
        id: "social-plans-films-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Watch false friends and adjective agreement",
        question: "How do you translate \"The plot is very exciting\" into natural Spanish?",
        options: [
          "El argumento es muy excitante.",
          "El argumento es muy emocionante.",
          "La argumento es muy emocionanta.",
          "El argumento está muy emocionante.",
        ],
        answerIndex: 1,
        hints: [
          "Avoid the false friend for 'exciting' — Spanish uses a word connected to 'emotion'.",
          "Permanent qualities of a film take *ser*, not *estar*, and *el argumento* is masculine.",
        ],
        explanation:
          "**El argumento es muy emocionante.** uses masculine *el argumento*, *ser* (*es*) for a permanent quality, and **emocionante** (*exciting*). *excitante* is a notorious false friend in Spanish.",
      },
      {
        id: "social-plans-films-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Match noun gender and plural ending",
        question: "Complete with accurate adjective agreement: *«Los efectos especiales son ___ y la banda sonora es ___.»*",
        options: [
          "impresionante / fantástico",
          "impresionantes / fantástico",
          "impresionante / fantástica",
          "impresionantes / fantástica",
        ],
        answerIndex: 3,
        hints: [
          "Check the number of *los efectos especiales* (plural!) and the gender of *la banda sonora* (feminine singular!).",
          "Adjectives ending in *-e* add *-s* in the plural; *-o* adjectives change to *-a* for feminine singular.",
        ],
        explanation:
          "**impresionantes / fantástica** agrees with both nouns: *los efectos especiales* is masculine plural (**impresionantes**) and *la banda sonora* is feminine singular (**fantástica**).",
      },
      {
        id: "social-plans-films-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Use trata de in the present for plot summaries",
        question: "Which phrase idiomatically begins a plot summary: \"The film is about a young musician\"?",
        options: [
          "La película trata de un joven músico.",
          "La película es sobre de un joven músico.",
          "La película está de un joven músico.",
          "La película habla por un joven músico.",
        ],
        answerIndex: 0,
        hints: [
          "What reflexive-free verb + *de* means 'to be about' in Spanish film and book reviews?",
          "Plot summaries always stay in the present tense.",
        ],
        explanation:
          "**La película trata de un joven músico.** uses **tratar de** (*to be about*), the standard idiomatic expression in Spanish reviews. *sobre de*, *estar de*, and *hablar por* are ungrammatical.",
      },
      {
        id: "social-plans-films-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Check accents on short irregular preterites",
        question: "Which sentence accurately narrates *'Yesterday I went to the cinema and saw a comedy'* (*yo* form) with zero accent errors?",
        options: [
          "Ayer fuí al cine y ví una comedia.",
          "Ayer fue al cine y vio una comedia.",
          "Ayer fui al cine y vi una comedia.",
          "Ayer voy al cine y veo una comedia.",
        ],
        answerIndex: 2,
        hints: [
          "*Ayer* signals a completed past action (preterite), and the subject is *yo* ('I').",
          "Do one-syllable preterite forms like *fui* and *vi* take a written accent?",
        ],
        explanation:
          "**Ayer fui al cine y vi una comedia.** uses *yo* preterites **fui** and **vi** with **no accents** (monosyllables never take accents here). *fuí / ví* have outdated/incorrect accents, and *fue / vio* mean *he/she*, not *I*.",
      },
      {
        id: "social-plans-films-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Match direct object pronoun to la película",
        question: "How do you translate \"I recommend it to all fans of animation\" when referring to *la película*?",
        options: [
          "Lo recomiendo a todos los aficionados a la animación.",
          "La recomiendo a todos los aficionados a la animación.",
          "Recomiendo la a todos los aficionados a la animación.",
          "Le recomiendo a todos los aficionados a la animación.",
        ],
        answerIndex: 1,
        hints: [
          "What gender is *la película* — masculine (*lo*) or feminine (*la*)?",
          "Where does a direct object pronoun sit relative to a conjugated verb like *recomiendo*?",
        ],
        explanation:
          "**La recomiendo a todos los aficionados a la animación.** places feminine direct object pronoun **la** (*it* = *la película*) directly **before** conjugated *recomiendo*. *lo* would be for a masculine noun (*el documental*), and in a statement the pronoun does not follow the conjugated verb.",
      },
      {
        id: "social-plans-films-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Use vamos a + infinitive for friendly invitations",
        question: "Which Spanish question naturally invites a friend: \"Shall we go for an ice cream?\"",
        options: [
          "¿Vamos tomar un helado?",
          "¿Vamos a tomamos un helado?",
          "¿Ir a tomar un helado?",
          "¿Vamos a tomar un helado?",
        ],
        answerIndex: 3,
        hints: [
          "The pattern *vamos a + infinitive* suggests doing an activity together.",
          "Check that **a** is included and the second verb stays in the infinitive.",
        ],
        explanation:
          "**¿Vamos a tomar un helado?** uses the invitation frame **vamos a + infinitive** (*Shall we go to have…?*). A common trap is dropping the mandatory preposition **a** (*¿Vamos tomar…?*), or conjugating the second verb (*tomamos*) instead of keeping it in the infinitive.",
      },
      {
        id: "social-plans-films-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Keep both actions after tengo que in the infinitive",
        question: "Which Spanish sentence accurately says \"I have to wash the dishes and help at home\"?",
        options: [
          "Tengo que lavar los platos y ayudar en casa.",
          "Tengo lavar los platos y ayudar en casa.",
          "Tengo que lavo los platos y ayudo en casa.",
          "Tengo que lavar los platos y ayudo en casa.",
        ],
        answerIndex: 0,
        hints: [
          "When *tengo que* introduces two obligations joined by *y*, BOTH actions stay in the infinitive.",
          "Check that *que* appears right after *tengo*.",
        ],
        explanation:
          "**Tengo que lavar los platos y ayudar en casa.** keeps both verbs after **tengo que** in the infinitive (**lavar** and **ayudar**). Students often conjugate the second verb (*ayudo*) after *y*, or forget **que** after *tengo*.",
      },
      {
        id: "social-plans-films-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "film-genres-opinions",
        strategy: "Recognise Spanish film genre adjectives",
        question: "What type of film is *«una película policiaca»*?",
        options: [
          "a historical film",
          "a musical film",
          "a detective or crime film",
          "an animated film",
        ],
        answerIndex: 2,
        hints: [
          "Spot the root *policía* hidden inside *policiaca*.",
        ],
        explanation:
          "**a detective or crime film** translates *una película policiaca* (connected to *policía*). Confusing genre labels is a common slip: historical films are *películas históricas*, musicals are *películas musicales*, and animated films are *películas de animación*.",
      },
      {
        id: "social-plans-films-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Distinguish key cinema nouns and modern RAE spelling",
        question: "In a Spanish film review, which noun means \"the script / screenplay\" using modern RAE spelling?",
        options: [
          "el argumento",
          "la escena",
          "el personaje",
          "el guion",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish between the overall story (*el argumento*) and the written dialogue (*el guion*).",
          "Under modern RAE rules, this short word carries no written accent.",
        ],
        explanation:
          "**el guion** means *the script / screenplay* (and takes no accent under modern RAE spelling). A frequent student trap is confusing it with **el argumento** (*the plot / storyline*), while *la escena* means *the scene* and *el personaje* means *the character*.",
      },
      {
        id: "social-plans-films-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Keep both completed cinema actions in the preterite",
        question: "How do you translate \"I bought the tickets online and we ate popcorn\" in the preterite tense?",
        options: [
          "Compro las entradas por internet y comemos palomitas.",
          "Compré las entradas por internet y comimos palomitas.",
          "Compró las entradas por internet y comimos palomitas.",
          "Compré las entradas por internet y comemos palomitas.",
        ],
        answerIndex: 1,
        hints: [
          "Check the subject of each verb: *I* bought (*yo*) and *we* ate (*nosotros*).",
          "In the preterite, regular *-ar yo* ends in **-é** and regular *-er nosotros* ends in **-imos**.",
        ],
        explanation:
          "**Compré las entradas por internet y comimos palomitas.** accurately pairs *yo* preterite **compré** (*I bought*) with *nosotros* preterite **comimos** (*we ate*). A common trap is confusing **compré** (*I bought*) with **compró** (*he/she bought*), or slipping back into the present tense (*comemos*).",
      },
    ],
  },

  // =========================================================================
  // PAPER M2 — Reading Dialogues, Excuse Nuances & Genre Comparisons
  // =========================================================================
  {
    id: "social-plans-films-m2",
    title: "MCQ Paper 2 — Dialogues, Reading Comprehension & Cinema Nuances",
    questions: [
      {
        id: "social-plans-films-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Read every detail of a short text message",
        question:
          "Read Sofía's message:\n\n*«Hola Mateo, ¿te gustaría ir al centro comercial el viernes a las cinco y cuarto? Podemos quedar enfrente de la estación.»*\n\nWhere does Sofía suggest meeting?",
        options: [
          "Inside the shopping centre",
          "Opposite the station",
          "In front of the cinema",
          "Next to the main square",
        ],
        answerIndex: 1,
        hints: [
          "Look at the final sentence starting with *Podemos quedar…*",
          "Check the difference between *delante de* (in front of) and *enfrente de* (opposite).",
        ],
        explanation:
          "**Opposite the station** translates *enfrente de la estación*. Although they plan to go to the shopping centre (*el centro comercial*), she suggests meeting opposite the station.",
      },
      {
        id: "social-plans-films-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Spot the true reason behind a refusal",
        question:
          "Read Mateo's reply to Sofía:\n\n*«¡Qué pena! Me encantaría ir, pero el viernes por la tarde tengo que pasear al perro y ayudar a mi padre en la cocina. ¿Qué tal el sábado a la misma hora?»*\n\nWhy can't Mateo go on Friday?",
        options: [
          "He has no money and feels very tired.",
          "He has to tidy his bedroom and study.",
          "He dislikes going to the shopping centre.",
          "He has to walk the dog and help his dad.",
        ],
        answerIndex: 3,
        hints: [
          "Look directly after *tengo que* in Mateo's reply.",
          "Translate *pasear al perro* and *ayudar a mi padre* carefully.",
        ],
        explanation:
          "**He has to walk the dog and help his dad.** matches *tengo que pasear al perro y ayudar a mi padre en la cocina*. He actually says *Me encantaría ir* (he would love to go), and proposes Saturday instead.",
      },
      {
        id: "social-plans-films-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Contrast por qué (why?) vs porque (because)",
        question: "Choose the pair that accurately fills both gaps: *«¿___ no vienes al cine? — ___ estoy muy cansado.»*",
        options: [
          "Por qué / Porque",
          "Porque / Por qué",
          "Por qué / Por qué",
          "Porque / Porque",
        ],
        answerIndex: 0,
        hints: [
          "The first gap is a question word ('Why?'); the second introduces a reason ('Because').",
          "Question words in Spanish carry a written accent and 'Why?' is two words.",
        ],
        explanation:
          "**Por qué / Porque** is correct: **¿Por qué?** (two words, accent on *é*) means *Why?*, while **porque** (one word, no accent) means *because*.",
      },
      {
        id: "social-plans-films-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Match time expressions accurately",
        question: "Which Spanish phrase means \"at 9:00 p.m. sharp\"?",
        options: [
          "a las nueve y media de la tarde",
          "a las nueve menos cuarto de la noche",
          "a las nueve en punto de la noche",
          "a la nueve en punto de la mañana",
        ],
        answerIndex: 2,
        hints: [
          "Look for the phrase meaning 'sharp / on the dot' (*en punto*) and 'at night' (*de la noche*).",
        ],
        explanation:
          "**a las nueve en punto de la noche** means *at 9:00 p.m. sharp*. *en punto* means *on the dot*, and 9 p.m. takes *de la noche*.",
      },
      {
        id: "social-plans-films-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check stem-changing verb poder in all persons",
        question: "Complete the question to a friend: *«¿___ quedar mañana después del instituto?»* (Can we meet tomorrow after school?)",
        options: [
          "Puedemos",
          "Podéis",
          "Pueden",
          "Podemos",
        ],
        answerIndex: 3,
        hints: [
          "*poder* is an *o→ue* boot stem-changer — which two persons sit OUTSIDE the boot?",
          "The prompt asks 'Can **we** meet…?' (*nosotros*).",
        ],
        explanation:
          "**Podemos** is correct because *nosotros* sits outside the *o→ue* boot, so the stem stays *pod-*. *Puedemos* is a classic boot-verb error; *Podéis* means *you all* and *Pueden* means *they*.",
      },
      {
        id: "social-plans-films-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Match counter-proposal vocabulary",
        question: "After apologising that you are busy on Friday, which sentence politely proposes an alternative?",
        options: [
          "¡No me apetece nunca salir contigo!",
          "¿Qué tal el domingo por la tarde?",
          "Tengo que lavar los platos ahora.",
          "Odio ir al cine los viernes.",
        ],
        answerIndex: 1,
        hints: [
          "Look for an open question suggesting another day of the week.",
          "Recall how to say 'How about…?' in Spanish.",
        ],
        explanation:
          "**¿Qué tal el domingo por la tarde?** (*How about Sunday afternoon?*) is the standard polite counter-proposal. The other choices either give another excuse or sound rude.",
      },
      {
        id: "social-plans-films-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Spot key opinion idiom dar miedo / hacer reír",
        question:
          "Read Lucas's comment about cinema:\n\n*«No soporto las películas de terror porque me dan mucho miedo. En cambio, me encantan las comedias porque siempre me hacen reír.»*\n\nWhich statement accurately summarises Lucas's opinion?",
        options: [
          "He loves horror films because they make him laugh.",
          "He dislikes comedies because they are too predictable.",
          "He cannot stand horror films because they scare him.",
          "He prefers documentaries because they are educational.",
        ],
        answerIndex: 2,
        hints: [
          "Check the meaning of *no soporto* and *me dan mucho miedo*.",
          "Notice *En cambio* introduces a contrast with his second genre (*las comedias*).",
        ],
        explanation:
          "**He cannot stand horror films because they scare him.** translates *No soporto las películas de terror porque me dan mucho miedo*. Comedies (*las comedias*) are the ones that make him laugh (*me hacen reír*).",
      },
      {
        id: "social-plans-films-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Distinguish ser aburrido vs estar aburrido",
        question: "You want to tell a friend \"The documentary is boring\" (describing the documentary's quality). Which Spanish sentence is right?",
        options: [
          "El documental es aburrido.",
          "El documental está aburrido.",
          "La documental es aburrida.",
          "El documental es aburrida.",
        ],
        answerIndex: 0,
        hints: [
          "Remember: *ser aburrido* = to be boring; *estar aburrido* = to feel bored.",
          "Check the gender of *documental* (*el* or *la*?).",
        ],
        explanation:
          "**El documental es aburrido.** is correct: *el documental* is masculine, and **ser** + *aburrido* means *to be boring*. *está aburrido* would mean the documentary itself feels bored!",
      },
      {
        id: "social-plans-films-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Use preferir (e→ie) + a for comparisons",
        question: "Complete accurately: *«Yo ___ las películas de aventuras ___ las películas románticas.»*",
        options: [
          "prefero / que",
          "prefiero / que",
          "prefero / a",
          "prefiero / a",
        ],
        answerIndex: 3,
        hints: [
          "*preferir* is an *e→ie* stem-changing verb in the *yo* form.",
          "Which preposition translates 'to' in 'prefer X **to** Y'?",
        ],
        explanation:
          "**prefiero / a** is correct: *preferir* changes *e→ie* in *yo* (**prefiero**) and takes the preposition **a** between two nouns (*prefer X to Y*), not *que*.",
      },
      {
        id: "social-plans-films-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Check cinema feature vocabulary",
        question: "In a film review, what does *«la banda sonora»* refer to?",
        options: [
          "The film's opening scene",
          "The film's special effects",
          "The film's musical soundtrack",
          "The film's Spanish subtitles",
        ],
        answerIndex: 2,
        hints: [
          "Notice *sonora* connects to *sonido* (sound).",
          "Think of the audio track that accompanies the scenes throughout a film.",
        ],
        explanation:
          "**The film's musical soundtrack** is *la banda sonora*. Special effects are *los efectos especiales*, subtitles are *los subtítulos*, and a scene is *la escena*.",
      },
      {
        id: "social-plans-films-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Read past vs present vs future clues in a review",
        question:
          "Read Elena's mini-review:\n\n*«El domingo pasado vi «El laberinto del fauno» en casa. Aunque el argumento fue un poco oscuro, los efectos especiales me parecieron impresionantes. La recomiendo a los fans de la fantasía.»*\n\nWhich statement about Elena's review is **true**?",
        options: [
          "She watched the film at a cinema on Saturday.",
          "She liked the special effects despite the dark plot.",
          "She hated the film and refuses to recommend it.",
          "She has not watched the film yet, only the trailer.",
        ],
        answerIndex: 1,
        hints: [
          "Check *en casa* vs cinema, and *El domingo pasado* vs Saturday.",
          "Look at *Aunque el argumento fue un poco oscuro, los efectos especiales me parecieron impresionantes.*",
        ],
        explanation:
          "**She liked the special effects despite the dark plot.** matches *Aunque el argumento fue un poco oscuro, los efectos especiales me parecieron impresionantes*. She watched it at home (*en casa*) on Sunday, and she recommends it (*La recomiendo*).",
      },
      {
        id: "social-plans-films-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Check preterite of gustar / encantar / decepcionar",
        question: "Which sentence accurately says \"I loved the ending, but the actors disappointed me\"?",
        options: [
          "Me encantó el final, pero los actores me decepcionaron.",
          "Me encantaron el final, pero los actores me decepcionó.",
          "Me encanta el final, pero los actores me decepcionan.",
          "Me encanté el final, pero los actores me decepcionaron.",
        ],
        answerIndex: 0,
        hints: [
          "Is *el final* singular or plural? Is *los actores* singular or plural?",
          "With *encantar*, the verb agrees with the thing loved (*el final* → 3rd person singular, NOT *yo*!).",
        ],
        explanation:
          "**Me encantó el final, pero los actores me decepcionaron.** uses singular preterite **encantó** for *el final* and plural preterite **decepcionaron** for *los actores*. *Me encanté* would mistakenly conjugate *encantar* for *yo*.",
      },
      {
        id: "social-plans-films-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Spot exact tense for each part of a film review",
        question: "Complete this multi-tense review sentence: *«Ayer ___ la película; ___ de dos astronautas y mañana ___ el libro original.»*",
        options: [
          "veo / trató / vi",
          "veré / trata / vi",
          "vi / traté / voy a ver",
          "vi / trata / leeré",
        ],
        answerIndex: 3,
        hints: [
          "Check the three time clues: *Ayer* (past), plot summary (*de dos astronautas* → present), *mañana* (future).",
          "Also check the third noun: *el libro* (the book) — do you *ver* or *leer* a book?",
        ],
        explanation:
          "**vi / trata / leeré** matches every clue: *Ayer* → preterite **vi** (*I saw*); plot summary → present **trata** (*it is about*); *mañana* + *el libro* → simple future **leeré** (*I will read*).",
      },
      {
        id: "social-plans-films-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Check lo mejor / lo peor + fue",
        question: "How do you translate \"The best thing was the soundtrack, although the ending was slow\"?",
        options: [
          "El mejor fue la banda sonora, pero el final estuvo lenta.",
          "Lo mejor fue la banda sonora, aunque el final fue lento.",
          "Lo mejor era la banda sonora, sin embargo el final fueron lentos.",
          "La mejor fue la banda sonora, aunque el final fue lenta.",
        ],
        answerIndex: 1,
        hints: [
          "Use neuter **lo mejor** to mean 'the best thing'.",
          "Check the gender of *el final* (masculine singular → *lento*).",
        ],
        explanation:
          "**Lo mejor fue la banda sonora, aunque el final fue lento.** uses neuter **lo mejor** (*the best thing*), **aunque** (*although*), and masculine *lento* matching *el final*.",
      },
      {
        id: "social-plans-films-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arranging-a-meeting",
        strategy: "Interpret Spanish cinema listing details",
        question:
          "Look at a Madrid cinema listing:\n\n*«MIÉRCOLES — DÍA DEL ESPECTADOR (5,50 €). «Aventura Galáctica» — Sala 3 — VOSE — 19:45.»*\n\nWhich statement about this screening is accurate?",
        options: [
          "It is dubbed into Spanish and starts at 7:15 p.m.",
          "It is at full weekend price and starts at 8:45 p.m.",
          "It is in the original language with Spanish subtitles at 7:45 p.m.",
          "It is a free outdoor summer film starting at 10:00 p.m.",
        ],
        answerIndex: 2,
        hints: [
          "What does the Spanish cinema abbreviation **VOSE** stand for?",
          "Convert 19:45 to 12-hour clock time carefully.",
        ],
        explanation:
          "**VOSE** stands for *Versión Original Subtitulada al Español* (original audio with Spanish subtitles), and 19:45 is 7:45 p.m. (*las ocho menos cuarto de la tarde*). *Día del espectador* is Spain's discounted Wednesday ticket day.",
      },
      {
        id: "social-plans-films-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Extract exact day, time, and meeting point from a text",
        question:
          "Read Clara's message to Hugo:\n\n*«¡Hola Hugo! ¿Quieres ir a la bolera el jueves? Podemos quedar a las cuatro y cuarto de la tarde en la entrada del centro comercial.»*\n\nWhen and where does Clara suggest meeting?",
        options: [
          "Thursday at 4:15 p.m. at the entrance of the shopping centre",
          "Thursday at 3:45 p.m. opposite the bowling alley",
          "Friday at 4:15 p.m. in front of the shopping centre",
          "Thursday at 4:30 p.m. inside the bowling alley",
        ],
        answerIndex: 0,
        hints: [
          "Check the day (*el jueves*) and time (*a las cuatro y cuarto de la tarde*).",
          "Translate *en la entrada del centro comercial* carefully — do not confuse the meeting spot with the final destination (*la bolera*).",
        ],
        explanation:
          "**Thursday at 4:15 p.m. at the entrance of the shopping centre** matches *el jueves*, *a las cuatro y cuarto de la tarde* (4:15 p.m.), and *en la entrada del centro comercial*. A common trap is confusing *y cuarto* (:15) with *menos cuarto* (:45) or *y media* (:30), or mixing up the destination (*la bolera*) with the meeting point.",
      },
      {
        id: "social-plans-films-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Apply e→ie stem change on querer with zero que",
        question: "Complete the question accurately: *«¿Por qué no ___ ___ tarde esta noche?»* (Why don't you want to arrive late tonight?)",
        options: [
          "queres llegar",
          "quieres que llegar",
          "quieres llegas",
          "quieres llegar",
        ],
        answerIndex: 3,
        hints: [
          "*querer* is an *e→ie* stem-changing verb inside the boot (*tú*).",
          "Remember the T-Q vs P-Q-D rule: does *querer* take *que* before an infinitive with the same subject?",
        ],
        explanation:
          "**quieres llegar** applies the *e→ie* stem change in the *tú* form of *querer* and goes straight into the infinitive **llegar** with no *que*. Tempting traps are forgetting the stem change (*queres*), adding an extra *que* (*quieres que llegar*), or conjugating both verbs (*quieres llegas*).",
      },
      {
        id: "social-plans-films-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Agree -or adjectives with feminine nouns",
        question: "Complete the film opinion with accurate agreement: *«Me encantó la banda sonora porque es muy ___.»* (moving / touching)",
        options: [
          "conmovedor",
          "conmovedora",
          "conmovedores",
          "conmovedoras",
        ],
        answerIndex: 1,
        hints: [
          "Check the gender and number of *la banda sonora* (feminine singular).",
          "Adjectives ending in *-or* (like *conmovedor*) add **-a** for the feminine singular.",
        ],
        explanation:
          "**conmovedora** agrees with feminine singular *la banda sonora*. Unlike most consonant-ending adjectives such as *original*, adjectives ending in **-or** add **-a** in the feminine — leaving it as masculine *conmovedor* is a frequent agreement mistake.",
      },
      {
        id: "social-plans-films-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Keep film settings in the present tense",
        question: "Complete the plot setting in natural Spanish: *«La película histórica ___ ___ ___ Sevilla en el siglo XIX.»* (takes place in)",
        options: [
          "tiene lugar en",
          "tuvo lugar en",
          "trata lugar en",
          "está lugar en",
        ],
        answerIndex: 0,
        hints: [
          "The idiomatic Spanish expression for 'to take place in' uses the verb *tener* + *lugar* + *en*.",
          "Remember that film plots and settings are summarised in the **present tense**.",
        ],
        explanation:
          "**tiene lugar en** (*takes place in*) uses *tener* in the present tense, which is standard for summarising film plots and settings. Using preterite *tuvo lugar en* breaks the present-tense plot convention, while *trata lugar* wrongly blends *trata de* with *tiene lugar en*.",
      },
      {
        id: "social-plans-films-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Distinguish strengths, weaknesses, and star ratings in a review",
        question:
          "Read Marta's review:\n\n*«Ayer vimos un cortometraje en clase de español. El protagonista actuó de maravilla y el argumento fue muy original; sin embargo, el final me pareció bastante decepcionante. Le doy tres estrellas de cinco.»*\n\nWhich statement about Marta's review is **accurate**?",
        options: [
          "She watched a feature-length horror film at home and hated the plot.",
          "She praised the ending and gave the short film five stars.",
          "She liked the main character and original plot, but found the ending disappointing.",
          "She watched the short film at a cinema with friends and disliked the acting.",
        ],
        answerIndex: 2,
        hints: [
          "Check where she watched it (*en clase de español*) and what *un cortometraje* means (a short film).",
          "Compare what comes before *sin embargo* with what comes after it (*el final me pareció bastante decepcionante*).",
        ],
        explanation:
          "**She liked the main character and original plot, but found the ending disappointing.** matches *El protagonista actuó de maravilla y el argumento fue muy original; sin embargo, el final me pareció bastante decepcionante*. Distractors misread *cortometraje* (short film) or invert her praise and criticism around *sin embargo*.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3 — Higher-Level Accuracy, Reviews & Cultural Fluency
  // =========================================================================
  {
    id: "social-plans-films-m3",
    title: "MCQ Paper 3 — Top-Band Cinema Reviews & Social Fluency",
    questions: [
      {
        id: "social-plans-films-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Check preposition + article contractions",
        question: "Which sentence contains **zero** grammar or punctuation errors?",
        options: [
          "¿A qué hora quedamos delante del cine el sábado?",
          "¿A que hora quedamos delante de el cine en sábado?",
          "A qué hora quedamos delante del cine el Sábado?",
          "¿A qué hora nos quedamos delante del cine el sábado?",
        ],
        answerIndex: 0,
        hints: [
          "Check four details: inverted *¿*, accent on *qué*, contraction *del*, lowercase *el sábado*.",
          "Remember non-reflexive *quedamos* = 'we meet up', whereas *nos quedamos* = 'we stay'.",
        ],
        explanation:
          "**¿A qué hora quedamos delante del cine el sábado?** hits every accuracy point: inverted **¿**, accented **qué**, non-reflexive **quedamos**, contracted **del**, and lowercase **el sábado**.",
      },
      {
        id: "social-plans-films-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check agreement on estar + adjectives",
        question: "Ana writes an excuse to her friend: *«Lo siento, estoy muy ___ hoy porque tengo demasiados deberes.»* Which adjective agrees with Ana?",
        options: [
          "ocupado",
          "ocupados",
          "ocupada",
          "ocupadas",
        ],
        answerIndex: 2,
        hints: [
          "Who is speaking? Check whether the speaker (Ana) is masculine or feminine, singular or plural.",
          "With *estoy*, the adjective must match the subject's gender (*-o* vs *-a*) and number.",
        ],
        explanation:
          "**ocupada** agrees with feminine singular speaker Ana (*estoy muy ocupada*). *ocupado* is masculine singular and *ocupadas* is plural.",
      },
      {
        id: "social-plans-films-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Recognise indirect excuses in a realistic dialogue",
        question:
          "Read the chat between Carlos and Nora:\n\n*Carlos: ¿Vamos a ver el estreno de «Fuego Azul» esta noche a las nueve?*\n*Nora: ¡Ojalá pudiera! Sin embargo, mañana tengo un examen difícil de ciencias y mis padres no me dejan salir entre semana. ¿Y si vamos el viernes?*\n\nWhy can't Nora go tonight?",
        options: [
          "She has already watched the film with her parents.",
          "She has a science exam tomorrow and her parents won't let her go out.",
          "She thinks the film starts too early at nine o'clock.",
          "She prefers watching television series at home on Fridays.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two reasons after *Sin embargo* in Nora's reply.",
          "Translate *no me dejan salir entre semana* ('they don't let me go out on school nights').",
        ],
        explanation:
          "**She has a science exam tomorrow and her parents won't let her go out.** matches *mañana tengo un examen difícil de ciencias y mis padres no me dejan salir entre semana*. *¡Ojalá pudiera!* means *I wish I could!*",
      },
      {
        id: "social-plans-films-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Match cinema adjectives to their exact opposite",
        question: "Which pair of film adjectives are **opposites** (antonyms)?",
        options: [
          "emocionante / impresionante",
          "aburrido / lento",
          "divertido / entretenido",
          "original / predecible",
        ],
        answerIndex: 3,
        hints: [
          "Test each pair: three of them contain words with similar positive or negative meanings.",
          "Which pair contrasts a fresh, inventive plot with one you can guess immediately?",
        ],
        explanation:
          "**original / predecible** (*original / predictable*) are true opposites. *emocionante / impresionante* and *divertido / entretenido* are positive pairs, while *aburrido / lento* are both negative.",
      },
      {
        id: "social-plans-films-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Match direct object pronoun to masculine documental",
        question: "You are reviewing **un documental** (masculine!) about marine wildlife. How do you say \"I watched it last night and I recommend it\"?",
        options: [
          "La vi anoche y la recomiendo.",
          "Le vi anoche y le recomiendo.",
          "Lo vi anoche y lo recomiendo.",
          "Lo veo anoche y lo recomendé.",
        ],
        answerIndex: 2,
        hints: [
          "Check the gender of *el documental* — is it masculine (*lo*) or feminine (*la*)?",
          "Check the tense of both verbs: *anoche* (last night → preterite) and current recommendation (present).",
        ],
        explanation:
          "**Lo vi anoche y lo recomiendo.** uses masculine direct object pronoun **lo** for *el documental*, preterite **vi** for *anoche*, and present **recomiendo** for the current recommendation.",
      },
      {
        id: "social-plans-films-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Check star-rating verb dar (yo → doy)",
        question: "How do you say \"I give it four stars out of five\" in a Spanish film review?",
        options: [
          "Le doy cuatro estrellas de cinco.",
          "Le da cuatro estrellas de cinco.",
          "Lo dar cuatro estrellas de cinco.",
          "Me doy cuatro estrellas de cinco.",
        ],
        answerIndex: 0,
        hints: [
          "What is the irregular *yo* present form of *dar* (to give)?",
          "*Le* means 'to it' (to the film); *me doy* would mean 'I give myself'!",
        ],
        explanation:
          "**Le doy cuatro estrellas de cinco.** uses irregular *yo* **doy** (*I give*) + indirect object pronoun **le** (*to it*). *Le da* means *he/she gives it*, and *Me doy* means *I give myself*.",
      },
      {
        id: "social-plans-films-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Check plural formation of -z nouns like actriz",
        question: "Complete the sentence accurately: *«En esta película, los actores y las ___ actúan de maravilla.»*",
        options: [
          "actrizs",
          "actrizes",
          "actricias",
          "actrices",
        ],
        answerIndex: 3,
        hints: [
          "How do Spanish nouns ending in *-z* (like *la actriz*, *la luz*, *la vez*) form their plural?",
          "The final *-z* changes to *-c-* before adding *-es*.",
        ],
        explanation:
          "**actrices** is the regular Spanish plural of *la actriz*: any noun or adjective ending in **-z** changes **z → c** before adding **-es** (just like *feliz → felices*).",
      },
      {
        id: "social-plans-films-m3-q08",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Identify balanced critique in a longer film review",
        question:
          "Read Diego's review:\n\n*«El sábado fui al cine con mi primo y vimos «Sombras en Toledo», una película histórica que tiene lugar en el siglo XVI. Por un lado, la música fue conmovedora y la actriz principal estuvo brillante. Por otro lado, el ritmo me pareció demasiado lento durante la primera hora. Aun así, le doy cuatro estrellas y pronto veré otra obra del mismo director.»*\n\nWhat was Diego's **criticism** of the film?",
        options: [
          "The lead actress gave a weak performance.",
          "The pace felt too slow during the first hour.",
          "The historical setting was hard to follow.",
          "The music was disappointing and repetitive.",
        ],
        answerIndex: 1,
        hints: [
          "Look after *Por otro lado* ('On the other hand') for Diego's negative point.",
          "Translate *el ritmo me pareció demasiado lento*.",
        ],
        explanation:
          "**The pace felt too slow during the first hour.** translates *el ritmo me pareció demasiado lento durante la primera hora*. He praised the music (*conmovedora*) and the lead actress (*brillante*).",
      },
      {
        id: "social-plans-films-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Check future plans in a film review",
        question: "In Diego's review above, *«pronto veré otra obra del mismo director»* means:",
        options: [
          "Soon I will watch another work by the same director.",
          "Last week I watched another work by the same director.",
          "I always watch every work by the same director.",
          "I would never watch another work by the same director.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the ending **-é** attached to the full infinitive *ver* → *veré*.",
          "What does the time marker *pronto* mean?",
        ],
        explanation:
          "**Soon I will watch another work by the same director.** translates *pronto* (soon) + simple future **veré** (*I will see/watch*). Notice *veré* adds *-é* to the infinitive *ver*, whereas preterite *vi* means *I watched*.",
      },
      {
        id: "social-plans-films-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Match Spanish preposition of place",
        question: "Your friend says: *«Quedamos al lado de la cafetería, detrás del estadio.»* Where is the meeting point?",
        options: [
          "Inside the café, opposite the stadium",
          "In front of the café, next to the stadium",
          "Opposite the café, in front of the stadium",
          "Next to the café, behind the stadium",
        ],
        answerIndex: 3,
        hints: [
          "Match both prepositions: *al lado de* and *detrás de*.",
          "Remember *delante de* = in front of, whereas *detrás de* = behind.",
        ],
        explanation:
          "**Next to the café, behind the stadium** translates *al lado de la cafetería* (next to the café) and *detrás del estadio* (behind the stadium).",
      },
      {
        id: "social-plans-films-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check conjugating tener que for different subjects",
        question: "How do you say \"We can't go to the cinema because we have to study\"?",
        options: [
          "No podemos ir al cine porque tenemos estudiar.",
          "No podemos ir al cine porque tenemos que estudiamos.",
          "No podemos ir al cine porque tenemos que estudiar.",
          "No puedo ir al cine porque tengo que estudiar.",
        ],
        answerIndex: 2,
        hints: [
          "Check the subject: 'we' requires *nosotros* forms of *poder* and *tener*.",
          "After *tenemos que*, the second verb must stay in the infinitive.",
        ],
        explanation:
          "**No podemos ir al cine porque tenemos que estudiar.** uses *nosotros* forms *podemos* and *tenemos que* + infinitive *estudiar*. Leaving out *que* or conjugating *estudiamos* breaks the modal rule.",
      },
      {
        id: "social-plans-films-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Check comparatives más/menos… que and mejor que",
        question: "Which sentence accurately says \"In my opinion, action films are better than romantic comedies\"?",
        options: [
          "En mi opinión, las películas de acción son más mejores que las comedias románticas.",
          "En mi opinión, las películas de acción son mejores que las comedias románticas.",
          "En mi opinión, las películas de acción son mejor que las comedias románticas.",
          "En mi opinión, las películas de acción son mejores de las comedias románticas.",
        ],
        answerIndex: 1,
        hints: [
          "To compare quality, use the irregular comparative *mejor* rather than *más bueno*.",
          "Check both plural agreement (*mejores* for *las películas*) and the comparative word *que* ('than').",
        ],
        explanation:
          "**En mi opinión, las películas de acción son mejores que las comedias románticas.** uses plural **mejores** (agreeing with *las películas*) + **que** (*than*). *más mejores* is an incorrect double comparative and singular *mejor* fails to agree.",
      },
      {
        id: "social-plans-films-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Identify the one grammatically flawed review sentence",
        question: "Three of these Spanish film review sentences are accurate; **one** contains a grammar mistake. Which sentence has the mistake?",
        options: [
          "La película tiene lugar en Barcelona durante el verano.",
          "Lo peor fue el guion porque fue demasiado predecible.",
          "El mes que viene voy a ver la segunda parte con mi hermano.",
          "Me encantó mucho los efectos especiales de la película.",
        ],
        answerIndex: 3,
        hints: [
          "Check verb agreement in every sentence — especially with *encantar* and plural nouns!",
          "Is *los efectos especiales* singular or plural?",
        ],
        explanation:
          "**Me encantó mucho los efectos especiales de la película.** is flawed because *los efectos especiales* is plural and requires **me encantaron** (also *encantar* already means *really love*, so adding *mucho* is unnatural). All other three sentences are completely accurate.",
      },
      {
        id: "social-plans-films-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Spot personal a vs no a before things",
        question: "Compare these four excuses after *tengo que*. Which one uses (or omits) the preposition **a** accurately?",
        options: [
          "cuidar a mi abuela y ordenar mi dormitorio",
          "cuidar mi abuela y ordenar a mi dormitorio",
          "cuidar a mi abuela y ordenar a mi dormitorio",
          "cuidar mi abuela y ordenar mi dormitorio",
        ],
        answerIndex: 0,
        hints: [
          "Spanish uses the **personal a** before a specific person who is the direct object of a verb.",
          "Is *mi dormitorio* a person or an object? Objects NEVER take the personal *a*!",
        ],
        explanation:
          "**cuidar a mi abuela y ordenar mi dormitorio** correctly places the personal **a** before a person (*a mi abuela*) and omits it before a thing (*mi dormitorio*).",
      },
      {
        id: "social-plans-films-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Choose the most authentic Year 9 top-band closing line",
        question: "Which closing line best combines a balanced recommendation and a correct future tense for a 5-star review of *una película*?",
        options: [
          "Aunque está un poco larga, recomiendo la sin duda y la vería ayer pronto.",
          "Aunque es un poco largo, lo recomiendo sin duda y voy ver otra vez pronto.",
          "Aunque es un poco larga, la recomiendo sin duda y la volveré a ver pronto.",
          "Aunque son un poco largas, la recomiendo sin duda y la volví a ver mañana.",
        ],
        answerIndex: 2,
        hints: [
          "Check gender agreement with *la película* (*larga*, *la*) and make sure the future verb matches *pronto* ('soon').",
          "Remember *voy a + inf.* needs *a*, and *volví* is past (clashes with *mañana*!).",
        ],
        explanation:
          "**Aunque es un poco larga, la recomiendo sin duda y la volveré a ver pronto.** gets every detail right: *ser* + feminine *larga*, feminine pronoun **la**, and simple future **volveré a ver** (*I will watch again*) matching *pronto*.",
      },
      {
        id: "social-plans-films-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Connect Spanish cinema vocabulary to real-world culture",
        question: "In Spain, what is **el «Cine de Verano»** during July and August?",
        options: [
          "A discounted Wednesday matinée held inside shopping-centre cinemas",
          "Open-air night screenings in plazas and parks where families bring folding chairs and *pipas*",
          "A televised award ceremony celebrating Spanish film directors in Madrid",
          "A weekly school club where students dub foreign cartoons into Spanish",
        ],
        answerIndex: 1,
        hints: [
          "Translate *verano* ('summer') and think about warm Spanish summer evenings.",
          "Recall how *el cine de verano* differs from *el día del espectador* and *Los Premios Goya*.",
        ],
        explanation:
          "**Open-air night screenings in plazas and parks where families bring folding chairs and *pipas*** describes *el Cine de Verano*, a beloved Spanish summer tradition often starting around 10 p.m. A common mix-up is confusing it with Wednesday's discounted *día del espectador* or *Los Premios Goya*.",
      },
      {
        id: "social-plans-films-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Distinguish accented exclamation qué from conjunction que",
        question: "Compare *«¡Qué pena!»* and *«Tengo que estudiar»*. Why does **qué** carry a written accent in the first sentence but not in the second?",
        options: [
          "Spanish puts an accent on *qué* whenever it appears before a feminine noun",
          "Spanish removes the accent from *que* whenever the subject of the verb is *yo*",
          "Spanish puts an accent on *qué* before nouns, but only when the sentence is negative",
          "Spanish puts an accent on *qué* in exclamations and questions, but not on conjunction *que*",
        ],
        answerIndex: 3,
        hints: [
          "Look at the punctuation around *¡Qué pena!* and compare it to *¿A qué hora?*.",
          "In *tengo que estudiar*, *que* links two verbs rather than asking a question or exclaiming.",
        ],
        explanation:
          "**Spanish puts an accent on *qué* in exclamations and questions, but not on conjunction *que*** explains why *¡Qué pena!*, *¡Qué buena idea!*, and *¿A qué hora?* take an accent, while *tengo que estudiar* does not. Guessing that the accent depends on gender or negation is a common misconception.",
      },
      {
        id: "social-plans-films-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Use irregular comparative peor que with singular nouns",
        question: "Complete the film critique accurately: *«En esta comedia, la banda sonora es ___ ___ los efectos especiales.»* (worse than)",
        options: [
          "peor que",
          "más malo que",
          "peores que",
          "peor de",
        ],
        answerIndex: 0,
        hints: [
          "Just like *bueno → mejor*, the irregular comparative of *malo* for quality is *peor* (not *más malo*).",
          "Agree the comparative with the subject *la banda sonora* (feminine singular!) and use *que* for 'than'.",
        ],
        explanation:
          "**peor que** uses the irregular singular comparative **peor** (agreeing with singular *la banda sonora*) plus **que** (*than*). Writing *más malo que* fails to agree with feminine *la banda sonora*, *peores* wrongly matches the plural noun after *que*, and *de* cannot replace *que* in this comparison.",
      },
      {
        id: "social-plans-films-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Recognise key cultural references in Spanish cinema",
        question: "In Spanish cinema culture, what are **Los Premios Goya**?",
        options: [
          "Spain's chain of open-air summer cinemas located in historic squares",
          "Spain's official subtitling rules for screening foreign films in VOSE",
          "Spain's national film awards, equivalent to the Oscars and named after Francisco de Goya",
          "Spain's annual student competition for writing short scripts in secondary schools",
        ],
        answerIndex: 2,
        hints: [
          "Translate *premios* ('awards / prizes') and recognise the famous Spanish painter Goya.",
          "Think of famous Spanish directors like Pedro Almodóvar, Alejandro Amenábar, and J.A. Bayona.",
        ],
        explanation:
          "**Spain's national film awards, equivalent to the Oscars and named after Francisco de Goya** accurately defines *Los Premios Goya*. Do not confuse *premios* (awards) with *el cine de verano* (open-air cinema) or *VOSE* (subtitled screenings).",
      },
      {
        id: "social-plans-films-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Identify negative verdicts and pronouns in a short review",
        question:
          "Read Pablo's verdict:\n\n*«Anoche vi una película de ciencia ficción en casa con palomitas. Aunque el tráiler parecía emocionante, la película me decepcionó muchísimo porque fue muy lenta y tonta. No la recomiendo a nadie.»*\n\nWhich summary accurately reflects Pablo's review?",
        options: [
          "He watched a sci-fi film at the cinema and found the plot unforgettable.",
          "He watched a sci-fi film at home, felt very disappointed by it, and recommends it to nobody.",
          "He loved the film's slow pace at home and plans to watch the sequel tomorrow.",
          "He hated the trailer, refused to watch the film, and ate popcorn with his friends.",
        ],
        answerIndex: 1,
        hints: [
          "Check *en casa* (where he watched it) and *Aunque el tráiler parecía emocionante* (contrast with the actual film).",
          "Translate *me decepcionó muchísimo* and *No la recomiendo a nadie*.",
        ],
        explanation:
          "**He watched a sci-fi film at home, felt very disappointed by it, and recommends it to nobody.** matches *en casa*, *me decepcionó muchísimo*, *muy lenta y tonta*, and *No la recomiendo a nadie*. A common reading trap is taking *emocionante* from the trailer clause as Pablo's opinion of the whole film.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4 — Time, Places, Contractions & Modal Excuses
  // =========================================================================
  {
    id: "social-plans-films-m4",
    title: "MCQ Paper 4 — Time, Places, Contractions & Modal Excuses",
    questions: [
      {
        id: "social-plans-films-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Distinguish ¿Qué hora es? from ¿A qué hora…?",
        question: "Compare *«¿Qué hora es?»* and *«¿A qué hora quedamos?»*. Why is the preposition **a** needed in the second question?",
        options: [
          "Because *quedar* always requires a personal *a* before every question word",
          "Because **a** means 'at' when asking at what clock time an event or meeting happens",
          "Because Spanish only drops *a* when asking about morning times before noon",
          "Because *hora* changes from feminine to masculine inside a meeting question",
        ],
        answerIndex: 1,
        hints: [
          "Translate both questions word for word into English: 'What time is it?' vs '**At** what time shall we meet?'",
        ],
        explanation:
          "**Because a means 'at' when asking at what clock time an event or meeting happens** explains *¿A qué hora quedamos?* (*At what time shall we meet?*). Omitting *a* (*¿Qué hora quedamos?*) is a classic English-interference error caused by casually saying 'What time shall we meet?' without 'at'.",
      },
      {
        id: "social-plans-films-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "arranging-a-meeting",
        strategy: "Use plural los + day for weekly habits",
        question: "How do you say \"on Sundays\" (talking about a weekly routine) in accurate Spanish?",
        options: [
          "en los domingos",
          "el Domingos",
          "a los domingos",
          "los domingos",
        ],
        answerIndex: 3,
        hints: [
          "Days of the week never take *en* or *a* to mean 'on', and they are never capitalised in Spanish.",
        ],
        explanation:
          "**los domingos** uses the plural masculine article **los** with lowercase *domingos* to mean *on Sundays* (every Sunday). Adding *en* (*en los domingos*) or capitalising the day (*Domingos*) are two of the most common Year 9 exam mistakes.",
      },
      {
        id: "social-plans-films-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Use de la mañana after a specific clock hour",
        question: "Which Spanish time phrase accurately translates \"at 10:00 in the morning\"?",
        options: [
          "a las diez de la mañana",
          "a las diez por la mañana",
          "a la diez de la mañana",
          "en las diez de la mañana",
        ],
        answerIndex: 0,
        hints: [
          "After a specific clock hour, does Spanish use *de la mañana* or *por la mañana*?",
          "Check singular *a la* (only for 1:00) versus plural *a las* (for 2:00–12:00).",
        ],
        explanation:
          "**a las diez de la mañana** uses plural **a las** (since 10 is plural) plus **de la mañana** after a specific clock hour. Students often confuse *por la mañana* (used when no exact clock hour is given, e.g. *el domingo por la mañana*) with *de la mañana*, or use *en* instead of *a*.",
      },
      {
        id: "social-plans-films-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Apply the article-weld rule only to masculine singular el",
        question: "Why do we write *«delante de la estación»* as separate words, yet *«delante del estadio»* with a contraction?",
        options: [
          "Because *estación* is a longer noun than *estadio*, so it never contracts",
          "Because *delante* only contracts when referring to sports venues and cinemas",
          "Because *de* contracts ONLY with masculine singular *el* (*del*), never with feminine *la*",
          "Because *la estación* is plural whereas *el estadio* is singular",
        ],
        answerIndex: 2,
        hints: [
          "Compare the articles in front of both nouns: *la* (*la estación*) versus *el* (*el estadio*).",
          "Recall the two mandatory Spanish contractions: *a + el → al* and *de + el → del*.",
        ],
        explanation:
          "**Because *de* contracts ONLY with masculine singular *el* (*del*), never with feminine *la*** explains why *de + la* stays separate (*delante de la estación*) while *de + el* welds into **del** (*delante del estadio*). Trying to invent a contraction for *de la* or leaving *de el* uncontracted loses accuracy marks.",
      },
      {
        id: "social-plans-films-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Convert menos cuarto and de la tarde to 24-hour clock",
        question: "Your friend texts: *«Quedamos a las tres menos cuarto de la tarde enfrente del parque.»* What 24-hour digital time is that?",
        options: [
          "15:45",
          "14:45",
          "15:15",
          "13:45",
        ],
        answerIndex: 1,
        hints: [
          "Start at 3:00 p.m. (15:00) because of *de la tarde*.",
          "Subtract fifteen minutes (*menos cuarto*) from 15:00.",
        ],
        explanation:
          "**14:45** is 2:45 p.m., which Spanish expresses as *a las tres menos cuarto de la tarde* (literally *three minus a quarter in the afternoon*). Choosing **15:45** is the classic trap of reading *tres menos cuarto* as '3:45' instead of subtracting 15 minutes from 3:00.",
      },
      {
        id: "social-plans-films-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Contrast non-reflexive quedar vs reflexive quedarse across subjects",
        question: "Complete both gaps accurately: *«Mis primos ___ delante del parque a las cinco, pero yo ___ en casa.»* (My cousins are meeting up in front of the park at five, but I am staying at home.)",
        options: [
          "quedan / me quedo",
          "se quedan / quedo",
          "quedan / quedo",
          "se quedan / me quedo",
        ],
        answerIndex: 0,
        hints: [
          "In the first clause, your cousins are meeting up at a meeting point (*quedar*, non-reflexive).",
          "In the second clause, you are staying at home (*quedarse*, reflexive).",
        ],
        explanation:
          "**quedan / me quedo** distinguishes non-reflexive **quedar** (*my cousins meet up in front of the park*) from reflexive **quedarse** (*I stay at home*). Swapping the reflexive pronoun (*se quedan / quedo*) accidentally reverses the meanings to 'they stay in front of the park, I meet up at home'.",
      },
      {
        id: "social-plans-films-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "accepting-making-excuses",
        strategy: "Match enthusiastic acceptance phrases accurately",
        question: "Which Spanish reaction translates \"Of course, yes!\" when accepting an invitation?",
        options: [
          "¡Qué pena!",
          "Quizá otro día.",
          "Lo siento mucho.",
          "¡Claro que sí!",
        ],
        answerIndex: 3,
        hints: [
          "Eliminate the phrases used for regretting or postponing an invitation.",
        ],
        explanation:
          "**¡Claro que sí!** means *Of course, yes!* (with an accent on *sí* = *yes*). The distractors *¡Qué pena!* (*What a shame!*), *Quizá otro día* (*Perhaps another day*), and *Lo siento mucho* (*I'm very sorry*) are all polite ways to decline.",
      },
      {
        id: "social-plans-films-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Keep nosotros outside the boot for stem-changing querer",
        question: "Complete the *nosotros* form of *querer*: *«___ ir al cine el miércoles para el día del espectador.»* (We want to go…)",
        options: [
          "Quieremos",
          "Querimos",
          "Queremos",
          "Quieren",
        ],
        answerIndex: 2,
        hints: [
          "*querer* is an *e→ie* boot verb — does *nosotros* sit inside or outside the boot?",
          "Check that *querer* is an *-er* verb (*-emos*), not an *-ir* verb (*-imos*).",
        ],
        explanation:
          "**Queremos** keeps the regular stem *quer-* because *nosotros* sits outside the *e→ie* boot, and takes the *-er* ending **-emos**. The top student trap is over-applying the stem change to write *Quieremos*, or confusing the conjugation ending (*Querimos*).",
      },
      {
        id: "social-plans-films-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Agree estar adjectives with the speaker's gender and number",
        question: "Marcos writes a polite excuse to his friend. Which sentence agrees accurately with **Marcos** (masculine singular)?",
        options: [
          "Lo siento, estoy muy cansado y ocupado hoy.",
          "Lo siento, estoy muy cansada y ocupada hoy.",
          "Lo siento, estoy muy cansados y ocupados hoy.",
          "Lo siento, estoy muy cansado y ocupada hoy.",
        ],
        answerIndex: 0,
        hints: [
          "Since Marcos is one boy speaking (*yo*), both adjectives after *estoy* must be masculine singular.",
          "Check the ending on BOTH adjectives (*cansado* and *ocupado*).",
        ],
        explanation:
          "**Lo siento, estoy muy cansado y ocupado hoy.** matches both adjectives to masculine singular speaker Marcos. Mixing endings (*cansado y ocupada*) or leaving feminine *-a* / plural *-os* endings breaks agreement after *estar*.",
      },
      {
        id: "social-plans-films-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Apply 3rd-person singular modal + infinitive rules",
        question: "Which sentence accurately says \"My sister can't go out tonight because she has to study for an exam\"?",
        options: [
          "Mi hermana no puede que salir esta noche porque tiene que estudiar para un examen.",
          "Mi hermana no puede salir esta noche porque tiene estudiar para un examen.",
          "Mi hermana no puede salir esta noche porque tiene que estudia para un examen.",
          "Mi hermana no puede salir esta noche porque tiene que estudiar para un examen.",
        ],
        answerIndex: 3,
        hints: [
          "Check BOTH modal verbs in the sentence: *poder* (no *que*) and *tener que* (mandatory *que*).",
          "Verify that both *salir* and *estudiar* remain in the infinitive.",
        ],
        explanation:
          "**Mi hermana no puede salir esta noche porque tiene que estudiar para un examen.** uses *puede + infinitive* (no *que*) and *tiene que + infinitive* (*estudiar*). Common traps include adding *que* after *puede*, dropping *que* after *tiene*, or conjugating *estudia*.",
      },
      {
        id: "social-plans-films-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Check accents and meaning on polite counter-proposals",
        question: "Your friend invites you to the bowling alley, and you want to reply \"Perhaps another day.\" Which option has the right meaning and exact accents?",
        options: [
          "Quiza otro dia.",
          "Quizá otro día.",
          "¡Qué buena idea!",
          "¡Por supuesto!",
        ],
        answerIndex: 1,
        hints: [
          "Look for the word meaning 'perhaps' (*quizá*) paired with *otro día*.",
          "Check the written accents on BOTH *quizá* (final *á*) and *día* (*í*).",
        ],
        explanation:
          "**Quizá otro día.** accurately translates *Perhaps another day* with both required accents (*á* in **quizá** and *í* in **día**). Dropping accents (*Quiza otro dia*) loses spelling marks, while *¡Qué buena idea!* and *¡Por supuesto!* accept rather than postpone.",
      },
      {
        id: "social-plans-films-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Distinguish cinema role nouns precisely",
        question: "In a film review, which Spanish noun specifically means \"the main character\" (female)?",
        options: [
          "la directora",
          "la actriz",
          "la protagonista",
          "la escena",
        ],
        answerIndex: 2,
        hints: [
          "Notice that the English word 'protagonist' is a direct cognate.",
          "Do not confuse the person who *plays* a role (*la actriz*) with the *main character* in the story.",
        ],
        explanation:
          "**la protagonista** means *the main character* (feminine; *el protagonista* is masculine). A frequent mix-up is picking *la actriz* (*the actress*) or *la directora* (*the female director*), which refer to real people making the film rather than the lead character.",
      },
      {
        id: "social-plans-films-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Pair plural gustar with masculine plural article los",
        question: "Complete the opinion accurately: *«Me ___ ___ documentales porque son muy interesantes.»*",
        options: [
          "gusta los",
          "gustan las",
          "gusta el",
          "gustan los",
        ],
        answerIndex: 3,
        hints: [
          "Check two features of *documentales*: its number (plural!) and its gender (*el documental* is masculine!).",
          "Agree both the verb *gustar* and the definite article with masculine plural *documentales*.",
        ],
        explanation:
          "**gustan los** matches masculine plural *documentales* with plural **gustan** and masculine plural article **los**. Many learners mistakenly assume *documental* is feminine (*las*) or forget to add *-n* to *gusta* before a plural noun.",
      },
      {
        id: "social-plans-films-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Separate agreeing genre adjectives from invariable de + noun genres",
        question: "Which Spanish film genre is formed with an **agreeing adjective** (rather than *de + noun*)?",
        options: [
          "una película histórica",
          "una película de aventuras",
          "una película de fantasía",
          "una película de terror",
        ],
        answerIndex: 0,
        hints: [
          "Look for the genre whose descriptor changes ending (*-o / -a / -os / -as*) to agree with *película(s)*.",
          "Eliminate the three genres linked by the preposition *de*.",
        ],
        explanation:
          "**una película histórica** uses the adjective *histórico/a*, which agrees in gender and number with *una película* (plural: *películas históricas*). The other three (*de aventuras, de fantasía, de terror*) use *de + noun* and stay invariable even in the plural.",
      },
      {
        id: "social-plans-films-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Agree hacer reír / hacer llorar with plural genres",
        question: "Which sentence accurately translates \"Comedies make me laugh, whereas romantic films make me cry\"?",
        options: [
          "Las comedias me hace reír, mientras que las películas románticas me hace llorar.",
          "Comedias me dan reír, mientras que películas románticas me dan llorar.",
          "Las comedias me hacen reír, mientras que las películas románticas me hacen llorar.",
          "Las comedias me hacen río, mientras que las películas románticas me hacen lloro.",
        ],
        answerIndex: 2,
        hints: [
          "Both subjects (*las comedias* and *las películas románticas*) are plural and require definite articles.",
          "Use *hacer + infinitive* (*me hacen reír* / *me hacen llorar*), never *dar* or a conjugated second verb.",
        ],
        explanation:
          "**Las comedias me hacen reír, mientras que las películas románticas me hacen llorar.** uses compulsory definite articles, plural **hacen** for both plural subjects, and infinitives **reír** and **llorar**. Traps include singular *hace*, substituting *dan* from *dar miedo*, or conjugating *río / lloro*.",
      },
      {
        id: "social-plans-films-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Contrast estar aburrido (bored) vs ser aburrido (boring)",
        question: "Raúl wants to tell his sister \"I am bored because the film is boring.\" Which Spanish sentence uses **ser** and **estar** accurately?",
        options: [
          "Soy aburrido porque la película está aburrida.",
          "Estoy aburrido porque la película es aburrida.",
          "Estoy aburrida porque la película es aburrido.",
          "Soy aburrido porque la película es aburrida.",
        ],
        answerIndex: 1,
        hints: [
          "To feel bored (temporary state) takes *estar*; to be boring (permanent quality) takes *ser*.",
          "Agree the first adjective with Raúl (masculine) and the second with *la película* (feminine).",
        ],
        explanation:
          "**Estoy aburrido porque la película es aburrida.** correctly pairs **estar** (*Estoy aburrido* = I am bored) with **ser** (*es aburrida* = is boring), matching gender on both adjectives. Writing *Soy aburrido* accidentally announces 'I am a boring person!'",
      },
      {
        id: "social-plans-films-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Verify zero accents on monosyllable preterite vio",
        question: "Which sentence accurately translates \"My sister watched the trailer and loved it\" with zero accent errors?",
        options: [
          "Mi hermana vio el tráiler y le encantó.",
          "Mi hermana vió el tráiler y le encantó.",
          "Mi hermana vio el tráiler y le encanto.",
          "Mi hermana ve el tráiler y le encantó.",
        ],
        answerIndex: 0,
        hints: [
          "Remember monosyllable preterites such as *fui, fue, vi, vio* NEVER take a written accent.",
          "Check the preterite ending of *encantar* (*encantó*, accented *ó*!) versus present *encanto*.",
        ],
        explanation:
          "**Mi hermana vio el tráiler y le encantó.** keeps monosyllable **vio** free of any accent while placing the required preterite accent on **encantó**. Writing *vió* is an outdated accent trap, and dropping the accent on *encantó* turns it into *encanto*.",
      },
      {
        id: "social-plans-films-m4-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Use se titula to introduce a film's title",
        question: "Complete the film review opener: *«Es una película de animación que ___ ___ «Coco».»* (is titled)",
        options: [
          "trata de",
          "tiene lugar",
          "se titula",
          "se queda",
        ],
        answerIndex: 2,
        hints: [
          "Look for the reflexive verb related to *el título* ('the title').",
          "Distinguish 'is titled' from 'is about' (*trata de*) and 'takes place' (*tiene lugar*).",
        ],
        explanation:
          "**se titula** (*is titled / is called*) introduces the name of a film or book cleanly in the present tense. Choosing *trata de* (*is about*) or *tiene lugar* (*takes place*) mismatches a film title, while *se queda* means *stays*.",
      },
      {
        id: "social-plans-films-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Track every preterite event in a cinema narrative",
        question:
          "Read Lucía's account of her cinema trip:\n\n*«Ayer fui al cine con mi hermano y vimos una película policiaca. Compramos las entradas por internet, pero el autobús llegó tarde y no pudimos comprar palomitas antes del estreno.»*\n\nWhat went wrong during Lucía's trip?",
        options: [
          "They forgot to buy their cinema tickets online and missed the film.",
          "Her brother hated detective films and refused to enter the screen.",
          "The cinema had run out of tickets for the new release.",
          "The bus was late so they could not buy popcorn before the screening.",
        ],
        answerIndex: 3,
        hints: [
          "Look at the clause directly after *pero* ('but').",
          "Translate *el autobús llegó tarde y no pudimos comprar palomitas* carefully.",
        ],
        explanation:
          "**The bus was late so they could not buy popcorn before the screening.** translates *el autobús llegó tarde y no pudimos comprar palomitas antes del estreno*. They actually DID buy tickets online (*Compramos las entradas por internet*) and watched the film (*vimos una película policiaca*).",
      },
      {
        id: "social-plans-films-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Pair negative pronoun recommendation with accurate future tense",
        question: "Daniel was disappointed by *una película* he watched last night and wants to end his review with a polite warning plus next week's viewing plan. Which closing line is completely accurate?",
        options: [
          "No lo recomiendo porque fue decepcionante; la próxima semana veré una comedia.",
          "No la recomiendo porque fue decepcionante; la próxima semana veré una comedia.",
          "No recomiendo la porque fue decepcionante; la próxima semana vi una comedia.",
          "No la recomendé porque es decepcionante; ayer veré una comedia.",
        ],
        answerIndex: 1,
        hints: [
          "Check gender agreement with *la película* (*la*, placed BEFORE *recomiendo*).",
          "Check that *la próxima semana* ('next week') pairs with a future verb (*veré*), not preterite *vi*.",
        ],
        explanation:
          "**No la recomiendo porque fue decepcionante; la próxima semana veré una comedia.** places feminine **la** directly before *recomiendo* and matches *la próxima semana* with simple future **veré**. Using masculine *lo*, putting *la* after the verb, or pairing *ayer* with *veré* are classic exam errors.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5 — Cinema Genres, Adjectives & Authentic Dialogues
  // =========================================================================
  {
    id: "social-plans-films-m5",
    title: "MCQ Paper 5 — Cinema Genres, Adjectives & Authentic Dialogues",
    questions: [
      {
        id: "social-plans-films-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "film-genres-opinions",
        strategy: "Recognise everyday cinema trip vocabulary",
        question: "When talking about going to the cinema in Spain, what does *«las palomitas»* mean?",
        options: [
          "the cinema tickets",
          "the Spanish subtitles",
          "the popcorn",
          "the film trailers",
        ],
        answerIndex: 2,
        hints: [
          "Think of the classic snack people eat while watching a film (*comimos palomitas*).",
        ],
        explanation:
          "**the popcorn** translates *las palomitas* (always feminine plural in Spanish). Do not mix it up with *las entradas* (tickets), *los subtítulos* (subtitles), or *los tráileres* (trailers).",
      },
      {
        id: "social-plans-films-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "film-genres-opinions",
        strategy: "Match Spanish cinema release terms accurately",
        question: "What is the English meaning of *«el estreno»* in cinema listings?",
        options: [
          "the premiere or new release",
          "the sequel or part two",
          "the short film",
          "the musical soundtrack",
        ],
        answerIndex: 0,
        hints: [
          "Notice this noun refers to a film's brand-new debut in cinemas (*ir al estreno*).",
        ],
        explanation:
          "**the premiere or new release** is *el estreno*. Students sometimes confuse it with *la segunda parte / la secuela* (sequel), *el cortometraje* (short film), or *la banda sonora* (soundtrack).",
      },
      {
        id: "social-plans-films-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Form plurals of consonant-ending adjectives",
        question: "Choose the accurate plural form of *original* in: *«Los guiones de esta directora son muy ___.»*",
        options: [
          "original",
          "originals",
          "originalas",
          "originales",
        ],
        answerIndex: 3,
        hints: [
          "Check the number of *los guiones* (plural!).",
          "How do Spanish adjectives ending in a consonant (like *-l* in *original*) form their plural?",
        ],
        explanation:
          "**originales** adds **-es** because *original* ends in a consonant (*-l*) and modifies plural *los guiones*. Leaving it singular (*original*) or adding English-style *-s* (*originals*) are common spelling errors.",
      },
      {
        id: "social-plans-films-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Keep nosotros outside the e→ie boot on preferir + a",
        question: "Which sentence accurately translates \"We prefer musicals to cartoons\"?",
        options: [
          "Prefierimos las películas musicales a los dibujos animados.",
          "Preferimos las películas musicales a los dibujos animados.",
          "Preferimos las películas musicales que los dibujos animados.",
          "Preferimos los películas musicales a las dibujos animados.",
        ],
        answerIndex: 1,
        hints: [
          "Remember *nosotros* stays OUTSIDE the *e→ie* boot in *preferir* (*preferimos*, not *prefierimos*).",
          "Check both the preposition (*a*, never *que*) and gender (*las películas* vs *los dibujos animados*).",
        ],
        explanation:
          "**Preferimos las películas musicales a los dibujos animados.** keeps *nosotros* regular (**preferimos**), uses **a** (*prefer X to Y*), and matches feminine *las películas* with masculine *los dibujos animados*. Over-stem-changing to *Prefierimos* or writing *que* instead of *a* are frequent traps.",
      },
      {
        id: "social-plans-films-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Read a cinema profile carefully for reasons and preferences",
        question:
          "Read Andrés's cinema profile:\n\n*«Veo series policiacas todos los fines de semana en casa, pero cuando voy al cine prefiero las películas de fantasía porque la banda sonora y los efectos especiales se disfrutan más en pantalla grande.»*\n\nWhy does Andrés prefer watching fantasy films at the cinema?",
        options: [
          "He enjoys the soundtrack and special effects more on the big screen.",
          "He cannot stand watching detective series at home on weekends.",
          "He thinks cinema tickets for fantasy films are cheaper than series.",
          "He prefers watching fantasy films alone rather than with friends.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on the clause starting with *porque* ('because') at the end of the text.",
          "Translate *la banda sonora*, *los efectos especiales*, and *en pantalla grande*.",
        ],
        explanation:
          "**He enjoys the soundtrack and special effects more on the big screen.** translates *la banda sonora y los efectos especiales se disfrutan más en pantalla grande*. He actually watches detective series every weekend (*todos los fines de semana*) rather than disliking them.",
      },
      {
        id: "social-plans-films-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Identify meeting day, time, and Spanish cultural landmark",
        question:
          "Read Alba's WhatsApp message:\n\n*«¡Hola! ¿Quedamos el martes después de clase para ir a tomar un helado? Te espero en la plaza mayor a las cinco y media.»*\n\nWhen and where will Alba wait?",
        options: [
          "On Wednesday at 5:15 in front of the cinema",
          "On Tuesday at 4:30 opposite the station",
          "On Tuesday at 5:30 in the main square",
          "On Thursday at 5:30 next to the ice-cream shop",
        ],
        answerIndex: 2,
        hints: [
          "Check the day (*el martes* = Tuesday, not *miércoles* or *jueves*).",
          "Translate *en la plaza mayor* and *a las cinco y media* carefully.",
        ],
        explanation:
          "**On Tuesday at 5:30 in the main square** matches *el martes*, *a las cinco y media* (5:30), and *en la plaza mayor* (Spain's popular town-centre meeting spot). A classic trap is confusing *martes* (Tuesday) with *miércoles* (Wednesday).",
      },
      {
        id: "social-plans-films-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Apply double contraction in al lado del",
        question: "How do you translate \"next to the park\" accurately into Spanish (using *lado* and *el parque*)?",
        options: [
          "al lado de el parque",
          "al lado del parque",
          "a el lado del parque",
          "al lado de la parque",
        ],
        answerIndex: 1,
        hints: [
          "Notice there are TWO masculine singular nouns here (*el lado* and *el parque*), triggering both *a + el* and *de + el*!",
          "Check that neither *a el* nor *de el* is left uncontracted.",
        ],
        explanation:
          "**al lado del parque** contracts BOTH *a + el → al* (*al lado*) and *de + el → del* (*del parque*). Leaving either *a el* or *de el* uncontracted, or treating masculine *el parque* as feminine (*de la parque*), loses accuracy marks.",
      },
      {
        id: "social-plans-films-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Audit Spanish question punctuation, accents, and el + day",
        question: "Which Spanish question has **zero** punctuation, accent, or day-of-the-week errors?",
        options: [
          "¿Donde y a que hora quedamos el jueves?",
          "Dónde y a qué hora quedamos el jueves?",
          "¿Dónde y a qué hora quedamos en jueves?",
          "¿Dónde y a qué hora quedamos el jueves?",
        ],
        answerIndex: 3,
        hints: [
          "Check four details: opening *¿*, accent on *Dónde*, accent on *qué*, and *el* (never *en*) before *jueves*.",
          "Remember Spanish uses *el + day* (lowercase) to mean 'on [day]'.",
        ],
        explanation:
          "**¿Dónde y a qué hora quedamos el jueves?** includes the opening inverted **¿**, both interrogative accents (**Dónde** and **qué**), and **el jueves** (never *en jueves*). Missing *¿*, dropping interrogative accents, or translating 'on Thursday' as *en jueves* are frequent Year 9 slips.",
      },
      {
        id: "social-plans-films-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Lock in tengo que + infinitive for household chores",
        question: "Complete the excuse accurately: *«Lo siento, mis padres no me dejan salir porque ___ ___ ___ mi dormitorio antes de cenar.»*",
        options: [
          "tengo ordenar ahora",
          "tengo que ordeno",
          "tengo que ordenar",
          "puedo que ordenar",
        ],
        answerIndex: 2,
        hints: [
          "'I have to tidy' uses *tener que* + the infinitive of *ordenar*.",
          "Never drop *que* after *tengo*, and never conjugate the second verb (*ordenar*).",
        ],
        explanation:
          "**tengo que ordenar** follows the exact modal pattern **tengo que + infinitive**. Common traps include dropping *que* (*tengo ordenar*), conjugating both verbs (*tengo que ordeno*), or wrongly inserting *que* after *poder* (*puedo que ordenar*).",
      },
      {
        id: "social-plans-films-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Read a multi-turn negotiation carefully for the exact conflict",
        question:
          "Read the chat between Paula and Leo:\n\n*Paula: ¿Quieres ir al parque el domingo a la una?*\n*Leo: ¡Por supuesto! Pero a la una como con mis abuelos. ¿Podemos quedar a las tres y media enfrente de la cafetería?*\n*Paula: ¡De acuerdo! Nos vemos allí.*\n\nWhy can't Leo meet at one o'clock?",
        options: [
          "He is having lunch with his grandparents at one o'clock.",
          "He has to tidy his bedroom and wash the dishes on Sunday.",
          "He does not want to go to the park because it is boring.",
          "He is meeting his friends at the café at one o'clock.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the sentence in Leo's reply beginning with *Pero a la una…*",
          "Translate *como con mis abuelos* (present tense of *comer* = to eat / have lunch).",
        ],
        explanation:
          "**He is having lunch with his grandparents at one o'clock.** translates *a la una como con mis abuelos*. Leo actually accepts the invitation enthusiastically (*¡Por supuesto!*) and proposes 3:30 opposite the café (*a las tres y media enfrente de la cafetería*), which Paula agrees to.",
      },
      {
        id: "social-plans-films-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Combine modal rules, contractions, and no tengo dinero",
        question: "Which excuse sentence accurately says \"I'm sorry, I can't go to the cinema because I have no money\"?",
        options: [
          "Lo siento, no puedo que ir al cine porque no tengo dinero.",
          "Lo siento, no puedo voy al cine porque no tengo dinero.",
          "Lo siento, no puedo ir a el cine porque no tengo dinero.",
          "Lo siento, no puedo ir al cine porque no tengo dinero.",
        ],
        answerIndex: 3,
        hints: [
          "Check three grammar checkpoints: no *que* after *puedo*, infinitive *ir* (not *voy*), and contraction *al cine*.",
          "Verify that *no tengo dinero* needs no extra article before *dinero*.",
        ],
        explanation:
          "**Lo siento, no puedo ir al cine porque no tengo dinero.** hits every accuracy mark: *puedo + infinitive* (**ir**, zero *que*), contracted **al cine**, and natural **no tengo dinero**. Each distractor triggers a classic Year 9 trap (*puedo que*, *puedo voy*, or *a el cine*).",
      },
      {
        id: "social-plans-films-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Recognise masculine -aje cinema nouns",
        question: "Which Spanish cinema noun is **masculine** (takes *el / un*)?",
        options: [
          "escena",
          "personaje",
          "entrada",
          "secuela",
        ],
        answerIndex: 1,
        hints: [
          "Check the noun endings: *-a* nouns here are feminine, whereas nouns ending in *-aje* are reliably masculine in Spanish.",
          "Compare *la escena*, *la entrada*, *la secuela* against *el personaje* (and *el cortometraje*).",
        ],
        explanation:
          "**personaje** (*el personaje* = the character) is masculine, like every Spanish noun ending in **-aje** (e.g. *el cortometraje*). The other three (*la escena, la entrada, la secuela*) are all feminine nouns ending in *-a*.",
      },
      {
        id: "social-plans-films-m5-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Distinguish 4-form (-o) vs 2-form (-e) adjectives in feminine plural",
        question: "Complete the opinion with accurate feminine plural agreement: *«En mi opinión, las películas de terror son ___ y ___.»* (awful / predictable)",
        options: [
          "espantosas / predecibles",
          "espantosos / predecibles",
          "espantosa / predecible",
          "espantosas / predeciblas",
        ],
        answerIndex: 0,
        hints: [
          "*espantoso* ends in *-o* (4 forms: *-o/-a/-os/-as*), so it changes to *-as* for *las películas*.",
          "*predecible* ends in *-e* (2 forms only: *-e / -es*) — never change *-e* to *-a*!",
        ],
        explanation:
          "**espantosas / predecibles** applies both adjective rules accurately: *-o* adjective *espantoso* becomes feminine plural **espantosas**, while *-e* adjective *predecible* only adds *-s* (**predecibles**). Inventing *predeciblas* is a very common over-agreement trap.",
      },
      {
        id: "social-plans-films-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Select balanced contrast connectives for a film review",
        question: "Which Spanish pair of connectives introduces a balanced strength-and-weakness verdict (*\"On the one hand… on the other hand…\"*)?",
        options: [
          "Al lado de… enfrente de…",
          "Primero… además…",
          "También… por supuesto…",
          "Por un lado… por otro lado…",
        ],
        answerIndex: 3,
        hints: [
          "Look for the expression built around *lado* ('side / hand') using *por*.",
          "Do not confuse place prepositions (*al lado de* = next to) with review connectives.",
        ],
        explanation:
          "**Por un lado… por otro lado…** (*On the one hand… on the other hand…*) is a top-band framing device for balancing positives and negatives in a review. Confusing it with *al lado de* (*next to*) is a common look-alike trap.",
      },
      {
        id: "social-plans-films-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Match singular fue vs plural fueron in past film opinions",
        question: "Complete the film review sentence accurately in the preterite: *«Los efectos especiales ___ increíbles, pero la duración ___ demasiado larga.»*",
        options: [
          "fue / fueron",
          "fueron / fue",
          "fueron / fué",
          "son / fue",
        ],
        answerIndex: 1,
        hints: [
          "Check the number of each subject: *los efectos especiales* (plural) vs *la duración* (singular).",
          "Remember monosyllable **fue** takes NO written accent!",
        ],
        explanation:
          "**fueron / fue** agrees plural **fueron** with *los efectos especiales* and singular **fue** (zero accent!) with *la duración*. Putting an accent on *fué* violates modern RAE rules, and mixing present *son* with preterite *fue* breaks past consistency.",
      },
      {
        id: "social-plans-films-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Synthesise both sides of a balanced Spanish film review",
        question:
          "Read Carmen's mini-review:\n\n*«Anoche vi una película cómica con mi prima. Por un lado, los actores fueron muy divertidos y me hicieron reír muchísimo. Sin embargo, el guion fue un poco tonto y predecible. Le doy tres estrellas de cinco.»*\n\nWhich summary best matches Carmen's verdict?",
        options: [
          "She thought the script was brilliant, though the actors were boring.",
          "She loved every part of the comedy and awarded it five stars.",
          "She found the actors very funny, but thought the script was silly and predictable.",
          "She watched an action film alone and hated both the acting and the ending.",
        ],
        answerIndex: 2,
        hints: [
          "Separate what follows *Por un lado* (strength) from what follows *Sin embargo* (weakness).",
          "Translate *tonto y predecible* and check which cinema element (*el guion*) she criticises.",
        ],
        explanation:
          "**She found the actors very funny, but thought the script was silly and predictable.** captures both halves of Carmen's balanced critique (*los actores fueron muy divertidos y me hicieron reír* vs *el guion fue un poco tonto y predecible*). Reversing which feature she liked and disliked is a frequent comprehension trap.",
      },
      {
        id: "social-plans-films-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Verify ir a + infinitive, noun gender, and VOSE phrasing",
        question: "Which sentence accurately translates \"Next weekend we are going to watch an animated film in VOSE\"?",
        options: [
          "El fin de semana que viene vamos ver una película de animación en VOSE.",
          "El fin de semana que viene vamos a vemos una película de animación en VOSE.",
          "El fin de semana que viene vamos a ver un película de animación en VOSE.",
          "El fin de semana que viene vamos a ver una película de animación en VOSE.",
        ],
        answerIndex: 3,
        hints: [
          "Immediate future ALWAYS needs the preposition **a** between *vamos* and the infinitive (*ver*).",
          "Check feminine agreement on *una película*.",
        ],
        explanation:
          "**El fin de semana que viene vamos a ver una película de animación en VOSE.** combines *vamos a + infinitive* (**ver**) with feminine **una película**. Dropping **a** (*vamos ver*), conjugating the second verb (*vemos*), or writing masculine *un película* are classic exam errors.",
      },
      {
        id: "social-plans-films-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Match direct object pronoun to feminine singular serie",
        question: "Complete the second sentence with the accurate direct object pronoun: *«Ayer vi una serie policiaca en casa. ___ recomiendo a todos los aficionados al misterio.»*",
        options: [
          "La",
          "Lo",
          "Las",
          "Le",
        ],
        answerIndex: 0,
        hints: [
          "Identify the noun being replaced (*una serie policiaca*): is it masculine or feminine, singular or plural?",
          "*recomendar* takes a direct object pronoun (*lo / la / los / las*) for the thing recommended.",
        ],
        explanation:
          "**La** replaces feminine singular *una serie policiaca* (*I recommend it*). Choosing *Lo* wrongly treats *serie* as masculine, *Las* would be for plural *series*, and *Le* is an indirect object pronoun ('to him/her/it') rather than the direct object 'it'.",
      },
      {
        id: "social-plans-films-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Keep vosotros outside the boot for poder and tener que",
        question: "You are texting two Spanish friends (*vosotros*). Which sentence asks \"Can you all meet on Saturday or do you have to help at home?\" with zero errors?",
        options: [
          "¿Puedéis quedar el sábado o tenéis que ayudar en casa?",
          "¿Podéis quedar el sábado o tenéis que ayudar en casa?",
          "¿Podéis quedar el sábado o tienéis que ayudar en casa?",
          "¿Podéis quedar el sábado o tenéis ayudar en casa?",
        ],
        answerIndex: 1,
        hints: [
          "Remember BOTH *nosotros* and *vosotros* sit OUTSIDE the stem-change boot in *poder* (*o→ue*) and *tener* (*e→ie*)!",
          "Check that *tener que* still keeps **que** before the infinitive *ayudar*.",
        ],
        explanation:
          "**¿Podéis quedar el sábado o tenéis que ayudar en casa?** keeps both *vosotros* forms outside the boot (**podéis**, **tenéis**) and retains **que** before *ayudar*. Over-applying stem changes to write *Puedéis* or *tienéis*, or dropping *que*, are classic Year 9 slips.",
      },
      {
        id: "social-plans-films-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Track contrast pivot en cambio in a critic-style verdict",
        question:
          "Read this line from a Spanish film critic:\n\n*«Lo peor fue el final inesperado, porque no tenía sentido; en cambio, lo mejor fue la actuación de la protagonista.»*\n\nWhat did the critic admire most?",
        options: [
          "The unexpected twist at the end of the film",
          "The musical soundtrack during the final scene",
          "The performance of the female main character",
          "The short length of the film's opening half",
        ],
        answerIndex: 2,
        hints: [
          "Notice *en cambio* ('on the other hand / by contrast') signals the shift from *Lo peor* to *lo mejor*.",
          "Translate *la actuación de la protagonista* carefully.",
        ],
        explanation:
          "**The performance of the female main character** translates *la actuación de la protagonista*, which follows *lo mejor fue*. A reading trap is seeing *el final inesperado* (often a positive phrase) and missing that the critic placed it under **Lo peor fue** (*the worst thing was*).",
      },
    ],
  },

  // =========================================================================
  // PAPER M6 — Exam-Style Reading, Error Spotting & Multi-Tense Mastery
  // =========================================================================
  {
    id: "social-plans-films-m6",
    title: "MCQ Paper 6 — Exam-Style Reading, Error Spotting & Multi-Tense Mastery",
    questions: [
      {
        id: "social-plans-films-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Audit contraction, day preposition, and modal infinitive together",
        question: "Only ONE of these four invitations to the park has **zero** grammar mistakes. Which sentence is completely accurate?",
        options: [
          "¿Te gustaría ir a el parque el miércoles a las seis?",
          "¿Te gustaría ir al parque en miércoles a las seis?",
          "¿Te gustaría vas al parque el miércoles a las seis?",
          "¿Te gustaría ir al parque el miércoles a las seis?",
        ],
        answerIndex: 3,
        hints: [
          "Scan every option for three classic traps: *a el* uncontracted, *en* before a day of the week, and a conjugated verb after *te gustaría*.",
          "Remember *¿Te gustaría + infinitive* + **al** + **el [day]**.",
        ],
        explanation:
          "**¿Te gustaría ir al parque el miércoles a las seis?** gets all three grammar rules right: infinitive **ir** after *te gustaría*, contraction **al parque**, and **el miércoles** (never *en miércoles*). Each distractor breaks one of those core rules.",
      },
      {
        id: "social-plans-films-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Calculate meeting time from Spanish time clues",
        question:
          "Your Spanish penfriend texts: *«La película empieza a las ocho y cuarto, así que quedamos media hora antes en la entrada del cine.»*\n\nAt what time should you arrive at the cinema entrance?",
        options: [
          "At 7:15 (*a las siete y cuarto*)",
          "At 7:45 (*a las ocho menos cuarto*)",
          "At 8:45 (*a las nueve menos cuarto*)",
          "At 7:30 (*a las siete y media*)",
        ],
        answerIndex: 1,
        hints: [
          "Convert *a las ocho y cuarto* to a digital time (8:15).",
          "Subtract *media hora* (30 minutes) from 8:15 carefully.",
        ],
        explanation:
          "**At 7:45 (*a las ocho menos cuarto*)** is 30 minutes before *las ocho y cuarto* (8:15). A common trap is adding half an hour instead of subtracting (*antes* = before) to get 8:45, or misreading *y cuarto* as :00 to get 7:30.",
      },
      {
        id: "social-plans-films-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "arranging-a-meeting",
        strategy: "Interpret an authentic Spanish outdoor cinema poster",
        question:
          "Read this notice for a summer screening in Seville:\n\n*«CINE DE VERANO EN EL PARQUE MARÍA LUISA — Jueves 22:00 — «El secreto de la isla» (película de aventuras, doblada al español) — Entrada gratuita. Trae tu silla plegable.»*\n\nWhich statement about the screening is **accurate**?",
        options: [
          "It is a subtitled VOSE sci-fi film indoors starting at 8:00 p.m. on Tuesday.",
          "It is a paid outdoor comedy starting at 10:00 p.m. on Friday with seats provided.",
          "It is a free Spanish-dubbed adventure film outdoors at 10:00 p.m. on Thursday.",
          "It is a discounted Wednesday horror film shown in a shopping-centre cinema.",
        ],
        answerIndex: 2,
        hints: [
          "Convert *Jueves 22:00* to English day and 12-hour clock time (Thursday, 10:00 p.m.).",
          "Check *doblada al español* (dubbed into Spanish, NOT VOSE) and *Entrada gratuita* (free admission).",
        ],
        explanation:
          "**It is a free Spanish-dubbed adventure film outdoors at 10:00 p.m. on Thursday.** matches *Cine de Verano en el Parque*, *Jueves 22:00*, *película de aventuras*, *doblada al español*, and *Entrada gratuita*. Confusing *doblada* with *VOSE* or misconverting 22:00 to 8:00 p.m. are classic reading traps.",
      },
      {
        id: "social-plans-films-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Spot the single flawed modal sentence using the Que-Filter",
        question: "Three of these excuse sentences follow Spanish modal rules accurately; **one** contains a mistake. Which sentence is flawed?",
        options: [
          "No quiero que llegar tarde al estreno de la película.",
          "No quiero llegar tarde al estreno de la película.",
          "Tengo que lavar los platos antes de salir con mis amigos.",
          "Debo estudiar para un examen difícil de matemáticas esta tarde.",
        ],
        answerIndex: 0,
        hints: [
          "Apply the T-Q vs P-Q-D rule: ONLY *tener que* takes *que* before an infinitive with the same subject.",
          "Check whether *querer*, *deber*, or *poder* ever takes *que* directly before an infinitive.",
        ],
        explanation:
          "**No quiero que llegar tarde al estreno de la película.** is flawed because **querer** goes straight to the infinitive (**No quiero llegar tarde**) with NO *que* when the subject does not change. Of these modal verbs, only **tener que** requires *que* before an infinitive.",
      },
      {
        id: "social-plans-films-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "accepting-making-excuses",
        strategy: "Track a final agreed plan after a refusal and counter-proposal",
        question:
          "Read the chat between Raúl and Eva:\n\n*Raúl: ¿Vamos a la bolera el viernes a las seis y media?*\n*Eva: ¡Qué pena! Los viernes cuido a mi hermano pequeño hasta las siete. ¿Podemos ir el sábado a la una y cuarto?*\n*Raúl: ¡Vale, me encantaría! Quedamos delante de la bolera.*\n\nWhat do Raúl and Eva finally agree to do?",
        options: [
          "Go bowling on Friday at 6:30 p.m. with Eva's little brother",
          "Go to the cinema on Saturday at 1:30 p.m. opposite the station",
          "Go bowling on Saturday, meeting at 1:15 in front of the bowling alley",
          "Cancel their plans for the weekend because Eva is busy all Saturday",
        ],
        answerIndex: 2,
        hints: [
          "Do not stop at Raúl's first suggestion — read Eva's counter-proposal and Raúl's final reply.",
          "Convert *a la una y cuarto* (1:15) and check the meeting point *delante de la bolera*.",
        ],
        explanation:
          "**Go bowling on Saturday, meeting at 1:15 in front of the bowling alley** matches Eva's counter-proposal (*el sábado a la una y cuarto*) and Raúl's acceptance (*¡Vale, me encantaría! Quedamos delante de la bolera.*). Picking the rejected Friday 6:30 plan is the #1 comprehension trap in negotiation dialogues.",
      },
      {
        id: "social-plans-films-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Explain why personal a contracts with el perro",
        question: "Why is *«Tengo que pasear al perro»* written with **al** rather than **el**?",
        options: [
          "Because *pasear* is a verb of motion meaning 'to go to the dog'",
          "Because every masculine animal or object after *tengo que* requires *al*",
          "Because Spanish always replaces *el* with *al* at the end of an excuse",
          "Because pets treated like family take the personal *a*, and *a + el* contracts to *al*",
        ],
        answerIndex: 3,
        hints: [
          "Compare *cuidar **a** mi hermano* with *pasear **al** perro*.",
          "Break **al** apart into its two building blocks (*a + el*) and think about why *a* is there.",
        ],
        explanation:
          "**Because pets treated like family take the personal *a*, and *a + el* contracts to *al*** explains *pasear al perro* (just like *cuidar a mi hermano* before a person). Assuming *al* is used before every masculine noun after *tengo que* would wrongly produce *ordenar al dormitorio*.",
      },
      {
        id: "social-plans-films-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Keep compulsory definite articles after odio and me encanta",
        question: "Which sentence uses definite articles and verb agreement **accurately** throughout?",
        options: [
          "Odio las películas lentas, pero me encanta el cine de animación.",
          "Odio películas lentas, pero me encanta el cine de animación.",
          "Odio las películas lentas, pero me encantan el cine de animación.",
          "Odio los películas lentos, pero me encanta el cine de animación.",
        ],
        answerIndex: 0,
        hints: [
          "In Spanish, *odio*, *prefiero*, *me gusta(n)*, and *me encanta(n)* ALWAYS require the definite article (*el/la/los/las*) before general nouns.",
          "Check whether *el cine de animación* is singular (*encanta*) or plural (*encantan*).",
        ],
        explanation:
          "**Odio las películas lentas, pero me encanta el cine de animación.** keeps compulsory article **las** after *odio*, feminine plural **lentas**, and singular **me encanta** for singular *el cine*. Dropping *las* (*Odio películas*) is a literal English error, and *me encantan el cine* mismatches a singular subject.",
      },
      {
        id: "social-plans-films-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "film-genres-opinions",
        strategy: "Match meaning and agreement class of -e film adjectives",
        question: "What does the film adjective **inolvidable** mean, and how does it agree with feminine singular *la escena*?",
        options: [
          "Predictable; it changes to *inolvidabla* for feminine singular",
          "Unforgettable; it stays *inolvidable* for both masculine and feminine singular",
          "Disappointing; it adds *-a* to become *inolvidablea* for feminine singular",
          "Entertaining; it changes to *inolvidables* for feminine singular",
        ],
        answerIndex: 1,
        hints: [
          "Spot the root *olvidar* ('to forget') with the negative prefix *in-* and suffix *-ble*.",
          "Adjectives ending in *-e* have the same form for masculine and feminine singular.",
        ],
        explanation:
          "**Unforgettable; it stays *inolvidable* for both masculine and feminine singular** is right (*una escena inolvidable*, *un final inolvidable*; plural: *inolvidables*). Changing *-e* to *-a* (*inolvidabla*) or confusing it with *decepcionante* (disappointing) are common mistakes.",
      },
      {
        id: "social-plans-films-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Spot preferir + a vs comparative más/menos + que",
        question: "Spot the **one** cinema comparison below that uses the wrong linking word (*a* vs *que*):",
        options: [
          "Las comedias son más divertidas que los documentales.",
          "En mi opinión, las películas históricas son menos emocionantes que las de acción.",
          "Prefiero las series policiacas a las películas de terror.",
          "Prefiero las películas de animación que las películas románticas.",
        ],
        answerIndex: 3,
        hints: [
          "Check the linking word in every sentence: *más / menos … que* uses *que*, whereas *preferir* uses a different preposition!",
          "How do you say 'prefer X **to** Y' in Spanish?",
        ],
        explanation:
          "**Prefiero las películas de animación que las películas románticas.** is flawed because **preferir** takes **a** between two nouns (*Prefiero X **a** Y*), not *que*. Mixing up comparative *más… que* with *preferir… a* is a classic exam slip.",
      },
      {
        id: "social-plans-films-m6-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Track imperfect-to-present habit shifts in authentic cinema reading",
        question:
          "Read Beatriz's post on a cinema forum:\n\n*«Antes prefería las películas dobladas porque leer los subtítulos me parecía cansado. Ahora siempre elijo las sesiones en VOSE: así escucho las voces reales de los actores y practico mi inglés.»*\n\nHow has Beatriz's cinema habit changed?",
        options: [
          "She used to love subtitled VOSE films, but now prefers dubbed screenings.",
          "She has always watched Spanish-dubbed films because subtitles tire her out.",
          "She switched from dubbed films to VOSE screenings to hear real actors and practise English.",
          "She stopped going to the cinema altogether and now only reads English film scripts.",
        ],
        answerIndex: 2,
        hints: [
          "Contrast *Antes prefería…* (imperfect: what she used to do) with *Ahora siempre elijo…* (present: what she does now).",
          "Check why she chooses VOSE (*escucho las voces reales de los actores y practico mi inglés*).",
        ],
        explanation:
          "**She switched from dubbed films to VOSE screenings to hear real actors and practise English.** accurately tracks the shift from *Antes prefería las películas dobladas* to *Ahora siempre elijo las sesiones en VOSE*. Confusing the past habit (*Antes*) with her current habit (*Ahora*) is a classic reading trap.",
      },
      {
        id: "social-plans-films-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Identify the three tenses inside a multi-tense review sentence",
        question: "Identify the **three tenses** used in order in this film review sentence:\n\n*«El domingo vi «Campeones», que trata de un equipo de baloncesto, y pronto veré la segunda parte.»*",
        options: [
          "Preterite → Present → Simple Future",
          "Present → Preterite → Immediate Future",
          "Imperfect → Preterite → Simple Future",
          "Preterite → Simple Future → Present",
        ],
        answerIndex: 0,
        hints: [
          "Inspect the three verbs in order: *vi* (*El domingo*), *trata* (plot summary), and *veré* (*pronto*).",
          "Distinguish 1-word Simple Future (*veré*) from 3-word Immediate Future (*voy a ver*).",
        ],
        explanation:
          "**Preterite → Present → Simple Future** matches **vi** (completed past action), **trata** (present-tense plot summary), and **veré** (1-word simple future). Confusing *veré* with the immediate future (*voy a ver*) or mistaking *vi* for present *veo* are frequent tense-recognition errors.",
      },
      {
        id: "social-plans-films-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "writing-film-reviews",
        strategy: "Understand tense choice for plot summaries in Spanish reviews",
        question: "Even when you watched a film last Saturday, why should *trata de* and *tiene lugar en* stay in the **present tense** in your review?",
        options: [
          "Because *tratar* and *tener* do not have preterite forms in standard Spanish",
          "Because film plots and settings describe the film's ongoing story, so reviews summarise them in the present",
          "Because Year 9 reviews are only allowed to use preterite verbs in the final sentence",
          "Because Spanish never mixes preterite and present verbs in the same paragraph",
        ],
        answerIndex: 1,
        hints: [
          "Think about how English film reviews work too: 'Last night I saw a film. It **is** about a young hero and **takes place** in Madrid.'",
          "Check Block 2 of the top-band film review structure.",
        ],
        explanation:
          "**Because film plots and settings describe the film's ongoing story, so reviews summarise them in the present** explains why *trata de* and *tiene lugar en* remain present even right after preterite *fui* and *vi*. Putting the whole review into the past tense (*trató de / tuvo lugar*) sounds unnatural and misses present-tense variety.",
      },
      {
        id: "social-plans-films-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Audit monosyllable preterite accents under modern RAE rules",
        question: "Three of these film review sentences have **completely accurate** spelling and accents; **one** contains a preterite accent error. Which sentence has the error?",
        options: [
          "El viernes pasado fui al cine con mis mejores amigos.",
          "La banda sonora fue inolvidable y me encantó muchísimo.",
          "Mi primo vió el estreno en Madrid y le pareció impresionante.",
          "Compramos palomitas y vimos una película de ciencia ficción.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 4 Short Kings mnemonic: *fui, fue, vi, vio* — ZERO accents!",
          "Scan every preterite verb in the four options for an illegal accent mark.",
        ],
        explanation:
          "**Mi primo vió el estreno en Madrid y le pareció impresionante.** contains an accent error: monosyllable **vio** never takes a written accent under modern RAE rules (unlike polysyllabic *encantó* and *pareció*, which MUST keep their final accents).",
      },
      {
        id: "social-plans-films-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Agree plural direct object pronouns with masculine plural nouns",
        question: "You are reviewing **los dibujos animados** (masculine plural!) that you enjoy watching with your siblings. How do you say \"I recommend them to all families\"?",
        options: [
          "Los recomiendo a todas las familias.",
          "Las recomiendo a todas las familias.",
          "Lo recomiendo a todas las familias.",
          "Le recomiendo a todas las familias.",
        ],
        answerIndex: 0,
        hints: [
          "Match the direct object pronoun to **los dibujos animados**: masculine AND plural!",
          "Choose among *lo* (m. sg.), *la* (f. sg.), *los* (m. pl.), and *las* (f. pl.).",
        ],
        explanation:
          "**Los recomiendo a todas las familias.** uses masculine plural direct object pronoun **Los** to replace *los dibujos animados*. Using *Las* wrongly assumes feminine gender, singular *Lo* ignores the plural, and *Le* is an indirect object pronoun rather than 'them'.",
      },
      {
        id: "social-plans-films-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Analyse nuance in a full critic-style Spanish film review",
        question:
          "Read Iván's review:\n\n*«El mes pasado fui con mi clase a ver un cortometraje español premiado en los Premios Goya. Tiene lugar en un pequeño pueblo de Galicia y trata de una joven música que sueña con tocar en Madrid. Por un lado, el guion es conmovedor y la fotografía es impresionante; sin embargo, dura solo quince minutos y el final me dejó con ganas de más. Lo recomiendo sin duda y voy a buscar más obras de la misma directora.»*\n\nWhich statement is **true** according to Iván's review?",
        options: [
          "He watched a two-hour historical film in Madrid with his grandparents.",
          "He thought the script was disappointing and refused to recommend it.",
          "He hated the ending because the short film felt far too long and slow.",
          "He recommends the award-winning short film and plans to look for more works by its director.",
        ],
        answerIndex: 3,
        hints: [
          "Check *un cortometraje español premiado en los Premios Goya* and *dura solo quince minutos* (only 15 minutes long).",
          "Read the final sentence carefully: *Lo recomiendo sin duda y voy a buscar más obras de la misma directora.*",
        ],
        explanation:
          "**He recommends the award-winning short film and plans to look for more works by its director.** matches *premiado en los Premios Goya*, *Lo recomiendo sin duda*, and *voy a buscar más obras de la misma directora*. Note *me dejó con ganas de más* means 'it left me wanting more' (too short, not too long!).",
      },
      {
        id: "social-plans-films-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Connect direct object pronoun gender to its exact antecedent noun",
        question: "In Iván's review above, why did he write *«Lo recomiendo sin duda»* instead of *«La recomiendo sin duda»*?",
        options: [
          "Because Spanish always uses *lo* whenever a sentence contains *sin duda*",
          "Because he is replacing masculine *un cortometraje* rather than feminine *una película*",
          "Because *la directora* is mentioned in the second half of the sentence",
          "Because *lo* replaces plural *los Premios Goya* from the opening sentence",
        ],
        answerIndex: 1,
        hints: [
          "Look back at sentence 1 to find the exact type of film Iván watched (*un cortometraje*).",
          "Check the gender of nouns ending in *-aje* (*el cortometraje* = masculine!).",
        ],
        explanation:
          "**Because he is replacing masculine *un cortometraje* rather than feminine *una película*** explains masculine singular **Lo**. Many students memorise *La recomiendo* as a fixed phrase and forget to switch to **Lo recomiendo** when reviewing *un documental* or *un cortometraje*.",
      },
      {
        id: "social-plans-films-m6-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "arranging-a-meeting",
        strategy: "Contrast nosotros quedar vs quedarse inside one sentence",
        question: "Choose the sentence that accurately translates \"Tomorrow we are meeting up with Ana at five, but today we are staying at home\":",
        options: [
          "Mañana nos quedamos con Ana a las cinco, pero hoy quedamos en casa.",
          "Mañana quedamos con Ana a las cinco, pero hoy quedamos en casa.",
          "Mañana quedamos con Ana a las cinco, pero hoy nos quedamos en casa.",
          "Mañana nos quedamos con Ana a las cinco, pero hoy nos quedamos en casa.",
        ],
        answerIndex: 2,
        hints: [
          "Meeting up with someone uses non-reflexive **quedar** (*quedamos con Ana*).",
          "Staying at home uses reflexive **quedarse** (*nos quedamos en casa*).",
        ],
        explanation:
          "**Mañana quedamos con Ana a las cinco, pero hoy nos quedamos en casa.** accurately uses non-reflexive **quedamos** for arranging to meet Ana and reflexive **nos quedamos** for staying at home. Putting *nos* on both or swapping them changes the meaning completely.",
      },
      {
        id: "social-plans-films-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "accepting-making-excuses",
        strategy: "Recognise the 3-step Sandwich Refusal strategy in action",
        question:
          "Read Sofía's reply:\n\n*«¡Qué pena! Me encantaría acompañarte a la bolera esta noche, pero debo repasar para el examen de historia y también tengo que pasear al perro. ¿Qué tal si quedamos el domingo por la mañana?»*\n\nWhich three elements make Sofía's reply a top-band \"Sandwich Refusal\"?",
        options: [
          "A direct rejection, a past-tense story, and a complaint about bowling",
          "A star rating, a film recommendation, and a simple future cinema plan",
          "A clock-time negotiation, a cinema genre comparison, and a meeting point",
          "Polite regret, modal-plus-infinitive obligations, and a Sunday counter-proposal",
        ],
        answerIndex: 3,
        hints: [
          "Match the three parts of the Sandwich Refusal from the guide: Apology/Regret → Excuse → Alternative.",
          "Spot *¡Qué pena!*, *debo repasar… tengo que pasear al perro*, and *¿Qué tal si quedamos el domingo…?*",
        ],
        explanation:
          "**Polite regret, modal-plus-infinitive obligations, and a Sunday counter-proposal** identifies every layer of the Sandwich Refusal (*¡Qué pena! Me encantaría…* + *debo repasar / tengo que pasear al perro* + *¿Qué tal si quedamos el domingo por la mañana?*). Leaving a refusal without a polite alternative sounds abrupt and caps marks.",
      },
      {
        id: "social-plans-films-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "film-genres-opinions",
        strategy: "Agree consonant, -or, and -e adjectives across three different nouns",
        question: "Complete all three gaps with exact gender and number agreement: *«La directora hizo un documental muy ___ con escenas ___ y una banda sonora ___.»* (original / moving / unforgettable)",
        options: [
          "originales / conmovedoras / inolvidable",
          "original / conmovedoras / inolvidable",
          "original / conmovedores / inolvidabla",
          "originala / conmovedoras / inolvidable",
        ],
        answerIndex: 1,
        hints: [
          "Check each noun one by one: *un documental* (m. sg.), *escenas* (f. pl.), *una banda sonora* (f. sg.).",
          "Remember *-or* adjectives add *-a(s)* in the feminine (*conmovedoras*), while *-e* adjectives (*inolvidable*) never change to *-a*!",
        ],
        explanation:
          "**original / conmovedoras / inolvidable** matches every noun: masculine singular **original** (*un documental*), feminine plural **conmovedoras** (*escenas*), and invariable-gender singular **inolvidable** (*una banda sonora*). Inventing *originala* or *inolvidabla* are classic over-agreement traps.",
      },
      {
        id: "social-plans-films-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "writing-film-reviews",
        strategy: "Audit all 4 blocks of the V-P-B-F film review blueprint",
        question: "Which short review follows the complete **V-P-B-F** (Viewed → Plot → Balance → Future) blueprint with **zero** grammar or accent errors?",
        options: [
          "El sábado vi «Norte Azul» en el cine. Trata de un marinero perdido. Por un lado la música fue genial, aunque el ritmo fue lento. La recomiendo y pronto veré otra película del director.",
          "El sábado ví «Norte Azul» en el cine. Es sobre un marinero perdido. Por un lado la música fue genial, aunque el ritmo fue lento. Lo recomiendo y pronto veré otra película del director.",
          "El sábado vi «Norte Azul» en el cine. Trató de un marinero perdido. La música fue genial y los actores fueron fantásticos. La recomiendo a todos los aficionados al cine español.",
          "Veo «Norte Azul» en el cine el sábado pasado. Trata de un marinero perdido. Por un lado la música fue genial, sin embargo el ritmo fue lento. La recomiendo y ayer voy ver otra película.",
        ],
        answerIndex: 0,
        hints: [
          "Check every review for: no accent on *vi*, present-tense *trata de*, a genuine balanced weakness, feminine *La recomiendo*, and an accurate future plan.",
          "Eliminate any option with *ví*, masculine *Lo recomiendo* for a film, missing balance/future, or *voy ver* without *a*.",
        ],
        explanation:
          "**El sábado vi «Norte Azul» en el cine. Trata de un marinero perdido. Por un lado la música fue genial, aunque el ritmo fue lento. La recomiendo y pronto veré otra película del director.** hits all four V-P-B-F blocks cleanly with zero errors. The distractors fail on *ví / Lo recomiendo*, missing weakness & future plan, or tense clashes (*Veo… el sábado pasado*, *ayer voy ver*).",
      },
    ],
  },
];
