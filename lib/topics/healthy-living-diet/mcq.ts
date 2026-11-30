import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: Balanced Diet, Healthy Habits & Advice Structures
  // ===========================================================================
  {
    id: "healthy-living-diet-m1",
    title: "MCQ Paper 1 — Balanced Diet & Giving Advice",
    questions: [
      {
        id: "healthy-living-diet-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Match mucho/a and demasiado/a to noun gender",
        question: "Which sentence accurately translates 'I drink lots of water and avoid too much fat'?",
        options: [
          "Bebo mucho agua y evito demasiado grasa.",
          "Bebo mucha agua y evito demasiada grasa.",
          "Bebo muchos agua y evito demasiados grasa.",
          "Bebo mucha agua y evito demasiado grasa.",
        ],
        answerIndex: 1,
        hints: [
          "Check the true gender of *agua* (even though singular takes *el agua*) and *grasa*.",
          "Both *mucho* and *demasiado* agree with the noun they precede.",
        ],
        explanation:
          "Both *agua* and *grasa* are feminine singular nouns, so the quantifiers agree as **mucha agua** and **demasiada grasa**. Writing *mucho agua* is a classic gender trap.",
      },
      {
        id: "healthy-living-diet-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Check plural spelling and accents on ración",
        question: "How do you say 'five portions of fruit and vegetables' in natural Spanish?",
        options: [
          "cinco raciónes de la fruta y verdura",
          "cinco raciones de las fruta y verdura",
          "cinco raciones de fruta y verdura",
          "cinco racións de fruta y verdura",
        ],
        answerIndex: 2,
        hints: [
          "Nouns ending in *-ión* drop their written accent in the plural (*-iones*).",
          "After *raciones de*, omit the definite article.",
        ],
        explanation:
          "**Cinco raciones de fruta y verdura** drops the accent on plural *raciones* (since the stress naturally falls on the second-to-last syllable) and omits *la* after *de*.",
      },
      {
        id: "healthy-living-diet-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Recognise key unhealthy lifestyle vocabulary",
        question: "What does the expression *saltarse el desayuno* mean?",
        options: [
          "to skip breakfast",
          "to salt your breakfast",
          "to cook a hot breakfast",
          "to eat breakfast quickly",
        ],
        answerIndex: 0,
        hints: [
          "Think of *saltar* ('to jump over') used reflexively with a meal.",
          "It is listed among unhealthy habits to avoid.",
        ],
        explanation:
          "**Saltarse el desayuno** literally means 'to jump over breakfast' — i.e., **to skip breakfast**. It has nothing to do with *la sal* (salt).",
      },
      {
        id: "healthy-living-diet-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Check plural adjective agreement with perjudicial",
        question: "Complete the sentence accurately: *Los refrescos azucarados son ______ para la salud porque tienen ______ azúcar.*",
        options: [
          "perjudicial / demasiada",
          "perjudiciales / demasiada",
          "perjudicial / demasiado",
          "perjudiciales / demasiado",
        ],
        answerIndex: 3,
        hints: [
          "Check whether *los refrescos azucarados* is singular or plural.",
          "Treat *azúcar* as masculine singular (*el azúcar*), the standard form expected in exams, even though feminine use also exists.",
        ],
        explanation:
          "Plural *los refrescos azucarados* requires plural **perjudiciales**, and masculine *el azúcar* takes **demasiado azúcar**.",
      },
      {
        id: "healthy-living-diet-m1-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-health-advice",
        strategy: "Always follow se debe and hay que with an infinitive",
        question: "Which piece of lifestyle advice is 100% grammatically accurate?",
        options: [
          "Se debe comes fruta todos los días.",
          "Hay que bebes dos litros de agua.",
          "Se debe comer fruta todos los días.",
          "Hay que duermes ocho horas diarias.",
        ],
        answerIndex: 2,
        hints: [
          "After *se debe* and *hay que*, check whether the next verb should be conjugated.",
          "Apply the 'One Conjugated Boss Per Clause' rule.",
        ],
        explanation:
          "**Se debe comer fruta todos los días** places an unconjugated **infinitive** (*comer*) immediately after *se debe*. Conjugating the second verb (*comes, bebes, duermes*) is a major exam error.",
      },
      {
        id: "healthy-living-diet-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Distinguish no se debe / no deberías from no tienes que",
        question: "Which sentence accurately translates 'You should not eat too many sweets'?",
        options: [
          "No deberías comer demasiados dulces.",
          "No tienes que comer demasiados dulces.",
          "No deberías comes demasiados dulces.",
          "No deberias comer demasiadas dulces.",
        ],
        answerIndex: 0,
        hints: [
          "Check the meaning of *no tienes que* ('you don't have to') vs *no deberías* ('you should not').",
          "Check the written accent on *deberías* and the masculine gender of *los dulces*.",
        ],
        explanation:
          "**No deberías comer demasiados dulces** gives clear advice against sweets with the accent on **deberías**, infinitive *comer*, and masculine plural *demasiados dulces*. *No tienes que* only means 'you don't have to'.",
      },
      {
        id: "healthy-living-diet-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Match reflexive pronouns after personal vs impersonal advice",
        question: "Which pair of sentences uses reflexive pronouns accurately?",
        options: [
          "Hay que acostarte temprano. / Deberías acostarse temprano.",
          "Hay que acostarse temprano. / Deberías acostarte temprano.",
          "Hay que me acuesto temprano. / Deberías te acuestas temprano.",
          "Hay que acostamos temprano. / Deberías acostar temprano.",
        ],
        answerIndex: 1,
        hints: [
          "Impersonal *hay que* ('one must') keeps *-se* on the infinitive.",
          "Personal *deberías* ('you should') addresses *tú*, so the reflexive pronoun changes to *-te*.",
        ],
        explanation:
          "Impersonal **Hay que acostarse temprano** keeps *-se*, while personal **Deberías acostarte temprano** adapts the reflexive pronoun to *tú* (*-te*).",
      },
      {
        id: "healthy-living-diet-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Use es imprescindible + infinitive without extra prepositions",
        question: "Complete the top-band sentence: *Para mantenerte en forma, ______ hacer ejercicio regularmente.*",
        options: [
          "es imprescindible que",
          "es imprescindible de",
          "es imprescindible a",
          "es imprescindible",
        ],
        answerIndex: 3,
        hints: [
          "In Spanish, *es importante / imprescindible / necesario* connects directly to an infinitive.",
          "Do not insert *que* or *de* before an infinitive here.",
        ],
        explanation:
          "**Es imprescindible** connects straight to the infinitive *hacer* (*es imprescindible hacer ejercicio*). Adding *que* or *de* before an infinitive is incorrect.",
      },
      {
        id: "healthy-living-diet-m1-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Remember mandatory preposition a after ayudar",
        question: "Translate accurately: 'Playing sport helps me to relax and reduces stress.'",
        options: [
          "Hacer deporte me ayuda a relajarme y reduce el estrés.",
          "Hacer deporte me ayuda relajarme y reduce el estrés.",
          "Hacer deporte me ayudo a relajarme y reduce el estrés.",
          "Hacer deporte me ayuda de relajarme y reduce la estrés.",
        ],
        answerIndex: 0,
        hints: [
          "*Ayudar* always requires one tiny preposition before a following infinitive.",
          "Check both the subject of *ayudar* ('playing sport' → *ayuda*) and the gender of *el estrés*.",
        ],
        explanation:
          "**Hacer deporte me ayuda a relajarme y reduce el estrés** includes mandatory **a** after *ayuda*, 3rd-person *ayuda*, and masculine **el estrés**. Dropping *a* is a frequent English interference mistake.",
      },
      {
        id: "healthy-living-diet-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Use a la / al in Spanish frequency expressions",
        question: "How do you say 'I train at the gym three times a week' in Spanish?",
        options: [
          "Entreno en el gimnasio tres veces en la semana.",
          "Entreno en el gimnasio tres veces por semana de.",
          "Entreno en el gimnasio tres veces a la semana.",
          "Entreno en el gimnasio tres vez a la semana.",
        ],
        answerIndex: 2,
        hints: [
          "Check the plural of *una vez* (*z → c* + *-es*).",
          "Spanish frequency phrases use *a la* before *semana*.",
        ],
        explanation:
          "**Tres veces a la semana** uses plural *veces* and **a la** (*tres veces a la semana*, *dos veces al día*).",
      },
      {
        id: "healthy-living-diet-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Conjugate reflexive stem-changer acostarse in Present",
        question: "Complete the sentence accurately: *Entre semana yo ______ temprano, pero los sábados ______ tarde.*",
        options: [
          "acuesto / acuesto",
          "me acosto / me acosto",
          "te acuestas / me acuesto",
          "me acuesto / me acuesto",
        ],
        answerIndex: 3,
        hints: [
          "*Acostarse* is BOTH reflexive (*me*) AND an *o → ue* stem-changer.",
          "Check that both halves refer to *yo*.",
        ],
        explanation:
          "**Me acuesto** includes reflexive *me* and the *o → ue* stem shift (*acostar → acuesto*). *Acuesto* without *me* would mean 'I put someone else to bed'!",
      },
      {
        id: "healthy-living-diet-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Form Simple Future by attaching endings to full infinitive",
        question: "Which sentence accurately uses the Simple Future to say 'Next year I will drink more water and sleep eight hours'?",
        options: [
          "El año que viene bebí más agua y dormí ocho horas.",
          "El año que viene beberé más agua y dormiré ocho horas.",
          "El año que viene bebere más agua y dormire ocho horas.",
          "El año que viene beberé más agua y duermiré ocho horas.",
        ],
        answerIndex: 1,
        hints: [
          "Attach *-é* (with accent!) directly to the full infinitives *beber* and *dormir*.",
          "Regular verbs NEVER stem-change in the Simple Future (*dormir* stays *dormir-*).",
        ],
        explanation:
          "**Beberé** and **dormiré** attach accented *-é* directly to the unmodified infinitives. *Duermiré* wrongly adds a present stem change, and *bebí / dormí* are Preterite.",
      },
      {
        id: "healthy-living-diet-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Use irregular Simple Future stems har- and tendr-",
        question: "Complete this health resolution in the Simple Future: *A partir de mañana ______ más ejercicio y ______ más energía.*",
        options: [
          "haré / tendré",
          "haceré / teneré",
          "hice / tuve",
          "haría / tendría",
        ],
        answerIndex: 0,
        hints: [
          "Both *hacer* and *tener* have irregular Simple Future stems.",
          "Remember the mnemonic: *Haré, Tendré, Podré, Saldré, Pondré*.",
        ],
        explanation:
          "**Haré** (*har- + -é*) and **tendré** (*tendr- + -é*) are the accurate Simple Future forms. *Haceré / teneré* do not exist; *hice / tuve* are Preterite; *haría / tendría* are Conditional.",
      },
      {
        id: "healthy-living-diet-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Use dejar de + infinitive for giving up unhealthy habits",
        question: "How do you translate 'I will give up eating fast food' accurately?",
        options: [
          "Dejaré de comiendo comida rápida.",
          "Dejaré comer comida rápida.",
          "Dejo de comer comida rápida.",
          "Dejaré de comer comida rápida.",
        ],
        answerIndex: 3,
        hints: [
          "'To give up doing' = *dejar de* + infinitive (never *-ndo* after a preposition!).",
          "Check the tense: 'I will give up' needs Simple Future.",
        ],
        explanation:
          "**Dejaré de comer comida rápida** keeps mandatory **de**, uses the **infinitive** *comer*, and puts *dejar* into the Simple Future (*dejaré*). *Dejo* is Present tense.",
      },
      {
        id: "healthy-living-diet-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Apply the Five Hats, One Bare Head accent rule in Simple Future",
        question: "Which Simple Future sentence has 100% accurate accents and irregular stems?",
        options: [
          "Nosotros comerémos comida casera y poderemos correr más.",
          "Nosotros comeremos comida casera y podremos correr más.",
          "Nosotros comeremos comida casera y podrémos correr más.",
          "Nosotros comemos comida casera y podremos correr más.",
        ],
        answerIndex: 1,
        hints: [
          "In Simple Future, *nosotros* (*-emos*) is the ONLY person without a written accent.",
          "Check the irregular Simple Future stem of *poder* (*podr-*).",
        ],
        explanation:
          "**Comeremos** and **podremos** use the unaccented *-emos* ending and the irregular stem *podr-*. Putting an accent on *-émos* is a classic exam slip.",
      },
      {
        id: "healthy-living-diet-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Recognise core Spanish food-type phrases in context",
        question: "Complete the sentence logically: *En España mucha gente prefiere comer ______ porque lleva ingredientes frescos y menos sal.*",
        options: [
          "la bollería industrial",
          "los refrescos azucarados",
          "la comida casera",
          "la comida rápida",
        ],
        answerIndex: 2,
        hints: [
          "Look for the phrase derived from *la casa* ('home').",
          "The sentence describes food made with fresh ingredients and less salt.",
        ],
        explanation:
          "**La comida casera** means 'home-cooked food', which uses fresh ingredients and less salt. Students often confuse *comida casera* with *comida rápida* (fast food) or *bollería industrial* (processed pastries).",
      },
      {
        id: "healthy-living-diet-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Agree demasiado/a and mucho/a/os/as with feminine nouns",
        question: "Complete BOTH gaps accurately: *Esta sopa no es muy sana porque contiene ______ sal y no tiene ______ verduras.*",
        options: [
          "demasiada / muchas",
          "demasiado / muchos",
          "demasiada / muchos",
          "demasiado / muchas",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender of *la sal* — even though it ends in *-l*, is it masculine or feminine?",
          "*Las verduras* is feminine plural, so match *mucho* in both gender and number.",
        ],
        explanation:
          "Both *la sal* (feminine singular) and *las verduras* (feminine plural) are feminine, requiring **demasiada sal** and **muchas verduras**. A common trap is writing *demasiado sal* because *sal* does not end in *-a*.",
      },
      {
        id: "healthy-living-diet-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Keep hay que intact and follow with an infinitive",
        question: "Which sentence accurately translates 'One must not snack between meals'?",
        options: [
          "No hay que picas entre horas.",
          "No hay picar entre horas.",
          "No tienes que picar entre horas.",
          "No hay que picar entre horas.",
        ],
        answerIndex: 3,
        hints: [
          "Impersonal 'one must not' requires both *no hay* and *que* before an infinitive.",
          "Check the difference between 'one must not' and *no tienes que* ('you don't have to').",
        ],
        explanation:
          "**No hay que picar entre horas** keeps *que* in *hay que* and follows it with the infinitive *picar*. Common student traps are conjugating *picas*, omitting *que*, or misusing *no tienes que* (which only means 'you don't have to').",
      },
      {
        id: "healthy-living-diet-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Use 3rd-person singular verbs when an infinitive is the subject",
        question: "Complete this wellbeing sentence accurately: *Nadar por la mañana ______ mucha energía y ______ mi sueño.*",
        options: [
          "me doy / mejoro",
          "me da / mejoran",
          "me da / mejora",
          "me dan / mejora",
        ],
        answerIndex: 2,
        hints: [
          "Identify the subject performing both actions: *Nadar* ('swimming') is a single activity.",
          "A singular infinitive subject always takes 3rd-person singular endings (*da / mejora*).",
        ],
        explanation:
          "Because the subject is the singular infinitive *Nadar* ('swimming'), both verbs take 3rd-person singular: **me da** ('gives me') and **mejora** ('improves'). Writing *me doy* ('I give myself') or plural *me dan* / *mejoran* is a frequent subject-agreement trap.",
      },
      {
        id: "healthy-living-diet-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Combine irregular stem tendr- with accented tú Simple Future -ás",
        question: "Complete this encouraging message to a friend in the Simple Future: *Si comes mejor, ______ más energía y ______ mejor por la noche.*",
        options: [
          "tenerás / dormirás",
          "tendrás / dormirás",
          "tendrás / duermirás",
          "tendras / dormiras",
        ],
        answerIndex: 1,
        hints: [
          "*Tener* uses an irregular Simple Future stem (*tendr-*), whereas *dormir* stays completely regular.",
          "Remember that the *tú* Simple Future ending *-ás* ALWAYS carries a written accent.",
        ],
        explanation:
          "**Tendrás** (*tendr- + -ás*) and **dormirás** (*dormir + -ás*) apply the irregular stem for *tener*, keep *dormir* regular without any present stem change, and retain the accent on *-ás*. Students often invent *tenerás*, wrongly stem-change *duermirás*, or drop the written accents.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: Wellbeing, Screen Time, Advice Nuance & Future Contrasts
  // ===========================================================================
  {
    id: "healthy-living-diet-m2",
    title: "MCQ Paper 2 — Sport, Sleep, Advice Nuance & Resolutions",
    questions: [
      {
        id: "healthy-living-diet-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Match nutrition groups to real Spanish foods",
        question: "Which Spanish food group includes lentils (*lentejas*), chickpeas (*garbanzos*) and beans, rich in fibre and plant protein?",
        options: [
          "las legumbres",
          "la bollería industrial",
          "los productos lácteos",
          "las golosinas",
        ],
        answerIndex: 0,
        hints: [
          "It looks similar to the English word 'legumes'.",
          "*Bollería industrial* = processed pastries; *lácteos* = dairy; *golosinas* = sweets.",
        ],
        explanation:
          "**Las legumbres** are pulses/legumes — a cornerstone of Spain's Mediterranean diet. *La bollería industrial* and *las golosinas* are sugary processed treats.",
      },
      {
        id: "healthy-living-diet-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Use en lugar de to build balanced diet contrasts",
        question: "Choose the sentence that accurately says 'I eat fruit instead of crisps.'",
        options: [
          "Como fruta para patatas fritas.",
          "Como fruta sin embargo patatas fritas.",
          "Como fruta porque patatas fritas.",
          "Como fruta en lugar de patatas fritas.",
        ],
        answerIndex: 3,
        hints: [
          "Look for the three-word Spanish phrase meaning 'instead of'.",
          "*Sin embargo* means 'however' and connects two clauses, not two nouns.",
        ],
        explanation:
          "**En lugar de** means 'instead of' (*Como fruta en lugar de patatas fritas*), an excellent Year 9 connective for healthy lifestyle contrasts.",
      },
      {
        id: "healthy-living-diet-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Check all impersonal advice frames that take infinitives",
        question: "Which phrase CANNOT be followed directly by an infinitive to give general health advice?",
        options: [
          "Es aconsejable...",
          "Te recomiendo que...",
          "Vale la pena...",
          "Hay que...",
        ],
        answerIndex: 1,
        hints: [
          "Look at the choice where **que** follows a conjugated verb of recommending — that *que* introduces a new clause with its own conjugated verb (the *que* in *hay que* is different: it is part of a fixed phrase).",
          "*Es aconsejable*, *vale la pena* and *hay que* all connect straight to an infinitive.",
        ],
        explanation:
          "**Te recomiendo que...** contains **que**, which triggers a conjugated verb (subjunctive!), whereas *es aconsejable*, *vale la pena* and *hay que* all take an infinitive directly (*te recomiendo* WITHOUT *que* also takes an infinitive: *te recomiendo dormir más*).",
      },
      {
        id: "healthy-living-diet-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Match verb endings in personal advice to tú vs nosotros",
        question: "A coach tells her squad: 'We should eat better and avoid stress.' Which Spanish sentence accurately matches *nosotros*?",
        options: [
          "Deberías comer mejor y evitar el estrés.",
          "Deberían comer mejor y evitar el estrés.",
          "Deberíamos comer mejor y evitar el estrés.",
          "Se debe comer mejor y evitar el estrés.",
        ],
        answerIndex: 2,
        hints: [
          "Identify the *nosotros* Conditional ending (*-íamos*, always with an accent on *í*!).",
          "*Deberías* = *tú*; *deberían* = *ellos*; *se debe* = impersonal 'one should'.",
        ],
        explanation:
          "**Deberíamos** is the *nosotros* form ('we should'), followed cleanly by infinitives *comer* and *evitar*. Remember the accent on **í** in every Conditional ending!",
      },
      {
        id: "healthy-living-diet-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Choose jugar al vs hacer accurately for sports",
        question: "Which sentence uses *jugar* and *hacer* accurately?",
        options: [
          "Juego natación los lunes y hago al baloncesto los viernes.",
          "Hago al tenis los lunes y juego el ciclismo los viernes.",
          "Juego el baloncesto los lunes y hago a la natación los viernes.",
          "Juego al baloncesto los lunes y hago natación los viernes.",
        ],
        answerIndex: 3,
        hints: [
          "Ball and team games use *jugar + a + el/la* (*juego al baloncesto*).",
          "Individual sports like *natación, ciclismo, atletismo* use *hacer* with no article.",
        ],
        explanation:
          "**Juego al baloncesto** (*jugar a + el = al* for a ball sport) and **hago natación** (*hacer* + individual sport without an article) are both 100% accurate.",
      },
      {
        id: "healthy-living-diet-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Check quantifier agreement with masculine tiempo",
        question: "Which sentence accurately says 'I spend too much time in front of the screen'?",
        options: [
          "Paso demasiada tiempo delante de la pantalla.",
          "Paso demasiado tiempo delante de la pantalla.",
          "Gasto demasiado tiempo delante de la pantalla.",
          "Paso muy tiempo delante de la pantalla.",
        ],
        answerIndex: 1,
        hints: [
          "To 'spend time' in Spanish uses **pasar** (whereas *gastar* means to spend money!).",
          "*El tiempo* is masculine singular, so check *demasiado/demasiada*.",
        ],
        explanation:
          "**Paso demasiado tiempo delante de la pantalla** uses **pasar** for time (not *gastar*, which is for money) and masculine **demasiado tiempo**. *Muy* cannot precede a noun.",
      },
      {
        id: "healthy-living-diet-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Conjugate e→ie reflexive verb sentirse accurately",
        question: "Complete the sentence accurately: *Cuando duermo ocho horas, ______ con mucha energía.*",
        options: [
          "me sento",
          "siento me",
          "me siento",
          "se siente",
        ],
        answerIndex: 2,
        hints: [
          "*Sentirse* is both reflexive (*yo → me*) and an *e → ie* stem-changer.",
          "Place the reflexive pronoun directly before the conjugated verb.",
        ],
        explanation:
          "**Me siento** ('I feel') places *me* before the *e → ie* stem-changed form *siento*. *Me sento* misses the stem change, and *se siente* means 'he/she feels'.",
      },
      {
        id: "healthy-living-diet-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sport-fitness-stress",
        strategy: "Rank Spanish frequency adverbs from least to most often",
        question: "Which sequence orders these frequency phrases from **LEAST frequent** to **MOST frequent**?",
        options: [
          "nunca → rara vez → de vez en cuando → a menudo → todos los días",
          "nunca → a menudo → rara vez → de vez en cuando → todos los días",
          "rara vez → nunca → de vez en cuando → todos los días → a menudo",
          "nunca → de vez en cuando → rara vez → a menudo → todos los días",
        ],
        answerIndex: 0,
        hints: [
          "Translate each one: *nunca* (never), *rara vez* (rarely), *de vez en cuando* (from time to time), *a menudo* (often), *todos los días* (every day).",
          "Check that *rara vez* comes BEFORE *de vez en cuando*.",
        ],
        explanation:
          "Never (*nunca*) < rarely (*rara vez*) < from time to time (*de vez en cuando*) < often (*a menudo*) < every day (*todos los días*).",
      },
      {
        id: "healthy-living-diet-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Check pronoun placement with reflexive Immediate Future",
        question: "Which sentence accurately translates 'Tonight I am going to go to bed early'?",
        options: [
          "Esta noche voy acostarme temprano.",
          "Esta noche voy a acostarme temprano.",
          "Esta noche voy a me acuesto temprano.",
          "Esta noche me voy acostar temprano.",
        ],
        answerIndex: 1,
        hints: [
          "Immediate Future MUST include the preposition **a** (*voy a + infinitive*).",
          "Keep *acostar* in the infinitive with *-me* attached (or *me voy a acostar*).",
        ],
        explanation:
          "**Esta noche voy a acostarme temprano** keeps mandatory **a** and attaches *-me* to the infinitive (*Me voy a acostar temprano* is equally valid!). Omitting *a* or conjugating *acuesto* breaks the structure.",
      },
      {
        id: "healthy-living-diet-m2-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Apply irregular Simple Future stem saldr- for salir",
        question: "Translate into Spanish using the Simple Future: 'My sister will go out for a run every morning.'",
        options: [
          "Mi hermana salirá a correr todas las mañanas.",
          "Mi hermana salió a correr todas las mañanas.",
          "Mi hermana saldré a correr todas las mañanas.",
          "Mi hermana saldrá a correr todas las mañanas.",
        ],
        answerIndex: 3,
        hints: [
          "*Salir* replaces *-i-* with *-d-* in its Simple Future stem (*saldr-*).",
          "Match the ending to *mi hermana* (*ella* → *-á*).",
        ],
        explanation:
          "**Saldrá** (*saldr-* + *-á*) is the accurate 3rd-person singular Simple Future of *salir*. *Saldré* is *yo* ('I will go out'), *salirá* is non-existent, and *salió* is Preterite.",
      },
      {
        id: "healthy-living-diet-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Spot irregular Preterite vs Simple Future in a health contrast",
        question: "Complete the past-vs-future contrast: *El mes pasado yo no ______ suficiente deporte, así que el mes que viene ______ al gimnasio.*",
        options: [
          "hice / iré",
          "hago / fui",
          "haré / iré",
          "hice / iba",
        ],
        answerIndex: 0,
        hints: [
          "*El mes pasado* ('last month') triggers Preterite (*hacer* → *hice*).",
          "*El mes que viene* ('next month') triggers Simple Future (*ir* → *iré*).",
        ],
        explanation:
          "**Hice** (Preterite of *hacer* for *el mes pasado*) contrasts cleanly with **iré** (Simple Future of *ir* for *el mes que viene*). Note that *ir* is completely regular in the Simple Future (*iré, irás, irá*)!",
      },
      {
        id: "healthy-living-diet-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Read a doctor's advice leaflet carefully",
        question: "Read the clinic poster: *Para combatir el cansancio, es imprescindible dormir al menos ocho horas y desconectarse de las pantallas una hora antes de acostarse.* What does the poster advise?",
        options: [
          "Doing eight hours of sport and avoiding dairy products",
          "Drinking energy drinks an hour before going to sleep",
          "Sleeping at least eight hours and unplugging from screens an hour before bed",
          "Eating home-cooked soup every night an hour before studying",
        ],
        answerIndex: 2,
        hints: [
          "Translate *al menos* ('at least') and *desconectarse de las pantallas* ('unplug from screens').",
          "*El cansancio* means tiredness/fatigue.",
        ],
        explanation:
          "The poster says that to fight fatigue (*combatir el cansancio*), it is essential to sleep at least 8 hours and **unplug from screens an hour before going to bed**.",
      },
      {
        id: "healthy-living-diet-m2-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Distinguish el sueño, el descanso and el cansancio",
        question: "Which Spanish noun completes the sentence logically? *La falta de ______ provoca mucho ______ durante las clases.*",
        options: [
          "agua / deporte",
          "sueño / cansancio",
          "estrés / bienestar",
          "fibra / descanso",
        ],
        answerIndex: 1,
        hints: [
          "*La falta de...* means 'lack of...'; *provoca...* means 'causes...'.",
          "Match 'lack of sleep' with 'a lot of tiredness'.",
        ],
        explanation:
          "**La falta de sueño** ('lack of sleep') causes **mucho cansancio** ('a lot of tiredness') during lessons.",
      },
      {
        id: "healthy-living-diet-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Check Spanish wellbeing verbs and nouns",
        question: "What does *despejar la mente* mean in the context of going for a walk after exams?",
        options: [
          "to clear one's mind",
          "to skip a meal",
          "to strengthen the heart",
          "to lose energy quickly",
        ],
        answerIndex: 0,
        hints: [
          "*La mente* means 'the mind' (think of 'mental').",
          "*Despejar* literally means 'to clear' (like clearing clouds from a sky!).",
        ],
        explanation:
          "**Despejar la mente** means **to clear one's mind** — a top-band idiom for describing the mental-health benefits of exercise or walking (*dar un paseo*).",
      },
      {
        id: "healthy-living-diet-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Use irregular reflexive Simple Future me pondré en forma",
        question: "Translate accurately using the Simple Future: 'This summer I will get fit.' (Use *ponerse en forma*)",
        options: [
          "Este verano me poneré en forma.",
          "Este verano me puse en forma.",
          "Este verano me pondré en forma.",
          "Este verano pondré en forma.",
        ],
        answerIndex: 2,
        hints: [
          "*Ponerse* is reflexive (*me*) AND has an irregular Simple Future stem (*pondr-*).",
          "Keep *me* before the Simple Future verb.",
        ],
        explanation:
          "**Este verano me pondré en forma** keeps reflexive *me* and uses the irregular Simple Future stem **pondr-** + *-é*. *Me puse* is Preterite, and *me poneré* does not exist.",
      },
      {
        id: "healthy-living-diet-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Match Spanish food groups accurately to key nutrients",
        question: "Which pairing accurately matches a Spanish food group to the beneficial nutrient it supplies?",
        options: [
          "la bollería industrial → el calcio",
          "los refrescos azucarados → la fibra",
          "las patatas fritas → las vitaminas",
          "los productos lácteos → el calcio",
        ],
        answerIndex: 3,
        hints: [
          "Identify which Spanish food group means 'dairy products' (milk, yoghurt, cheese).",
          "Eliminate processed snacks and sugary drinks that lack essential nutrients.",
        ],
        explanation:
          "**Los productos lácteos** (dairy products) are the main dietary source of **el calcio** (calcium). A common trap is confusing *bollería industrial* (processed pastries) or *refrescos azucarados* (sugary drinks) with wholesome food groups.",
      },
      {
        id: "healthy-living-diet-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Switch reflexive pronouns between impersonal and personal advice",
        question: "Complete BOTH gaps accurately: *Si entrenas en verano, es aconsejable ______ bien y tú tienes que ______ en forma.*",
        options: [
          "hidratarse / mantenerte",
          "hidratarte / mantenerse",
          "hidratarse / mantenerse",
          "hidratar / mantienes",
        ],
        answerIndex: 0,
        hints: [
          "*Es aconsejable* is impersonal ('it is advisable'), so keep *-se* on the reflexive infinitive.",
          "*Tú tienes que* addresses *tú* directly, so match the reflexive pronoun to *-te* while keeping the infinitive.",
        ],
        explanation:
          "Impersonal *es aconsejable* takes **hidratarse** (*-se*), whereas personal *tú tienes que* switches the pronoun to *tú* (**mantenerte**). Swapping *-se* and *-te* or conjugating *mantienes* after *tienes que* are classic exam errors.",
      },
      {
        id: "healthy-living-diet-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Read an authentic Spanish family routine carefully",
        question: "Read Sofía's comment: *Después de cenar, toda mi familia da un paseo tranquilo por la plaza; así me desconecto del móvil y descanso mucho mejor.* What benefit does Sofía get from the evening walk?",
        options: [
          "She lifts weights at the municipal sports centre before dinner.",
          "She switches off from her phone and rests much better.",
          "She cooks home-made lentils and wholemeal bread for lunch.",
          "She skips breakfast and avoids sugary fizzy drinks at school.",
        ],
        answerIndex: 1,
        hints: [
          "Translate *me desconecto del móvil* ('I switch off from my mobile').",
          "Check *descanso mucho mejor* ('I rest much better').",
        ],
        explanation:
          "Sofía explains that taking *un paseo* (an evening stroll) helps her **switch off from her phone and rest much better** (*me desconecto del móvil y descanso mucho mejor*). Confusing *dar un paseo* (go for a walk) with gym workouts is a common vocabulary trap.",
      },
      {
        id: "healthy-living-diet-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Place reflexive pronouns cleanly in nosotros Immediate Future",
        question: "Which sentence accurately translates 'Next week we are going to get up early to go for a run'?",
        options: [
          "La semana que viene vamos levantarnos temprano para salir a correr.",
          "La semana que viene vamos a levantarse temprano para salir a correr.",
          "La semana que viene nos vamos a levantarnos temprano para salir a correr.",
          "La semana que viene nos vamos a levantar temprano para salir a correr.",
        ],
        answerIndex: 3,
        hints: [
          "Immediate Future ALWAYS requires **a** after *vamos*.",
          "Use the reflexive pronoun *nos* ONCE — either before *vamos* or attached to *levantar*, never both!",
        ],
        explanation:
          "**Nos vamos a levantar temprano** (equally valid: *vamos a levantarnos temprano*) keeps mandatory **a** and places *nos* once for *nosotros*. Students frequently omit *a*, leave *-se* unchanged, or accidentally double the pronoun (*nos vamos a levantarnos*).",
      },
      {
        id: "healthy-living-diet-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Combine reflexive nos, irregular stems pondr- and saldr-, and unaccented -emos",
        question: "Complete the squad captain's pledge for the new season: *Si entrenamos con constancia, pronto ______ en forma y ______ a correr diez kilómetros juntos.*",
        options: [
          "nos poneremos / saliremos",
          "nos pondrémos / saldrémos",
          "nos pondremos / saldremos",
          "se pondremos / saldremos",
        ],
        answerIndex: 2,
        hints: [
          "Both *ponerse* (*pondr-*) and *salir* (*saldr-*) use irregular Simple Future stems, and *nosotros* requires reflexive *nos*.",
          "Apply 'Five Hats, One Bare Head': *nosotros* (*-emos*) carries NO written accent!",
        ],
        explanation:
          "**Nos pondremos** (*pondr-* + unaccented *-emos*) and **saldremos** (*saldr-* + unaccented *-emos*) match *nosotros* cleanly with reflexive *nos*. Writing regular stems (*poneremos / saliremos*), adding accents (*pondrémos / saldrémos*), or leaving *se* are classic exam traps.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: Reading Comprehension, Complex Contrasts & Exam Precision
  // ===========================================================================
  {
    id: "healthy-living-diet-m3",
    title: "MCQ Paper 3 — Authentic Texts, Traps & Top-Band Mastery",
    questions: [
      {
        id: "healthy-living-diet-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Read an authentic Spanish teen blog for positive vs negative habits",
        question: "Read Hugo's post: *Intento llevar una dieta equilibrada y como mucha comida casera, sobre todo legumbres y pescado azul. Sin embargo, mi punto débil es que a veces pico golosinas mientras estudio por la tarde.* What is Hugo's one unhealthy habit?",
        options: [
          "He skips breakfast every morning before school.",
          "He drinks too many sugary fizzy drinks at lunch.",
          "He sometimes snacks on sweets while studying.",
          "He refuses to eat home-cooked fish or pulses.",
        ],
        answerIndex: 2,
        hints: [
          "Look after *Sin embargo, mi punto débil es que...* ('However, my weak spot is that...').",
          "Translate *pico golosinas mientras estudio*.",
        ],
        explanation:
          "Hugo eats home-cooked pulses and oily fish, but admits his weak spot (*mi punto débil*) is **sometimes snacking on sweets while studying** (*a veces pico golosinas mientras estudio*).",
      },
      {
        id: "healthy-living-diet-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Spot the subtle error inside near-identical Spanish advice sentences",
        question: "Only ONE of these four advice sentences contains ZERO grammatical errors. Which one is it?",
        options: [
          "Es necesario evitar las bebidas energéticas para dormir mejor.",
          "Es necesario de evitar las bebidas energéticas para dormir mejor.",
          "Es necesario evitas las bebidas energéticas para dormir mejor.",
          "Es necesario evitar los bebidas energéticas para dormir mejor.",
        ],
        answerIndex: 0,
        hints: [
          "Check three things: no extra preposition after *es necesario*, an infinitive verb, and feminine plural article for *bebidas*.",
          "Eliminate *de evitar*, *evitas* and *los bebidas*.",
        ],
        explanation:
          "**Es necesario evitar las bebidas energéticas para dormir mejor** uses *es necesario* + bare infinitive *evitar* + feminine plural *las bebidas energéticas*.",
      },
      {
        id: "healthy-living-diet-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Read a survey on teen sleep and screen habits accurately",
        question: "Read the article excerpt: *Según un estudio reciente, los jóvenes que apagan el móvil antes de las diez duermen una hora más y se concentran mucho mejor en clase, mientras que quienes pasan cuatro horas ante la pantalla sufren más estrés.* What does the study conclude?",
        options: [
          "Using a phone for four hours improves exam concentration.",
          "Teenagers who study at ten o'clock suffer less anxiety.",
          "Everyone in the survey slept for ten hours every night.",
          "Switching phones off before ten brings extra sleep and sharper focus.",
        ],
        answerIndex: 3,
        hints: [
          "Translate *apagan el móvil antes de las diez* ('switch off their mobile before ten').",
          "Notice the contrast *mientras que* ('whereas').",
        ],
        explanation:
          "The study finds that young people who **turn off their phone before 10 p.m.** sleep an extra hour and **concentrate much better in class**, whereas heavy screen users experience more stress.",
      },
      {
        id: "healthy-living-diet-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Track three tenses inside one authentic Spanish diary entry",
        question: "Read Alba's diary: *Antes llevaba una vida muy sedentaria y el mes pasado comí demasiada comida rápida. Ahora salgo a correr dos veces a la semana y el próximo trimestre participaré en una carrera de cinco kilómetros.* Which verb shows her **future resolution**?",
        options: [
          "comí (I ate)",
          "participaré (I will take part)",
          "salgo (I go out)",
          "llevaba (I used to lead)",
        ],
        answerIndex: 1,
        hints: [
          "Find the time expression pointing forward: *el próximo trimestre* ('next term').",
          "Look for the Simple Future *-é* attached to a full infinitive.",
        ],
        explanation:
          "**Participaré** ('I will take part') is in the **Simple Future** paired with *el próximo trimestre*. *Comí* is Preterite, *salgo* is Present, and *llevaba* is Imperfect.",
      },
      {
        id: "healthy-living-diet-m3-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Recognise por lo tanto and además as top-band discourse markers",
        question: "Which connective best links cause and consequence here? *Dormir mal afecta a la memoria; ______, hay que acostarse antes de las once.*",
        options: [
          "por lo tanto",
          "sin embargo",
          "aunque",
          "en lugar de",
        ],
        answerIndex: 0,
        hints: [
          "The second half is the logical conclusion ('therefore') of the first half.",
          "*Sin embargo* = however; *aunque* = although; *en lugar de* = instead of.",
        ],
        explanation:
          "**Por lo tanto** means 'therefore', neatly connecting the fact (*sleeping badly affects memory*) to the logical advice (*one must go to bed before eleven*).",
      },
      {
        id: "healthy-living-diet-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Distinguish adverb demasiado (invariable) vs adjective demasiado/a (variable)",
        question: "Complete BOTH gaps accurately: *Esta hamburguesa es ______ grasienta porque contiene ______ grasa.*",
        options: [
          "demasiada / demasiado",
          "demasiada / demasiada",
          "demasiado / demasiado",
          "demasiado / demasiada",
        ],
        answerIndex: 3,
        hints: [
          "Before an **adjective** (*grasienta*), *demasiado* ('too') is an adverb and NEVER changes!",
          "Before a **noun** (*grasa*, feminine), *demasiada* ('too much') MUST agree in gender.",
        ],
        explanation:
          "Before adjective *grasienta*, invariable adverb **demasiado** stays *-o* (*demasiado grasienta*); before feminine noun *grasa*, it agrees as **demasiada** (*demasiada grasa*)!",
      },
      {
        id: "healthy-living-diet-m3-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Check 3rd-person preterite o→u shift in dormir",
        question: "Complete this past wellness report: *Anoche mi hermano ______ diez horas porque estaba agotado, pero mis amigos solo ______ cinco horas.*",
        options: [
          "dormió / dormieron",
          "durmió / durmieron",
          "duermió / duermieron",
          "durmió / dormieron",
        ],
        answerIndex: 1,
        hints: [
          "*Dormir* is an *-ir* stem-changer (*o → ue* in Present) that makes a sandal/sole shift in the Preterite.",
          "In both *él* and *ellos* Preterite, *o* shifts to **u**!",
        ],
        explanation:
          "In the Preterite, *dormir* shifts **o → u** in 3rd-person singular (**durmió**) and 3rd-person plural (**durmieron**). *Dormió* and *duermió* are both incorrect.",
      },
      {
        id: "healthy-living-diet-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Compare Immediate Future and Simple Future meanings",
        question: "Which sentence correctly combines an Immediate Future plan AND a Simple Future consequence?",
        options: [
          "Voy a beber más agua y tengo más energía.",
          "Beberé más agua y voy a tuve más energía.",
          "Voy a beber más agua y tendré más energía.",
          "Voy a bebo más agua y tendré más energía.",
        ],
        answerIndex: 2,
        hints: [
          "Immediate Future = *voy a* + infinitive.",
          "Simple Future of *tener* uses the irregular stem *tendr-* + *-é*.",
        ],
        explanation:
          "**Voy a beber más agua** (Immediate Future) + **tendré más energía** (Simple Future of *tener*) combines both future tenses accurately.",
      },
      {
        id: "healthy-living-diet-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Identify all elements of an authentic formal/polite recommendation",
        question: "A nutritionist writes to a student: *Te aconsejo sustituir la bollería industrial por frutos secos y yogur natural.* What change is the nutritionist recommending?",
        options: [
          "Avoiding yoghurt and nuts before doing sport",
          "Eating processed pastries together with natural yoghurt",
          "Buying more processed pastries to increase energy",
          "Replacing processed pastries with nuts and natural yoghurt",
        ],
        answerIndex: 3,
        hints: [
          "Translate *sustituir A por B* ('to replace A with B').",
          "Check *la bollería industrial* (processed pastries) and *frutos secos* (nuts).",
        ],
        explanation:
          "*Sustituir la bollería industrial por frutos secos y yogur natural* means **replacing processed pastries with nuts and natural yoghurt**.",
      },
      {
        id: "healthy-living-diet-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Check Spanish gender exceptions ending in -d and -ción",
        question: "Which set of lifestyle nouns is 100% **feminine**?",
        options: [
          "salud, alimentación, natación, ansiedad",
          "salud, descanso, natación, bienestar",
          "estrés, fibra, dieta, mente",
          "comida, sobrepeso, grasa, energía",
        ],
        answerIndex: 0,
        hints: [
          "Nouns ending in *-d* (*salud, ansiedad*) and *-ción* (*alimentación, natación*) are almost always feminine!",
          "Eliminate any list containing masculine *el descanso*, *el estrés* or *el sobrepeso*.",
        ],
        explanation:
          "**La salud**, **la alimentación**, **la natación** and **la ansiedad** are all feminine (following the reliable *-d* and *-ción* gender rules).",
      },
      {
        id: "healthy-living-diet-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Distinguish reflexive verbs with different meanings (levantar vs levantarse)",
        question: "Why MUST you include *me* in *Todos los días **me levanto** a las siete*?",
        options: [
          "Because *levantarse* is an irregular verb in the Present tense",
          "Because *levantar* without *me* means to lift an object, not get oneself up",
          "Because all Spanish verbs describing time take *me* before them",
          "Because *me* changes the verb from Present tense into Preterite",
        ],
        answerIndex: 1,
        hints: [
          "Compare *levanto pesas* ('I lift weights') with *me levanto* ('I get myself up').",
          "Reflexive pronouns show the action reflects back onto the subject.",
        ],
        explanation:
          "Without *me*, *levantar* means 'to lift something else' (*levanto pesas* = I lift weights). Adding reflexive **me** (*me levanto*) means 'I get (myself) up'!",
      },
      {
        id: "healthy-living-diet-m3-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Conjugate Simple Future across all six persons accurately",
        question: "Complete the plural future resolution: *El año que viene mis padres ______ menos sal y nosotros ______ más fruta.*",
        options: [
          "consumiran / compraremos",
          "consumirán / comprarémos",
          "consumirán / compraremos",
          "consumieron / compraremos",
        ],
        answerIndex: 2,
        hints: [
          "Check *ellos* (*-án* with accent!) and *nosotros* (*-emos* with NO accent!).",
          "Eliminate *consumieron* (Preterite) and any choice missing the accent on *-án* or adding an accent to *-emos*.",
        ],
        explanation:
          "**Consumirán** (*ellos* → accented *-án*) and **compraremos** (*nosotros* → unaccented *-emos*) follow the Simple Future accent rule accurately.",
      },
      {
        id: "healthy-living-diet-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Combine se debe, en lugar de and para in a complex advice sentence",
        question: "Which Spanish sentence accurately translates 'One should walk to school instead of going by car in order to keep fit'?",
        options: [
          "Se debe vas a pie al colegio en lugar de ir en coche para estar en forma.",
          "Se debe ir a pie al colegio en lugar de yendo en coche para estar en forma.",
          "Se debe ir a pie al colegio en lugar de ir en coche por estar en forma.",
          "Se debe ir a pie al colegio en lugar de ir en coche para estar en forma.",
        ],
        answerIndex: 3,
        hints: [
          "Check ALL three verb forms: after *se debe*, after *en lugar de*, and after *para* — every single one must be an infinitive!",
          "Purpose ('in order to') takes **para**, not *por*.",
        ],
        explanation:
          "**Se debe ir a pie al colegio en lugar de ir en coche para estar en forma** uses infinitives after *se debe*, *en lugar de* and *para* ('in order to'). Never use *-ndo* (*yendo*) after a preposition!",
      },
      {
        id: "healthy-living-diet-m3-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Identify cause-and-effect pairs in Spanish health advice",
        question: "Read the advice card: *Dar un paseo al aire libre durante treinta minutos al día fortalece el corazón y mejora el estado de ánimo.* Which TWO benefits are mentioned?",
        options: [
          "It builds big muscles and replaces breakfast.",
          "It lowers screen battery usage and saves money.",
          "It strengthens the heart and boosts your mood.",
          "It removes the need for water and adds vitamins.",
        ],
        answerIndex: 2,
        hints: [
          "Translate *fortalece el corazón* and *mejora el estado de ánimo*.",
          "*Al aire libre* means 'outdoors / in the fresh air'.",
        ],
        explanation:
          "*Fortalece el corazón* = strengthens the heart, and *mejora el estado de ánimo* = improves mood/spirits.",
      },
      {
        id: "healthy-living-diet-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Spot the ONE regular verb hidden among irregular Simple Future stems",
        question: "Three of these verbs have **irregular** Simple Future stems, and ONE is **completely regular**. Which verb is completely regular in the Simple Future?",
        options: [
          "hacer",
          "dormir",
          "tener",
          "salir",
        ],
        answerIndex: 1,
        hints: [
          "Test each verb in *yo* Simple Future: *haré, tendré, saldré...*.",
          "Remember that boot stem-changers (*o → ue*) do NOT stem-change in the Simple Future!",
        ],
        explanation:
          "**Dormir** is 100% regular in the Simple Future (**dormiré, dormirás, dormirá...**). *Hacer* (*har-*), *tener* (*tendr-*) and *salir* (*saldr-*) all have irregular future stems.",
      },
      {
        id: "healthy-living-diet-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Identify positive ingredients vs avoided items in a cultural reading",
        question: "Read this extract about Spain's food heritage: *La dieta mediterránea tradicional incluye aceite de oliva, verduras frescas, legumbres, pescado azul y frutos secos, y evita el exceso de sal y los alimentos grasientos.* According to the text, what characterises this traditional diet?",
        options: [
          "Fresh vegetables, pulses, olive oil, oily fish and nuts, with little excess salt",
          "Processed pastries, energy drinks and frequent snacking between daily meals",
          "Skipping breakfast every morning and eating fast food on most weekends",
          "Relying only on dairy products while avoiding all oily fish and vegetables",
        ],
        answerIndex: 0,
        hints: [
          "Separate what the diet *incluye* ('includes') from what it *evita* ('avoids').",
          "Recall *legumbres* (pulses), *pescado azul* (oily fish) and *frutos secos* (nuts).",
        ],
        explanation:
          "The passage states that the traditional Mediterranean diet includes **olive oil, fresh vegetables, pulses, oily fish and nuts**, while avoiding excess salt and fatty foods. A common comprehension trap is misreading *evita* ('avoids') or confusing *frutos secos* (nuts) with sugary snacks.",
      },
      {
        id: "healthy-living-diet-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Audit four varied advice openers for double-conjugation traps",
        question: "Three of these lifestyle advice sentences are completely accurate, and ONE contains a grammar error. Which sentence contains the error?",
        options: [
          "Vale la pena dar un paseo al aire libre todos los días.",
          "Es mejor beber agua mineral en lugar de bebidas energéticas.",
          "Te aconsejo desayunar bien antes de ir al instituto.",
          "Hay que haces ejercicio físico para fortalecer el corazón.",
        ],
        answerIndex: 3,
        hints: [
          "Check the exact verb form immediately after *vale la pena*, *es mejor*, *te aconsejo* and *hay que*.",
          "Apply 'One Conjugated Boss Per Clause' to spot the verb that was wrongly conjugated.",
        ],
        explanation:
          "**Hay que haces ejercicio físico...** wrongly conjugates *hacer* to *haces* after *hay que* — it MUST be the infinitive **Hay que hacer**. Students often overlook *haces* while wrongly suspecting valid infinitive structures like *vale la pena* or *te aconsejo*.",
      },
      {
        id: "healthy-living-diet-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Match Spanish sport vocabulary and verbs in a weekly timetable",
        question: "Read Marcos's schedule at his local *polideportivo*: *Los lunes hago atletismo con mis amigos, los miércoles juego al pádel y los viernes practico yoga para combatir la ansiedad.* Which sport does Marcos play with a racket?",
        options: [
          "athletics (el atletismo)",
          "padel (el pádel)",
          "yoga (el yoga)",
          "swimming (la natación)",
        ],
        answerIndex: 1,
        hints: [
          "Spot which sport is paired with *jugar al* (used for ball and racket sports).",
          "Recall Spain's fastest-growing racket sport played at municipal *polideportivos*.",
        ],
        explanation:
          "**El pádel** is Spain's hugely popular racket sport (paired with *jugar al pádel*). Confusing *el atletismo* (track and field) or *el yoga* (both individual activities taking *hacer/practicar*) with racket sports is a frequent vocabulary slip.",
      },
      {
        id: "healthy-living-diet-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Contrast Imperfect past habit with Simple Future resolutions",
        question: "Complete this lifestyle transformation accurately: *Antes yo ______ demasiados refrescos, pero a partir de ahora ______ de beberlos y ______ más agua.*",
        options: [
          "bebía / dejaré / beberé",
          "beberé / dejé / bebía",
          "bebía / dejaré / bebí",
          "bebo / dejaba / beberé",
        ],
        answerIndex: 0,
        hints: [
          "*Antes* ('previously / used to') calls for the Imperfect tense (*-ía* for *-er* verbs).",
          "*A partir de ahora* ('from now on') shifts BOTH remaining verbs into the Simple Future (*-é*).",
        ],
        explanation:
          "**Bebía** (Imperfect: 'I used to drink') matches *antes*, while **dejaré** and **beberé** (Simple Future) match *a partir de ahora*. A classic trap is flipping past and future endings or slipping into Preterite *bebí* on the final verb.",
      },
      {
        id: "healthy-living-diet-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Combine irregular Simple Future podré with infinitives",
        question: "Which Spanish sentence accurately translates 'With more rest, I will be able to keep my resolutions and change my lifestyle'?",
        options: [
          "Con más descanso, poderé cumplir mis propósitos y cambiar de estilo de vida.",
          "Con más descanso, podré cumpliendo mis propósitos y cambiar de estilo de vida.",
          "Con más descanso, podré cumplir mis propósitos y cambiar de estilo de vida.",
          "Con más descanso, pude cumplir mis propósitos y cambiar de estilo de vida.",
        ],
        answerIndex: 2,
        hints: [
          "*Poder* drops its *-e-* to form the irregular Simple Future stem *podr-*.",
          "After modal *podré*, keep BOTH following action verbs in the infinitive.",
        ],
        explanation:
          "**Podré cumplir mis propósitos y cambiar de estilo de vida** uses irregular Simple Future **podré** followed by unconjugated infinitives *cumplir* and *cambiar*. Common traps include inventing *poderé*, writing *-ndo* (*cumpliendo*), or slipping into Preterite *pude* ('I managed to').",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Nutrition, Quantities & Lifestyle Advice
  // ===========================================================================
  {
    id: "healthy-living-diet-m4",
    title: "MCQ Paper 4 — Nutrition, Quantities & Lifestyle Advice",
    questions: [
      {
        id: "healthy-living-diet-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Recognise key Mediterranean healthy-snack vocabulary",
        question: "In Spanish nutrition vocabulary, what are *los frutos secos*?",
        options: [
          "sugary sweets and candy",
          "nuts such as almonds and walnuts",
          "fizzy sugary soft drinks",
          "salty fried potato crisps",
        ],
        answerIndex: 1,
        hints: [
          "Literally 'dry fruits' — a protein-rich snack in the Mediterranean diet.",
          "Nutritionists recommend swapping processed pastries for *frutos secos* and natural yoghurt.",
        ],
        explanation:
          "**Los frutos secos** means **nuts** (almonds, walnuts, hazelnuts) — a nutritious Mediterranean snack. Students often confuse them with *las golosinas* (sweets/candy) or assume *secos* means stale fruit.",
      },
      {
        id: "healthy-living-diet-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Match feminine plural adjective agreement across two adjectives",
        question: "Complete the sentence with accurate adjective agreement: *Las verduras frescas son muy ______ y ______.*",
        options: [
          "sano / nutritivo",
          "sanas / nutritivos",
          "sanos / nutritivas",
          "sanas / nutritivas",
        ],
        answerIndex: 3,
        hints: [
          "Check the gender and number of the subject *las verduras frescas*.",
          "Both adjectives linked by *y* must match the subject in gender AND number.",
        ],
        explanation:
          "*Las verduras frescas* is feminine plural, so both adjectives take **-as**: **sanas y nutritivas**. Leaving the second adjective masculine (*nutritivos*) or defaulting to singular (*sano / nutritivo*) are frequent agreement slips.",
      },
      {
        id: "healthy-living-diet-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Agree quantifiers with masculine plural nouns and use singular ser after an infinitive",
        question: "Which sentence accurately translates 'Eating too many fatty foods is harmful to health'?",
        options: [
          "Comer demasiados alimentos grasientos es perjudicial para la salud.",
          "Comer demasiadas alimentos grasientos es perjudicial para la salud.",
          "Comer demasiado alimentos grasientos son perjudicial para la salud.",
          "Comer demasiados alimentos grasientas es perjudiciales para la salud.",
        ],
        answerIndex: 0,
        hints: [
          "*Los alimentos* is masculine plural, so match *demasiado* and *grasiento* to *-os*.",
          "When an infinitive (*Comer...*) is the subject, *ser* and *perjudicial* stay singular.",
        ],
        explanation:
          "**Comer demasiados alimentos grasientos es perjudicial para la salud** agrees masculine plural **demasiados alimentos grasientos** and keeps **es perjudicial** singular to match the infinitive subject *Comer*. Writing *son perjudiciales* or feminine *demasiadas* are classic traps.",
      },
      {
        id: "healthy-living-diet-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Keep -e adjectives invariable for gender and add -s in plural",
        question: "Which sentence uses the adjective *saludable* accurately?",
        options: [
          "La dieta mediterránea es muy saludabla.",
          "Los hábitos diarios son muy saludable.",
          "El pescado azul y las legumbres son saludables.",
          "Las comidas caseras es muy saludables.",
        ],
        answerIndex: 2,
        hints: [
          "Adjectives ending in *-e* (*saludable*) NEVER change to *-a* for feminine nouns.",
          "Check that BOTH the verb (*es / son*) and *saludable(s)* match plural subjects.",
        ],
        explanation:
          "**El pescado azul y las legumbres son saludables** correctly uses plural *son* and plural **saludables**. A frequent student mistake is inventing feminine *saludabla* or forgetting *-s* on plural *saludables*.",
      },
      {
        id: "healthy-living-diet-m4-q05",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-health-advice",
        strategy: "Recognise value-judgement advice openers accurately",
        question: "What does *Es aconsejable hidratarse bien durante el entrenamiento* mean?",
        options: [
          "It is advisable to stay well hydrated during training.",
          "It is forbidden to drink water during training.",
          "You do not have to train whenever you feel thirsty.",
          "It is impossible to keep fit without energy drinks.",
        ],
        answerIndex: 0,
        hints: [
          "Connect *aconsejable* to *un consejo* ('a piece of advice') and *aconsejar* ('to advise').",
          "*Hidratarse* is a transparent cognate for 'to hydrate oneself'.",
        ],
        explanation:
          "**Es aconsejable hidratarse bien durante el entrenamiento** means **it is advisable to stay well hydrated during training**. Students sometimes misread *aconsejable* as a prohibition or confuse *entrenamiento* ('training') with *descanso* ('rest').",
      },
      {
        id: "healthy-living-diet-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Form negative impersonal rules with no se debe + infinitive",
        question: "A Spanish school canteen wants an impersonal rule meaning 'One must not consume excess salt.' Which notice is 100% accurate?",
        options: [
          "No se debe consumes sal en exceso.",
          "No tienes que consumir sal en exceso.",
          "No se debe consumiendo sal en exceso.",
          "No se debe consumir sal en exceso.",
        ],
        answerIndex: 3,
        hints: [
          "Impersonal 'one must not' uses *no se debe* followed straight by an unconjugated infinitive.",
          "Distinguish 'must not' from *no tienes que* ('you don't have to').",
        ],
        explanation:
          "**No se debe consumir sal en exceso** pairs impersonal *no se debe* with the infinitive *consumir*. Common traps include conjugating *consumes*, using *-ndo* (*consumiendo*), or writing *no tienes que* ('you don't have to').",
      },
      {
        id: "healthy-living-diet-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Use para + infinitive to express purpose in advice sentences",
        question: "Complete the sentence accurately: *Deberías comer ingredientes frescos ______ cuidar tu salud.*",
        options: [
          "por",
          "para",
          "de",
          "en",
        ],
        answerIndex: 1,
        hints: [
          "Translate the intended meaning: 'in order to look after your health'.",
          "Which preposition introduces a purpose clause before an infinitive in Spanish?",
        ],
        explanation:
          "**Para** + infinitive expresses purpose ('in order to look after your health'). Choosing **por** instead of **para** before an infinitive is one of the most common Year 9 Spanish exam traps.",
      },
      {
        id: "healthy-living-diet-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Match reflexive -te with personal tienes que + infinitive",
        question: "Which sentence accurately translates 'You have to get up early to have a good breakfast'?",
        options: [
          "Tienes que levantarse temprano para desayunar bien.",
          "Tienes levantarte temprano para desayunar bien.",
          "Tienes que levantarte temprano para desayunar bien.",
          "Tienes que te levantas temprano para desayunar bien.",
        ],
        answerIndex: 2,
        hints: [
          "Keep *que* in *tienes que* and follow it with a reflexive infinitive matching *tú*.",
          "Change *-se* on *levantarse* to *-te*, without conjugating the verb.",
        ],
        explanation:
          "**Tienes que levantarte temprano para desayunar bien** retains *que*, keeps *levantar* in the infinitive, and adapts *-se* to *-te* for *tú*. Dropping *que*, leaving *-se*, or conjugating *te levantas* all break the rule.",
      },
      {
        id: "healthy-living-diet-m4-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Follow te recomiendo directly with an infinitive (no que or de)",
        question: "Which sentence accurately translates 'I recommend that you eat wholemeal bread instead of processed pastries' using an infinitive?",
        options: [
          "Te recomiendo que comer pan integral en lugar de bollería industrial.",
          "Te recomiendo comes pan integral en lugar de bollería industrial.",
          "Te recomiendo de comer pan integral en lugar de bollería industrial.",
          "Te recomiendo comer pan integral en lugar de bollería industrial.",
        ],
        answerIndex: 3,
        hints: [
          "When *te recomiendo* is followed by an infinitive, insert NO extra connecting word.",
          "Remember that adding *que* would force a conjugated subjunctive clause, never an infinitive.",
        ],
        explanation:
          "**Te recomiendo comer pan integral en lugar de bollería industrial** links *te recomiendo* straight to the infinitive *comer*. Inserting *que* (*te recomiendo que comer*) or *de* before an infinitive is a classic grammar trap.",
      },
      {
        id: "healthy-living-diet-m4-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sport-fitness-stress",
        strategy: "Recognise core mental-health and fitness nouns",
        question: "Which Spanish phrase accurately means 'mental wellbeing'?",
        options: [
          "el bienestar mental",
          "el descanso nocturno",
          "el ejercicio físico",
          "el entrenamiento diario",
        ],
        answerIndex: 0,
        hints: [
          "Break the noun down: *bien* ('well') + *estar* ('being').",
          "*El descanso* means 'rest' and *el entrenamiento* means 'training'.",
        ],
        explanation:
          "**El bienestar mental** literally combines *bien* + *estar* ('wellbeing') with *mental*. Confusing *bienestar* with *descanso* ('rest') is a frequent vocabulary mix-up.",
      },
      {
        id: "healthy-living-diet-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Contract a + el → al and keep a la before feminine sports",
        question: "Complete BOTH gaps accurately: *Los domingos juego ______ fútbol con mis primos y mi abuelo juega ______ petanca.*",
        options: [
          "a el / al",
          "al / a la",
          "el / la",
          "al / al",
        ],
        answerIndex: 1,
        hints: [
          "After *jugar*, always include *a* + the sport's definite article (*el* or *la*).",
          "*El fútbol* is masculine (*a + el = al*), whereas *la petanca* is feminine (*a la*).",
        ],
        explanation:
          "**Juego al fútbol** contracts *a + el* into **al**, while **juega a la petanca** uses **a la** for feminine *la petanca*. Writing uncontracted *a el*, omitting *a*, or using *al* before a feminine sport are common errors.",
      },
      {
        id: "healthy-living-diet-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Conjugate reflexive desconectarse in Present yo",
        question: "How do you say 'I switch off from my phone daily at nine o'clock' in Spanish?",
        options: [
          "Me desconecta del móvil a diario a las nueve.",
          "Me desconectarse del móvil a diario a las nueve.",
          "Me desconecto del móvil a diario a las nueve.",
          "Se desconecto del móvil a diario a las nueve.",
        ],
        answerIndex: 2,
        hints: [
          "*Desconectarse* is reflexive: for *yo*, place *me* before the conjugated Present verb.",
          "Replace *-ar* with the *yo* Present ending *-o*.",
        ],
        explanation:
          "**Me desconecto del móvil a diario a las nueve** pairs reflexive **me** with the *yo* Present form **desconecto**. Using 3rd-person *me desconecta* ('it disconnects me'), leaving the infinitive *desconectarse*, or mixing *se* with *-o* are typical reflexive traps.",
      },
      {
        id: "healthy-living-diet-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Decode negative routine expressions with lo suficiente",
        question: "Read Clara's note: *Cuando no descanso lo suficiente, sufro falta de concentración en clase.* What problem does Clara describe?",
        options: [
          "When she does not rest enough, she suffers from a lack of concentration in class.",
          "When she rests too much, she loses all her energy during sports lessons.",
          "When she skips lunch at school, she feels anxious during afternoon exams.",
          "When she plays sport daily, she concentrates much better in every lesson.",
        ],
        answerIndex: 0,
        hints: [
          "Translate *no descanso lo suficiente* ('I do not rest enough').",
          "*Falta de concentración* means 'lack of concentration'.",
        ],
        explanation:
          "Clara states that when she **does not rest enough** (*no descanso lo suficiente*), she experiences **lack of concentration in class** (*falta de concentración*). Misreading *lo suficiente* ('enough') as 'too much' or ignoring *no* is a common reading trap.",
      },
      {
        id: "healthy-living-diet-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Understand the grammatical role of both pronouns in me ayuda a relajarme",
        question: "In the sentence *El deporte **me** ayuda a relajar**me***, why does the pronoun *me* appear twice?",
        options: [
          "Because *el deporte* is a plural noun requiring two matching object pronouns.",
          "Because Spanish always repeats *me* whenever a sentence contains the word *a*.",
          "Because *ayudar* is a reflexive verb that must take *-me* in the Present tense.",
          "Because the first *me* means 'helps me', and *-me* makes *relajarse* reflexive ('relax myself').",
        ],
        answerIndex: 3,
        hints: [
          "Split the sentence into two verbs: *ayudar* ('to help someone') and *relajarse* ('to relax oneself').",
          "Each verb needs its own pronoun: who does sport help, and who relaxes?",
        ],
        explanation:
          "The first **me** is the direct object of *ayuda* ('helps **me**'), while the attached **-me** keeps the reflexive verb *relajarse* matched to *yo* ('relax **myself**'). Assuming *ayudar* itself is reflexive or dropping the second *-me* is a frequent misconception.",
      },
      {
        id: "healthy-living-diet-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-health-resolutions",
        strategy: "Form 3rd-person singular Immediate Future with va a + infinitive",
        question: "Translate into Spanish using the Immediate Future: 'Tomorrow my mum is going to cook home-cooked food.'",
        options: [
          "Mañana mi madre va cocinar comida casera.",
          "Mañana mi madre va a cocinar comida casera.",
          "Mañana mi madre va a cocina comida casera.",
          "Mañana mi madre voy a cocinar comida casera.",
        ],
        answerIndex: 1,
        hints: [
          "Match *ir* to *mi madre* (*ella* → *va*) and NEVER drop the preposition *a*.",
          "Leave *cocinar* in its unconjugated infinitive form.",
        ],
        explanation:
          "**Mañana mi madre va a cocinar comida casera** matches *va* to *mi madre*, includes mandatory **a**, and keeps the infinitive *cocinar*. Dropping *a*, conjugating *cocina*, or using *yo* form *voy* are common pitfalls.",
      },
      {
        id: "healthy-living-diet-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Apply accented -án to regular ellos Simple Future resolutions",
        question: "Complete this resolution in the Simple Future: *El año que viene mis hermanos ______ una vida más sana y ______ menos dulces.*",
        options: [
          "llevaran / comeran",
          "llevan / comen",
          "llevarán / comerán",
          "llevaron / comieron",
        ],
        answerIndex: 2,
        hints: [
          "Match *mis hermanos* (*ellos*) in the Simple Future: full infinitive + *-án*.",
          "Remember the Five Hats rule: *-án* ALWAYS carries a written accent!",
        ],
        explanation:
          "**Llevarán** and **comerán** attach accented **-án** to the full infinitives *llevar* and *comer* for *ellos*. Omitting the accent (*llevaran / comeran*) or slipping into Preterite (*llevaron / comieron*) loses marks.",
      },
      {
        id: "healthy-living-diet-m4-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Use irregular Simple Future stem podr- for tú",
        question: "Complete this encouragement using the Simple Future: *Si duermes ocho horas, mañana ______ concentrarte mucho mejor.*",
        options: [
          "poderás",
          "puedes",
          "podras",
          "podrás",
        ],
        answerIndex: 3,
        hints: [
          "*Poder* shortens to the irregular Simple Future stem *podr-*.",
          "Attach the accented *tú* ending *-ás*.",
        ],
        explanation:
          "**Podrás** (*podr- + -ás*) combines the irregular Simple Future stem of *poder* with the accented *tú* ending. Students commonly write fake regular *poderás*, forget the accent (*podras*), or stay in Present *puedes*.",
      },
      {
        id: "healthy-living-diet-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Contrast irregular Preterite hice with irregular Simple Future haré",
        question: "Match both forms of *hacer* to their time frames: *El trimestre pasado ______ poco deporte, pero el próximo año ______ ciclismo cada sábado.*",
        options: [
          "haré / hice",
          "hice / haré",
          "hago / haceré",
          "hice / haceré",
        ],
        answerIndex: 1,
        hints: [
          "*El trimestre pasado* ('last term') requires Preterite *yo* of *hacer* (*hice*).",
          "*El próximo año* ('next year') requires irregular Simple Future *yo* (*har-* + *-é*).",
        ],
        explanation:
          "**Hice** (Preterite: 'I did') pairs with *el trimestre pasado*, and **haré** (irregular Simple Future: 'I will do') pairs with *el próximo año*. Swapping the tenses or writing non-existent *haceré* are frequent errors.",
      },
      {
        id: "healthy-living-diet-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Read a teen diet log checking frequency adverbs accurately",
        question: "Read Lucía's diet log: *Normalmente me alimento bien: tomo cereales integrales con yogur para desayunar, como legumbres dos veces a la semana y rara vez como hamburguesas.* Which statement is TRUE about Lucía?",
        options: [
          "She eats wholegrain cereal with yoghurt for breakfast and rarely eats burgers.",
          "She skips breakfast most days and eats burgers twice a week.",
          "She eats pulses every single day and refuses to eat dairy products.",
          "She leads a very sedentary life and drinks sugary drinks daily.",
        ],
        answerIndex: 0,
        hints: [
          "Check *para desayunar* ('for breakfast') and *rara vez* ('rarely').",
          "Keep *dos veces a la semana* linked to *legumbres*, NOT *hamburguesas*!",
        ],
        explanation:
          "Lucía eats wholegrain cereal with yoghurt for breakfast (*cereales integrales con yogur*), pulses twice a week, and **rarely eats burgers** (*rara vez como hamburguesas*). Misreading *rara vez* as 'often' or swapping the frequency phrases is a classic reading trap.",
      },
      {
        id: "healthy-living-diet-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Combine Immediate Future voy a with dejar de + infinitive",
        question: "Which sentence accurately translates 'From now on I am going to give up snacking between meals'?",
        options: [
          "A partir de ahora voy dejar de picar entre horas.",
          "A partir de ahora voy a dejar de picando entre horas.",
          "A partir de ahora voy a dejar de picar entre horas.",
          "A partir de ahora voy a dejar picar entre horas.",
        ],
        answerIndex: 2,
        hints: [
          "Check BOTH tiny prepositions: *voy **a** dejar* AND *dejar **de** picar*.",
          "After Spanish prepositions like *de*, always use an infinitive, never *-ndo*.",
        ],
        explanation:
          "**Voy a dejar de picar entre horas** keeps both mandatory prepositions (**a** and **de**) and follows *de* with the infinitive **picar**. Dropping *a* or *de*, or translating English 'snacking' as *-ndo* (*picando*), are top exam mistakes.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Wellbeing Routines, Sport & Screen Balance
  // ===========================================================================
  {
    id: "healthy-living-diet-m5",
    title: "MCQ Paper 5 — Wellbeing Routines, Sport & Screen Balance",
    questions: [
      {
        id: "healthy-living-diet-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Break compound Spanish health nouns into familiar roots",
        question: "What does the Spanish noun *el sobrepeso* mean in a health article?",
        options: [
          "lack of sleep",
          "mental stress",
          "being overweight",
          "excess energy",
        ],
        answerIndex: 2,
        hints: [
          "Split the compound noun into *sobre* ('over') + *peso* ('weight').",
          "It is often linked in health texts to *la vida sedentaria* and *comida basura*.",
        ],
        explanation:
          "**El sobrepeso** (*sobre* + *peso*) means **being overweight**. Students sometimes mistake it for *el cansancio* (tiredness) or *el estrés* (stress) when skimming health articles.",
      },
      {
        id: "healthy-living-diet-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sport-fitness-stress",
        strategy: "Match fitness nouns accurately in gym contexts",
        question: "Which Spanish phrase accurately translates 'a daily workout at the gym'?",
        options: [
          "un entrenamiento diario en el gimnasio",
          "un descanso nocturno en el gimnasio",
          "una dieta equilibrada en el gimnasio",
          "un paseo tranquilo en el gimnasio",
        ],
        answerIndex: 0,
        hints: [
          "Look for the noun linked to the verb *entrenar* ('to train').",
          "*Descanso* means 'rest' and *paseo* means 'walk/stroll'.",
        ],
        explanation:
          "**Un entrenamiento diario en el gimnasio** translates 'a daily workout/training session at the gym'. Confusing *entrenamiento* with *descanso* ('rest') or *paseo* ('walk') is a frequent vocabulary slip.",
      },
      {
        id: "healthy-living-diet-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Contrast feminine fruta with masculine azúcar after mucho/a",
        question: "Complete BOTH gaps accurately: *Este yogur natural tiene ______ fruta y no contiene ______ azúcar.*",
        options: [
          "mucho / mucha",
          "muchas / muchos",
          "mucha / mucha",
          "mucha / mucho",
        ],
        answerIndex: 3,
        hints: [
          "Check the singular gender of each noun: *la fruta* vs *el azúcar*.",
          "Remember that *el azúcar* is masculine singular, unlike *la grasa* and *la sal*!",
        ],
        explanation:
          "Feminine *la fruta* takes **mucha fruta**, while masculine *el azúcar* takes **mucho azúcar**. Feminine *mucha azúcar* is heard in some regions, but *azúcar* is normally masculine and exams expect **mucho azúcar**.",
      },
      {
        id: "healthy-living-diet-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Track contrasts introduced by mientras que in a nutrition comparison",
        question: "Read the nutritionist's comparison: *El pan integral aporta fibra y energía duradera, mientras que la bollería industrial tiene demasiada grasa y poco valor nutritivo.* Why does the nutritionist favour wholemeal bread?",
        options: [
          "Because it contains far more fat and sugar than processed pastries.",
          "Because it supplies fibre and lasting energy with better nutritional value.",
          "Because it removes any need to drink mineral water during the day.",
          "Because it is much faster to buy than fresh fruit and vegetables.",
        ],
        answerIndex: 1,
        hints: [
          "Check which qualities come BEFORE *mientras que* ('whereas').",
          "Translate *aporta fibra y energía duradera* ('provides fibre and lasting energy').",
        ],
        explanation:
          "The nutritionist favours *el pan integral* (wholemeal bread) because it **supplies fibre and lasting energy**, whereas *la bollería industrial* has too much fat and low nutritional value. Misreading *mientras que* and reversing the two foods is a common reading trap.",
      },
      {
        id: "healthy-living-diet-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Match malsano/a to the gender of hábito vs costumbre",
        question: "Complete the sentence accurately: *Saltarse el desayuno es un hábito ______ y beber bebidas energéticas es una costumbre ______.*",
        options: [
          "malsana / malsano",
          "malsanos / malsanas",
          "malsano / malsana",
          "malsano / malsano",
        ],
        answerIndex: 2,
        hints: [
          "Use the indefinite articles as clues: *un hábito* (masc. sing.) vs *una costumbre* (fem. sing.).",
          "Make *malsano/malsana* agree with each singular noun.",
        ],
        explanation:
          "Masculine singular *un hábito* requires **malsano**, whereas feminine singular *una costumbre* requires **malsana**. Leaving the second adjective masculine (*malsano*) ignores the feminine article *una*.",
      },
      {
        id: "healthy-living-diet-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-health-advice",
        strategy: "Follow es mejor directly with an unconjugated infinitive",
        question: "Which sentence accurately translates 'It is better to cook with fresh ingredients'?",
        options: [
          "Es mejor cocinas con ingredientes frescos.",
          "Es mejor cocinar con ingredientes frescos.",
          "Es mejor de cocinar con ingredientes frescos.",
          "Es mejor cocinando con ingredientes frescos.",
        ],
        answerIndex: 1,
        hints: [
          "Just like *es importante* and *es imprescindible*, *es mejor* takes an infinitive directly.",
          "Do not insert *de*, do not conjugate, and do not use *-ndo*.",
        ],
        explanation:
          "**Es mejor cocinar con ingredientes frescos** connects *es mejor* straight to the infinitive **cocinar**. Adding *de* (*es mejor de cocinar*), conjugating *cocinas*, or using gerund *cocinando* are common errors.",
      },
      {
        id: "healthy-living-diet-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Match reflexive infinitives to impersonal se debe vs personal deberías",
        question: "Complete the dialogue accurately: *—¿Qué se debe hacer para estar sano? —Hay que ______ bien y tú deberías ______ cada día.*",
        options: [
          "alimentarse / ejercitarte",
          "alimentarte / ejercitarse",
          "alimentar / ejercitar",
          "se alimenta / te ejercitas",
        ],
        answerIndex: 0,
        hints: [
          "Impersonal *hay que* ('one must') keeps *-se* attached to the infinitive.",
          "Personal *tú deberías* ('you should') adapts *-se* to *-te* while keeping the verb in the infinitive.",
        ],
        explanation:
          "Impersonal *hay que* pairs with **alimentarse** (*-se*), while personal *tú deberías* switches the reflexive pronoun to *-te* (**ejercitarte**). Reversing *-se* and *-te* or conjugating the verbs are top exam traps.",
      },
      {
        id: "healthy-living-diet-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Choose discourse markers accurately for adding vs contrasting points",
        question: "Which connective best links these two supporting health tips? *Hay que comer cinco raciones de fruta y verdura. ______, es imprescindible beber mucha agua.*",
        options: [
          "Sin embargo",
          "En lugar de",
          "Aunque",
          "Además",
        ],
        answerIndex: 3,
        hints: [
          "Does the second sentence contradict the first tip, or add another positive tip?",
          "Look for the Spanish connective meaning 'moreover / furthermore'.",
        ],
        explanation:
          "**Además** ('moreover / furthermore') builds smoothly on the first healthy habit by adding a second positive tip. Picking *Sin embargo* ('however') or *Aunque* ('although') mistakenly signals a contrast where none exists.",
      },
      {
        id: "healthy-living-diet-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Match deberías vs deberían to plural subjects in advice",
        question: "Translate accurately: 'Young people should not spend five hours in front of the screen.'",
        options: [
          "Los jóvenes no deberías pasar cinco horas delante de la pantalla.",
          "Los jóvenes no deberían pasar cinco horas delante de la pantalla.",
          "Los jóvenes no deberían pasan cinco horas delante de la pantalla.",
          "Los jóvenes no tienen que pasar cinco horas delante de la pantalla.",
        ],
        answerIndex: 1,
        hints: [
          "*Los jóvenes* is 3rd-person plural (*ellos*), so match *deber* in the Conditional (*-ían*).",
          "Keep *pasar* in the infinitive and avoid *no tienen que* ('do not have to').",
        ],
        explanation:
          "**Los jóvenes no deberían pasar cinco horas delante de la pantalla** matches 3rd-person plural **deberían** to *los jóvenes* and follows it with infinitive *pasar*. Using *tú* form *deberías*, conjugating *pasan*, or confusing *no tienen que* with 'should not' are classic pitfalls.",
      },
      {
        id: "healthy-living-diet-m5-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Distinguish no tienes que from prohibition and decode vale la pena",
        question: "Read the coach's note to an injured player: *Hoy no tienes que venir al entrenamiento; vale la pena descansar en casa para recuperarte.* What is the coach telling the player?",
        options: [
          "You are banned from training all season and must give up sport.",
          "You must train twice as hard today so you do not lose fitness.",
          "You do not have to come to training today; it is worth resting at home to recover.",
          "You should skip sleep tonight and watch videos of the match instead.",
        ],
        answerIndex: 2,
        hints: [
          "Translate *no tienes que* accurately: 'you don't have to' (absence of obligation).",
          "*Vale la pena* + infinitive means 'it is worth doing'.",
        ],
        explanation:
          "**No tienes que venir** means 'you do not have to come', and **vale la pena descansar** means 'it is worth resting' to recover. Misreading *no tienes que* as a strict ban ('you must not') is one of the trickiest modal traps.",
      },
      {
        id: "healthy-living-diet-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Use hacer for individual sports and al mes for monthly frequency",
        question: "How do you say 'I do cycling outdoors twice a month' in natural Spanish?",
        options: [
          "Juego al ciclismo al aire libre dos veces en el mes.",
          "Hago el ciclismo al aire libre dos vez al mes.",
          "Hago ciclismo al aire libre dos veces en un mes.",
          "Hago ciclismo al aire libre dos veces al mes.",
        ],
        answerIndex: 3,
        hints: [
          "Cycling (*ciclismo*) is an individual sport, so use *hacer* with NO article.",
          "Spanish frequency phrases use plural *veces* + *al mes* (never *en el mes*).",
        ],
        explanation:
          "**Hago ciclismo al aire libre dos veces al mes** pairs *hacer* (no article) with individual sport *ciclismo* and uses **dos veces al mes**. Writing *juego al ciclismo*, singular *vez*, or *en el mes* are common exam errors.",
      },
      {
        id: "healthy-living-diet-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Apply the Present boot rule to reflexive acostarse (nosotros vs él)",
        question: "Complete BOTH gaps accurately: *Mis hermanos y yo ______ a las diez entre semana, pero mi padre ______ a medianoche.*",
        options: [
          "nos acostamos / se acuesta",
          "nos acuestamos / se acuesta",
          "nos acostamos / se acosta",
          "se acostamos / se acuesta",
        ],
        answerIndex: 0,
        hints: [
          "*Acostarse* is a boot stem-changer (*o → ue*): does *nosotros* sit inside or outside the boot?",
          "Match the reflexive pronouns: *mis hermanos y yo* → *nos*; *mi padre* → *se*.",
        ],
        explanation:
          "Because *nosotros* sits OUTSIDE the boot, it keeps its *-o-* (**nos acostamos**), whereas *él* sits INSIDE the boot and shifts *o → ue* (**se acuesta**). Writing *nos acuestamos* or dropping the shift in *se acosta* are classic boot-verb errors.",
      },
      {
        id: "healthy-living-diet-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Apply the Present boot rule to reflexive sentirse (nosotros vs ella)",
        question: "Complete BOTH gaps accurately: *Cuando entrenamos al aire libre, nosotros ______ genial, y mi hermana también ______ con mucha energía.*",
        options: [
          "nos sientimos / se siente",
          "nos sentimos / se sente",
          "nos sentimos / se siente",
          "me siento / se siente",
        ],
        answerIndex: 2,
        hints: [
          "In *sentirse* (*e → ie*), remember that *nosotros* NEVER stem-changes.",
          "Apply the *e → ie* shift inside the boot for *mi hermana* (*ella*).",
        ],
        explanation:
          "**Nos sentimos** keeps its original *-e-* outside the boot for *nosotros*, while **se siente** applies *e → ie* for *ella*. Students frequently invent *nos sientimos* or forget the stem change in *se sente*.",
      },
      {
        id: "healthy-living-diet-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Track antes vs ahora contrasts and frequency adverbs in a reading text",
        question: "Read Mateo's interview: *Antes casi nunca hacía ejercicio y siempre estaba cansado. Ahora practico natación a menudo porque fortalece el corazón y me ayuda a dormir de maravilla.* How has Mateo's routine changed?",
        options: [
          "He used to swim often, yet now he almost never exercises and feels exhausted.",
          "He almost never exercised before, yet now he swims often to strengthen his heart and sleep well.",
          "He still refuses to swim because he believes swimming causes tiredness and anxiety.",
          "He swims only once a year and avoids every other type of physical exercise.",
        ],
        answerIndex: 1,
        hints: [
          "Contrast *Antes casi nunca...* ('Previously almost never...') with *Ahora... a menudo* ('Now... often').",
          "Translate *fortalece el corazón* ('strengthens the heart').",
        ],
        explanation:
          "Mateo explains that **before he almost never exercised** (*antes casi nunca hacía ejercicio*), whereas **now he swims often** because it strengthens his heart and helps him sleep wonderfully. Mixing up *antes* and *ahora* or misreading *casi nunca* as 'almost always' is a frequent trap.",
      },
      {
        id: "healthy-living-diet-m5-q15",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-health-resolutions",
        strategy: "Form 3rd-person plural Immediate Future with dejar de + infinitive",
        question: "Which sentence accurately translates 'Next month my friends are going to give up sugary fizzy drinks'?",
        options: [
          "El mes que viene mis amigos van dejar de beber refrescos azucarados.",
          "El mes que viene mis amigos vamos a dejar de beber refrescos azucarados.",
          "El mes que viene mis amigos van a dejar de bebiendo refrescos azucarados.",
          "El mes que viene mis amigos van a dejar de beber refrescos azucarados.",
        ],
        answerIndex: 3,
        hints: [
          "Match *ir* to *mis amigos* (*ellos* → *van*) and keep mandatory *a*.",
          "Follow *dejar de* with the infinitive *beber*, never *-ndo*.",
        ],
        explanation:
          "**Mis amigos van a dejar de beber refrescos azucarados** uses *van a* for *ellos* and follows *dejar de* with the infinitive *beber*. Dropping *a*, choosing *vamos*, or writing *bebiendo* after *de* are common exam slips.",
      },
      {
        id: "healthy-living-diet-m5-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Apply irregular stem tendr- and unaccented -emos in nosotros Simple Future",
        question: "Complete this class health pledge in the Simple Future: *Si dormimos ocho horas, nosotros ______ más energía y ______ mejor en clase.*",
        options: [
          "tendremos / trabajaremos",
          "tendrémos / trabajarémos",
          "teneremos / trabajaremos",
          "tuvimos / trabajamos",
        ],
        answerIndex: 0,
        hints: [
          "*Tener* uses the irregular Simple Future stem *tendr-*.",
          "Apply 'Five Hats, One Bare Head': *nosotros* (*-emos*) takes NO written accent!",
        ],
        explanation:
          "**Tendremos** (irregular stem *tendr-*) and **trabajaremos** (regular infinitive + *-emos*) both leave *nosotros* unaccented. Adding accents (*tendrémos / trabajarémos*), inventing *teneremos*, or using Preterite *tuvimos* are classic errors.",
      },
      {
        id: "healthy-living-diet-m5-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Conjugate irregular Simple Future saldr- for ellos",
        question: "Complete this family wellness plan in the Simple Future: *El verano que viene mis padres ______ a dar un paseo todas las tardes para despejar la mente.*",
        options: [
          "saliran",
          "saldrán",
          "salieron",
          "saldrá",
        ],
        answerIndex: 1,
        hints: [
          "*Salir* replaces *-i-* with *-d-* in its irregular Simple Future stem (*saldr-*).",
          "Match *mis padres* (*ellos*) with the accented *-án* ending.",
        ],
        explanation:
          "**Saldrán** combines the irregular stem **saldr-** with the accented *ellos* Simple Future ending **-án** to match *mis padres*. Writing fake regular *saliran*, singular *saldrá*, or Preterite *salieron* loses marks.",
      },
      {
        id: "healthy-living-diet-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Conjugate vosotros Simple Future with irregular har- and accented -éis",
        question: "A Spanish PE teacher tells her class (*vosotros*): 'Next term you all will do more athletics and will sleep better.' Which translation is 100% accurate?",
        options: [
          "El próximo trimestre haceréis más atletismo y dormiréis mejor.",
          "El próximo trimestre hareis más atletismo y dormireis mejor.",
          "El próximo trimestre haréis más atletismo y duermiréis mejor.",
          "El próximo trimestre haréis más atletismo y dormiréis mejor.",
        ],
        answerIndex: 3,
        hints: [
          "*Hacer* uses irregular stem *har-*, while *dormir* stays completely regular (no stem change!).",
          "Remember that *vosotros* (*-éis*) ALWAYS wears a written accent on *é*.",
        ],
        explanation:
          "**Haréis** (*har- + -éis*) and **dormiréis** (*dormir + -éis*) apply the irregular stem for *hacer*, keep *dormir* regular, and carry the mandatory accent on *-éis*. Writing *haceréis*, omitting accents (*hareis*), or stem-changing *duermiréis* are frequent pitfalls.",
      },
      {
        id: "healthy-living-diet-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Master the overarching rules of the Spanish Simple Future tense",
        question: "Which grammatical statement about forming the Spanish Simple Future is completely TRUE?",
        options: [
          "Only *-ar* verbs keep the full infinitive, while *-er* and *-ir* verbs drop their last two letters.",
          "All six Simple Future endings carry a written accent, including *nosotros* (*-émos*).",
          "All verb groups share the same six endings (*-é, -ás, -á, -emos, -éis, -án*), with no accent on *-emos*.",
          "Boot stem-changing verbs like *dormir* and *acostarse* change *o → ue* in the Simple Future.",
        ],
        answerIndex: 2,
        hints: [
          "Recall 'Five Hats, One Bare Head' and how *comeré, beberé, dormiré* are built.",
          "Test whether *dormir* becomes *duermiré* or stays *dormiré* in Simple Future.",
        ],
        explanation:
          "Because the Simple Future evolved from attaching *haber* to the infinitive, **all three verb groups (*-ar, -er, -ir*) share the exact same six endings**, with written accents on five persons and **NO accent on *-emos***. Assuming *-émos* takes an accent or stem-changing *dormir* are classic misconceptions.",
      },
      {
        id: "healthy-living-diet-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Proofread adverb demasiado, feminine agua and plural raciones together",
        question: "Only ONE of these four diet sentences has ZERO spelling or agreement mistakes. Which one is it?",
        options: [
          "Esta salsa es demasiado salada, así que prefiero beber mucha agua y comer cinco raciones de fruta.",
          "Esta salsa es demasiada salada, así que prefiero beber mucha agua y comer cinco raciones de fruta.",
          "Esta salsa es demasiado salada, así que prefiero beber mucho agua y comer cinco raciones de fruta.",
          "Esta salsa es demasiado salada, así que prefiero beber mucha agua y comer cinco raciónes de fruta.",
        ],
        answerIndex: 0,
        hints: [
          "Check three notorious traps: adverb *demasiado* before an adjective, gender of *agua*, and plural spelling of *raciones*.",
          "Before an adjective (*salada*), *demasiado* stays unchanged, while plural *-iones* drops its accent.",
        ],
        explanation:
          "**Esta salsa es demasiado salada, así que prefiero beber mucha agua y comer cinco raciones de fruta** gets all three traps right: invariable adverb **demasiado salada**, feminine **mucha agua**, and unaccented plural **cinco raciones**. Changing *demasiado* to *demasiada* before an adjective or keeping the accent on *raciónes* are classic exam errors.",
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Future Pledges, Authentic Reading & Exam Mastery
  // ===========================================================================
  {
    id: "healthy-living-diet-m6",
    title: "MCQ Paper 6 — Future Pledges, Authentic Reading & Exam Mastery",
    questions: [
      {
        id: "healthy-living-diet-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Keep the accent on singular ración and omit the article after de",
        question: "Translate accurately into Spanish: 'a portion of oily fish'.",
        options: [
          "una racion del pescado azul",
          "un ración de pescado azul",
          "una raciones de pescado azul",
          "una ración de pescado azul",
        ],
        answerIndex: 3,
        hints: [
          "Unlike plural *raciones*, singular *ración* keeps its written accent on *ó* and is feminine (*una*).",
          "After *ración de*, omit *el* before *pescado azul*.",
        ],
        explanation:
          "**Una ración de pescado azul** keeps the accent on singular feminine **una ración** and omits the article after *de*. Students often drop the accent in the singular (confusing it with plural *raciones*) or add *del*.",
      },
      {
        id: "healthy-living-diet-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "giving-health-advice",
        strategy: "Build purpose clauses accurately with para + infinitive",
        question: "Which Spanish phrase accurately translates 'in order to look after your health'?",
        options: [
          "por cuidar tu salud",
          "para cuidar tu salud",
          "para cuidas tu salud",
          "de cuidar tu salud",
        ],
        answerIndex: 1,
        hints: [
          "Expressing purpose ('in order to') always uses *para*, never *por*.",
          "Follow *para* directly with an unconjugated infinitive.",
        ],
        explanation:
          "**Para cuidar tu salud** pairs **para** ('in order to') with the infinitive **cuidar**. Using *por* instead of *para* or conjugating *cuidas* after a preposition are classic Year 9 slips.",
      },
      {
        id: "healthy-living-diet-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Compare past unhealthy breakfast habits with healthy current swaps",
        question: "Read Javier's message: *Antes siempre me saltaba el desayuno y a media mañana picaba bollería industrial. Ahora desayuno tostadas de pan integral con fruta y llego con energía hasta el almuerzo.* What changed in Javier's morning routine?",
        options: [
          "He started skipping breakfast so he could eat pastries at mid-morning.",
          "He now drinks energy drinks instead of eating lunch at school.",
          "He swapped skipping breakfast and snacking on pastries for wholemeal toast and fruit.",
          "He stopped eating fruit because wholemeal toast supplied enough vitamins.",
        ],
        answerIndex: 2,
        hints: [
          "Contrast *Antes siempre me saltaba...* ('Previously I always skipped...') with *Ahora desayuno...* ('Now I have for breakfast...').",
          "Translate *pan integral* ('wholemeal bread') and *bollería industrial* ('processed pastries').",
        ],
        explanation:
          "Javier used to skip breakfast and snack on processed pastries (*picaba bollería industrial*), whereas now he eats **wholemeal toast with fruit** and stays energetic until lunch. Reversing *antes* and *ahora* or misreading *saltarse* is a common trap.",
      },
      {
        id: "healthy-living-diet-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Agree mucho/a/os/as accurately with agua and ingredientes",
        question: "Complete BOTH gaps accurately: *En casa siempre bebemos ______ agua mineral y cocinamos con ______ ingredientes frescos.*",
        options: [
          "mucha / muchos",
          "mucho / muchos",
          "mucha / muchas",
          "muchos / muchos",
        ],
        answerIndex: 0,
        hints: [
          "Remember that *agua* is feminine singular even though we say *el agua*.",
          "Check the gender of *los ingredientes frescos* (notice *frescos*!).",
        ],
        explanation:
          "Feminine *agua* takes **mucha agua mineral**, and masculine plural *ingredientes frescos* takes **muchos ingredientes frescos**. Writing *mucho agua* or feminine *muchas ingredientes* are frequent agreement traps.",
      },
      {
        id: "healthy-living-diet-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Keep -se after impersonal no hay que and switch to -te after no deberías",
        question: "Complete BOTH gaps accurately: *Para rendir bien en los exámenes, no hay que ______ tarde y tú no deberías ______ el desayuno.*",
        options: [
          "acostarte / saltarse",
          "acostarse / saltarse",
          "acuestas / saltas",
          "acostarse / saltarte",
        ],
        answerIndex: 3,
        hints: [
          "Impersonal *no hay que* ('one must not') keeps *-se* attached to the infinitive.",
          "Personal *tú no deberías* ('you should not') switches *-se* to *-te* on the infinitive.",
        ],
        explanation:
          "Impersonal *no hay que* takes **acostarse** (*-se*), while personal *tú no deberías* adapts the reflexive pronoun to *tú* (**saltarte**). Swapping *-se* and *-te* or conjugating *acuestas / saltas* breaks the advice rule.",
      },
      {
        id: "healthy-living-diet-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Extract all three recommendations from a doctor's written reply",
        question: "Read Dr Morales's reply: *Si sufres estrés, es aconsejable dar un paseo diario, deberías apagar las pantallas una hora antes de dormir y no se debe consumir cafeína por la tarde.* Which set of advice does Dr Morales give?",
        options: [
          "Take a daily walk, switch off screens an hour before sleep, and avoid afternoon caffeine.",
          "Skip dinner, go running at midnight, and drink energy drinks in the afternoon.",
          "Use your phone in bed to relax and sleep only five hours before exams.",
          "Eat processed pastries after walking and avoid drinking mineral water at night.",
        ],
        answerIndex: 0,
        hints: [
          "Translate *dar un paseo diario*, *apagar las pantallas* and *no se debe consumir cafeína*.",
          "Check the negative *no se debe* carefully so you do not flip its meaning.",
        ],
        explanation:
          "Dr Morales advises taking a **daily walk** (*dar un paseo diario*), **switching off screens** (*apagar las pantallas*) an hour before bed, and **not consuming caffeine in the afternoon**. Misreading *apagar* ('turn off') or overlooking *no se debe* are frequent comprehension traps.",
      },
      {
        id: "healthy-living-diet-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Distinguish contrast (sin embargo) from consequence (por lo tanto)",
        question: "Choose the connective that makes logical sense here: *Muchos adolescentes saben que las bebidas energéticas son perjudiciales; ______, las beben antes de estudiar.*",
        options: [
          "por lo tanto",
          "en lugar de",
          "sin embargo",
          "además",
        ],
        answerIndex: 2,
        hints: [
          "Compare the two ideas: knowing energy drinks are harmful vs STILL drinking them.",
          "Does that relationship show a logical consequence ('therefore') or a surprising contrast ('however')?",
        ],
        explanation:
          "**Sin embargo** ('however') accurately marks the contradiction between knowing energy drinks are harmful and drinking them anyway. Picking *por lo tanto* ('therefore') or *además* ('moreover') breaks the logic of the argument.",
      },
      {
        id: "healthy-living-diet-m6-q08",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "sport-fitness-stress",
        strategy: "Use plural veces and masculine al día in daily frequency phrases",
        question: "How do you say 'I drink water eight times a day' in accurate Spanish?",
        options: [
          "Bebo agua ocho veces en el día.",
          "Bebo agua ocho veces al día.",
          "Bebo agua ocho vez al día.",
          "Bebo agua ocho veces a la día.",
        ],
        answerIndex: 1,
        hints: [
          "Pluralise *una vez* → *veces* (*z → c* + *-es*).",
          "Remember that *el día* is masculine despite ending in *-a*, so *a + el* contracts to *al*!",
        ],
        explanation:
          "**Ocho veces al día** uses plural **veces** and contracts *a + el* into **al día** because *el día* is masculine. Writing *en el día*, singular *vez*, or feminine *a la día* are classic frequency traps.",
      },
      {
        id: "healthy-living-diet-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Keep mandatory a after ayudar and match 3rd-person singular to an infinitive subject",
        question: "Translate accurately: 'Switching off from your phone helps you to sleep better.'",
        options: [
          "Desconectarse del móvil te ayuda a dormir mejor.",
          "Desconectarse del móvil te ayuda dormir mejor.",
          "Desconectarse del móvil te ayudas a dormir mejor.",
          "Desconectarse del móvil te ayuda de dormir mejor.",
        ],
        answerIndex: 0,
        hints: [
          "*Ayudar* ALWAYS requires the preposition **a** before a following infinitive.",
          "The subject is *Desconectarse del móvil* ('switching off' = singular *it*), NOT *tú*!",
        ],
        explanation:
          "**Desconectarse del móvil te ayuda a dormir mejor** uses 3rd-person singular **ayuda** (matching singular subject *Desconectarse*) plus mandatory **a** before *dormir*. Dropping *a*, writing *de*, or conjugating *ayudas* to match *te* are frequent mistakes.",
      },
      {
        id: "healthy-living-diet-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Match reflexive pronouns and verb endings to 3rd-person singular",
        question: "Complete the sentence accurately: *Después de entrenar en el polideportivo, mi hermana ______ escuchando música tranquila.*",
        options: [
          "relaja",
          "me relajo",
          "se relajar",
          "se relaja",
        ],
        answerIndex: 3,
        hints: [
          "*Relajarse* ('to relax oneself') is reflexive, so match the pronoun to *mi hermana* (*ella* → *se*).",
          "Conjugate *-ar* in 3rd-person singular Present (*-a*).",
        ],
        explanation:
          "**Se relaja** pairs 3rd-person reflexive **se** with conjugated Present **relaja** for *mi hermana*. Omitting *se*, using *yo* form *me relajo*, or leaving the infinitive *se relajar* are common reflexive slips.",
      },
      {
        id: "healthy-living-diet-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Apply the Preterite o→u sandal shift ONLY in 3rd person of dormir",
        question: "Complete BOTH gaps in the Preterite: *Anoche yo ______ ocho horas, pero mi hermano solo ______ cinco horas.*",
        options: [
          "durmí / durmió",
          "dormí / dormió",
          "dormí / durmió",
          "duermo / durmió",
        ],
        answerIndex: 2,
        hints: [
          "In the Preterite of *dormir*, the *o → u* sandal shift ONLY affects 3rd-person singular (*él/ella*) and plural (*ellos*).",
          "Keep the original *-o-* in the *yo* Preterite form (*dormí*).",
        ],
        explanation:
          "**Dormí** (*yo*, no stem change) contrasts with **durmió** (*él*, *o → u* sandal shift). Over-applying the shift to *yo* (*durmí*) or omitting it in *él* (*dormió*) are classic Preterite traps.",
      },
      {
        id: "healthy-living-diet-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Interpret percentages and routine contrasts in a Spanish school survey",
        question: "Read the survey result: *En una encuesta escolar, el 65% de los alumnos hace ejercicio regularmente, pero casi la mitad admite que se acuesta después de las once porque usa el móvil en la cama.* Which statement accurately reflects the survey?",
        options: [
          "Almost half of the students refuse to take part in any regular exercise.",
          "Most students exercise regularly, yet nearly half go to bed past eleven due to phone use in bed.",
          "Sixty-five percent of students switch off their mobile phones before eleven every night.",
          "Every student in the survey sleeps at least eleven hours every single school night.",
        ],
        answerIndex: 1,
        hints: [
          "Match 65% (*la mayoría* = most) to *hace ejercicio regularmente*.",
          "Translate *casi la mitad* ('almost half') and *se acuesta después de las once* ('goes to bed after eleven').",
        ],
        explanation:
          "The survey reports that 65% (most students) **exercise regularly**, whereas **nearly half (*casi la mitad*) go to bed after eleven because they use their phone in bed**. Mixing up the two statistics or misreading *después de las once* as '11 hours of sleep' is a typical exam trap.",
      },
      {
        id: "healthy-living-diet-m6-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Combine reflexive te with irregular Simple Future pondrás",
        question: "Complete this encouraging message to a friend in the Simple Future: *Si entrenas tres veces a la semana, pronto ______ en forma.*",
        options: [
          "te ponerás",
          "se pondrás",
          "te pondras",
          "te pondrás",
        ],
        answerIndex: 3,
        hints: [
          "*Ponerse en forma* uses reflexive *te* for *tú* and irregular Simple Future stem *pondr-*.",
          "Attach the accented *tú* Simple Future ending *-ás*.",
        ],
        explanation:
          "**Te pondrás** matches *tú* reflexive **te** with irregular stem **pondr-** and accented **-ás**. Writing *te ponerás*, leaving *se*, or dropping the written accent (*te pondras*) are frequent mistakes.",
      },
      {
        id: "healthy-living-diet-m6-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Ask future-plan questions accurately with ¿Vas a + infinitive?",
        question: "How do you ask a friend 'Are you going to change your lifestyle next term?' using the Immediate Future?",
        options: [
          "¿Vas cambiar de estilo de vida el próximo trimestre?",
          "¿Vas a cambias de estilo de vida el próximo trimestre?",
          "¿Vas a cambiar de estilo de vida el próximo trimestre?",
          "¿Voy a cambiar de estilo de vida el próximo trimestre?",
        ],
        answerIndex: 2,
        hints: [
          "Address a friend (*tú*) with *vas*, keep mandatory **a**, and leave *cambiar* in the infinitive.",
          "Check that you are asking 'Are you going to...?' (*¿Vas a...?*), not 'Am I going to...?' (*¿Voy a...?*).",
        ],
        explanation:
          "**¿Vas a cambiar de estilo de vida el próximo trimestre?** combines *tú* form **vas**, mandatory **a**, and infinitive **cambiar**. Dropping *a*, conjugating *cambias*, or using *voy* are common question-forming errors.",
      },
      {
        id: "healthy-living-diet-m6-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Contrast 3rd-person Preterite hizo with Simple Future hará",
        question: "Complete BOTH gaps accurately: *El mes pasado Elena no ______ natación, pero a partir de mañana ______ ejercicio cada día.*",
        options: [
          "hizo / hará",
          "hacía / hacerá",
          "hice / hará",
          "hizo / haré",
        ],
        answerIndex: 0,
        hints: [
          "Match BOTH verbs to 3rd-person singular *Elena* (*ella*), not *yo*!",
          "Preterite *ella* of *hacer* shifts *c → z* (*hizo*); Simple Future uses irregular *har-* + *-á*.",
        ],
        explanation:
          "**Hizo** (*ella* Preterite of *hacer*) matches *el mes pasado*, while **hará** (*ella* Simple Future: *har- + -á*) matches *a partir de mañana*. Slipping into *yo* forms (*hice / haré*) or inventing *hacerá* are classic traps.",
      },
      {
        id: "healthy-living-diet-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Combine dejar de + infinitive with irregular podré + reflexive infinitive",
        question: "Which Spanish sentence accurately translates 'Next year I will give up eating fast food so that I will be able to feel better'?",
        options: [
          "El año que viene dejaré de comiendo comida rápida y así poderé sentirme mejor.",
          "El año que viene dejaré de comer comida rápida y así podré sentirme mejor.",
          "El año que viene dejaré comer comida rápida y así podré me siento mejor.",
          "El año que viene dejé de comer comida rápida y así podré sentirme mejor.",
        ],
        answerIndex: 1,
        hints: [
          "Check *dejaré de* + infinitive (never *-ndo* and never dropping *de*).",
          "Check irregular Simple Future *podré* + reflexive infinitive *sentirme*.",
        ],
        explanation:
          "**Dejaré de comer comida rápida y así podré sentirme mejor** keeps *de* + infinitive *comer* and irregular Simple Future **podré** + infinitive *sentirme*. Writing *comiendo*, *poderé*, Preterite *dejé*, or conjugated *me siento* after *podré* are all exam traps.",
      },
      {
        id: "healthy-living-diet-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Distinguish nutrient roles before vs after exercise in an authentic FAQ",
        question: "Read the sports clinic FAQ: *Para los deportistas jóvenes, los hidratos de carbono del pan integral dan energía antes de entrenar, mientras que las proteínas del pescado azul o las legumbres ayudan a recuperar los músculos después.* What role do wholemeal carbohydrates play?",
        options: [
          "They provide energy before training, whereas proteins aid muscle recovery afterwards.",
          "They are only useful after training to replace mineral water and calcium.",
          "They should be avoided before sport because they cause tiredness and anxiety.",
          "They come exclusively from oily fish and dairy products rather than bread.",
        ],
        answerIndex: 0,
        hints: [
          "Locate *los hidratos de carbono del pan integral* and check whether they act *antes* ('before') or *después* ('after').",
          "Separate the role of *hidratos de carbono* from the role of *proteínas* after *mientras que*.",
        ],
        explanation:
          "The FAQ explains that **carbohydrates (*hidratos de carbono*) from wholemeal bread provide energy before training**, whereas proteins from oily fish or pulses help muscles recover afterwards. Swapping *antes* and *después* is a frequent comprehension trap.",
      },
      {
        id: "healthy-living-diet-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Audit four complex advice sentences for gender, reflexives and infinitives",
        question: "Only ONE of these four top-band advice sentences is 100% accurate. Which one is it?",
        options: [
          "Hay que beber mucho agua en lugar de refrescos para cuidar tu salud.",
          "Deberías acostarse antes de las diez para descansar lo suficiente.",
          "Es imprescindible desayunar bien en lugar de picar golosinas para tener energía.",
          "No se debe saltas el desayuno porque provoca falta de concentración.",
        ],
        answerIndex: 2,
        hints: [
          "Scan each sentence for a classic exam trap: feminine *agua*, personal reflexive *-te*, or conjugated verb after *no se debe*.",
          "Verify that *es imprescindible*, *en lugar de* and *para* are ALL followed by infinitives.",
        ],
        explanation:
          "**Es imprescindible desayunar bien en lugar de picar golosinas para tener energía** uses infinitives cleanly after *es imprescindible*, *en lugar de* and *para* with zero errors. The tempting distractors hide classic traps: *mucho agua* (needs *mucha*), *deberías acostarse* (needs *acostarte*), and *no se debe saltas* (needs infinitive *saltar*).",
      },
      {
        id: "healthy-living-diet-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "sport-fitness-stress",
        strategy: "Compare weekly Spanish wellness targets with actual logged totals",
        question: "Read Sara's weekly wellness diary:\n- *Meta semanal: caminar 30 minutos al día (210 minutos a la semana) y limitar el móvil a 60 minutos diarios.*\n- *Esta semana: caminó 30 minutos de lunes a sábado pero descansó el domingo; usó el móvil 90 minutos cada día de la semana.*\n\nWhich conclusion is TRUE about Sara's week?",
        options: [
          "She hit both her weekly walking target and her daily phone limit.",
          "She walked 210 minutes in total and stayed under her daily phone limit.",
          "She exceeded her walking target by 30 minutes and met her phone limit.",
          "She missed her walking target by 30 minutes and exceeded her daily phone limit by 30 minutes.",
        ],
        answerIndex: 3,
        hints: [
          "Count walking days from *lunes a sábado* (6 days × 30 min = 180 min) and compare with 210 min.",
          "Compare her actual daily phone use (90 min) with her daily limit (60 min).",
        ],
        explanation:
          "Sara walked 6 × 30 = 180 minutes vs her 210-minute target (**30 minutes short**), and used her phone for 90 minutes daily vs her 60-minute limit (**30 minutes over**). Miscounting *lunes a sábado* as 7 days or overlooking *descansó el domingo* is a classic reading trap.",
      },
      {
        id: "healthy-living-diet-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Distinguish regular vs irregular Simple Future verbs inside a four-tense blog",
        question: "Read Diego's health blog: *De pequeño siempre comía bollería y el verano pasado bebí demasiados refrescos. Ahora llevo una vida equilibrada y el próximo año saldré a correr con mi club y comeremos platos caseros en familia.* Which verb is an **irregular Simple Future** form?",
        options: [
          "comeremos (we will eat)",
          "saldré (I will go out)",
          "bebí (I drank)",
          "llevo (I lead)",
        ],
        answerIndex: 1,
        hints: [
          "First isolate the two verbs paired with *el próximo año* ('next year').",
          "Check which of those two future verbs changes its stem instead of keeping the full infinitive.",
        ],
        explanation:
          "**Saldré** (*salir* → irregular stem **saldr-** + *-é*) is the **irregular Simple Future** verb. Students often pick *comeremos* (which is a completely **regular** Simple Future verb) or confuse Preterite *bebí* with a future form.",
      },
    ],
  },
];
