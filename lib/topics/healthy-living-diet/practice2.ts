import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Balanced Diet, Advice & Daily Wellbeing
  // ===========================================================================
  {
    id: "healthy-living-diet-p3",
    title: "Written Paper 3 — Balanced Diet, Advice & Daily Wellbeing",
    questions: [
      {
        id: "healthy-living-diet-p3-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "balanced-diet-habits",
        strategy: "Agree mucho/a and demasiado/a with feminine nouns agua and grasa",
        question:
          "Translate these two short sentences accurately into Spanish:\n1. 'I drink lots of water every day.'\n2. 'Fast food contains too much fat.'",
        marks: 2,
        modelAnswer:
          "1. Bebo mucha agua todos los días. 2. La comida rápida contiene demasiada grasa.",
        markScheme: [
          {
            point: "Present *bebo* + feminine **mucha agua** + daily time phrase (*todos los días / a diario*)",
            keywords: ["mucha agua"],
          },
          {
            point: "Fast food (*comida rápida / comida basura*) + feminine **demasiada grasa**",
            keywords: ["demasiada grasa"],
          },
        ],
        hints: [
          "Check the true gender of *agua* and *grasa* — both are feminine singular!",
          "Use *todos los días* (accent on *í*) or *a diario* for 'every day'.",
        ],
        commonError:
          "Writing masculine *mucho agua* or *demasiado grasa* instead of feminine **mucha agua** and **demasiada grasa**.",
      },
      {
        id: "healthy-living-diet-p3-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "giving-health-advice",
        strategy: "Keep infinitives after advice openers and switch -se to -te after deberías",
        question:
          "Rewrite these two grammatically flawed Spanish advice sentences accurately, correcting the verb form and reflexive pronoun:\n1. *Se debe comes fruta.*\n2. *Deberias acostarse temprano.*",
        marks: 2,
        modelAnswer:
          "1. Se debe comer fruta. 2. Deberías acostarte temprano.",
        markScheme: [
          {
            point: "Impersonal *se debe* followed directly by unconjugated infinitive **comer**",
            keywords: ["se debe comer"],
          },
          {
            point: "Personal *deberías* (with accent on *í*) + *tú* reflexive infinitive **acostarte** (or *te deberías acostar*)",
            keywords: ["deberias acostarte", "te deberias acostar"],
          },
        ],
        hints: [
          "Apply 'One Conjugated Boss Per Clause' after *se debe* — never conjugate the second verb.",
          "Personal *deberías* needs a written accent on *í* AND changes reflexive *-se* to *-te*.",
        ],
        commonError:
          "Leaving *comes* conjugated after *se debe*, forgetting the written accent on *deberías*, or keeping *-se* in *deberías acostarse*.",
      },
      {
        id: "healthy-living-diet-p3-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Combine Mediterranean food vocabulary with exact nutrients and foods to avoid",
        question:
          "Write 3 short sentences in Spanish explaining why Spain's traditional Mediterranean diet is healthy. Include:\n1. Two traditional nutritious foods (e.g. oily fish, pulses, nuts, wholemeal bread or olive oil)\n2. At least one specific nutrient they provide (*vitamins, proteins, fibre* or *calcium*)\n3. One unhealthy processed food or excess substance to avoid",
        marks: 3,
        modelAnswer:
          "La dieta mediterránea es muy saludable porque incluye pescado azul, legumbres y frutos secos. Estos alimentos frescos aportan proteínas, fibra y vitaminas esenciales. Además, permite evitar la bollería industrial y el exceso de sal.",
        markScheme: [
          {
            point: "Traditional Mediterranean foods (*pescado azul / legumbres / frutos secos / pan integral / aceite de oliva / verduras*)",
            keywords: ["pescado azul", "legumbres", "frutos secos", "pan integral", "aceite de oliva", "verduras"],
          },
          {
            point: "Specific nutrient (*proteínas / fibra / vitaminas / calcio / hidratos de carbono*)",
            keywords: ["proteinas", "fibra", "vitaminas", "calcio", "hidratos de carbono"],
          },
          {
            point: "Unhealthy processed food or excess avoided (*evitar / bollería industrial / comida basura / refrescos / exceso de sal / grasa / azúcar*)",
            keywords: ["bolleria", "comida basura", "comida rapida", "refrescos", "exceso de sal", "grasa", "azucar", "golosinas"],
          },
        ],
        hints: [
          "Recall key Mediterranean items: *el pescado azul*, *las legumbres*, *los frutos secos*, *el aceite de oliva*.",
          "Explain *why* they are nutritious using specific nouns like *proteínas*, *fibra* or *vitaminas*.",
          "Contrast with something to avoid using *evitar* + *la bollería industrial* or *el exceso de sal*.",
        ],
        commonError:
          "Listing only vague words like *es buena* without naming authentic Mediterranean foods or specific nutrients.",
      },
      {
        id: "healthy-living-diet-p3-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Select exact modal meanings across hay que, no tienes que and no deberías",
        question:
          "Translate these three rules for a school sports poster into accurate Spanish, matching each modal meaning carefully:\n1. 'One must stay well hydrated before doing exercise.' (impersonal necessity)\n2. 'You do not have to train every day.' (absence of obligation)\n3. 'You should not drink energy drinks.' (polite personal advice against)",
        marks: 3,
        modelAnswer:
          "1. Hay que hidratarse bien antes de hacer ejercicio. 2. No tienes que entrenar todos los días. 3. No deberías beber bebidas energéticas.",
        markScheme: [
          {
            point: "Impersonal necessity *hay que* (or *se debe*) + reflexive infinitive *hidratarse*",
            keywords: ["hay que hidratarse", "se debe hidratar", "hay que beber"],
          },
          {
            point: "Absence of obligation using **no tienes que** + infinitive *entrenar*",
            keywords: ["no tienes que"],
          },
          {
            point: "Personal advice against using **no deberías** + infinitive + *bebidas energéticas*",
            keywords: ["no deberias"],
          },
        ],
        hints: [
          "Keep reflexive *-se* after impersonal *hay que* (*hidratarse*).",
          "Distinguish 'you don't have to' (*no tienes que*) from 'you should not' (*no deberías*).",
          "Keep EVERY verb immediately after each modal phrase in the infinitive!",
        ],
        commonError:
          "Using *no tienes que* to translate 'you should not', or conjugating the verb after *hay que* or *no deberías*.",
      },
      {
        id: "healthy-living-diet-p3-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Contrast jugar al / a la (ball sports) with hacer (individual sports) plus frequency",
        question:
          "Write a 30–45 word Spanish reply to a pen pal asking what sports you do to keep fit. Include:\n1. One ball or racket sport using the accurate verb and preposition\n2. One individual sport or running activity using its accurate verb\n3. At least one Spanish frequency expression",
        marks: 3,
        modelAnswer:
          "Para mantenerme en forma, juego al baloncesto con mis amigos dos veces a la semana. Además, hago ciclismo los domingos y a menudo salgo a correr por el parque. Practicar deporte regularmente me da mucha energía.",
        markScheme: [
          {
            point: "Ball/racket sport with *jugar al / a la* (*juego al fútbol / tenis / baloncesto / pádel / a la petanca*)",
            keywords: ["juego al", "juego a la", "jugamos al"],
          },
          {
            point: "Individual sport with *hacer* or *salir a correr* (*hago natación / ciclismo / atletismo / yoga / salgo a correr*)",
            keywords: ["hago natacion", "hago ciclismo", "hago atletismo", "hago yoga", "salgo a correr", "practico natacion"],
          },
          {
            point: "Accurate Spanish frequency expression (*veces a la semana / todos los días / a diario / a menudo / regularmente / de vez en cuando*)",
            keywords: ["veces a la semana", "todos los dias", "a diario", "a menudo", "regularmente", "de vez en cuando"],
          },
        ],
        hints: [
          "Use *juego al* (+ masculine ball sport like *fútbol, tenis, baloncesto, pádel*).",
          "Use *hago* (no article!) for *natación, ciclismo, atletismo, yoga*, or *salgo a correr*.",
          "Check frequency prepositions: *dos veces **a la** semana*, NOT *en la semana*.",
        ],
        commonError:
          "Writing *juego natación* instead of *hago natación*, dropping *al* after *jugar*, or writing *en la semana* instead of **a la semana**.",
      },
      {
        id: "healthy-living-diet-p3-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Use reflexive routine verbs and stem-changers accurately to describe sleep hygiene",
        question:
          "Describe a healthy school weekday evening in Spanish (40–55 words) from dinner to bedtime. Include:\n1. One healthy evening meal or relaxing outdoor walk\n2. When you switch off from your phone or screens (using a reflexive verb)\n3. What time you go to bed (using a stem-changing reflexive verb)\n4. How you feel the next morning",
        marks: 4,
        modelAnswer:
          "Entre semana ceno comida casera con verduras frescas y después doy un paseo tranquilo con mi familia. A las nueve y media me desconecto del móvil y dejo las pantallas en el salón. Normalmente me acuesto a las diez para dormir ocho horas, así que por la mañana me siento genial y con mucha energía.",
        markScheme: [
          {
            point: "Healthy evening meal or walk (*comida casera / verduras / pescado / fruta / paseo*)",
            keywords: ["comida casera", "verduras", "pescado", "paseo", "ensalada", "fruta"],
          },
          {
            point: "Switching off from screens/phone (*me desconecto / apago el móvil / pantallas / pantalla*)",
            keywords: ["me desconecto", "pantalla", "pantallas", "movil"],
          },
          {
            point: "Stem-changing bedtime reflexive (*me acuesto*)",
            keywords: ["me acuesto"],
          },
          {
            point: "Next-morning wellbeing using *me siento* or *energía* (*me siento / energía / descansado / genial*)",
            keywords: ["me siento", "energia", "descansado", "descansada", "genial"],
          },
        ],
        hints: [
          "Include reflexive *me* before every routine verb: *me desconecto*, *me acuesto*, *me siento*.",
          "Apply both boot stem changes accurately: *acostarse* (*o → ue*) and *sentirse* (*e → ie*).",
          "Add *para dormir ocho horas* to justify your bedtime.",
        ],
        commonError:
          "Omitting reflexive *me* (*acuesto* instead of **me acuesto**) or forgetting the stem changes (*me acosto / me sento*).",
      },
      {
        id: "healthy-living-diet-p3-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Combine regular and irregular Simple Future yo pledges with dejaré de",
        question:
          "Write 4 short Spanish pledges (one per bullet) for a personal New Term health card using the **Simple Future** (*yo*):\n1. One diet or hydration pledge (regular verb)\n2. One exercise pledge using irregular *hacer*\n3. One active pledge using irregular *salir* or *ponerse en forma*\n4. One unhealthy habit you will give up (*to give up + infinitive*)",
        marks: 4,
        modelAnswer:
          "1. Beberé dos litros de agua mineral y comeré cinco raciones de fruta todos los días. 2. Haré ejercicio físico cuatro veces a la semana en el polideportivo. 3. Saldré a correr todas las mañanas y me pondré en forma antes del verano. 4. Dejaré de picar golosinas entre horas.",
        markScheme: [
          {
            point: "Regular *yo* Simple Future diet/hydration pledge (*comeré / beberé / desayunaré / cocinaré / llevaré / dormiré*)",
            keywords: ["comere", "bebere", "desayunare", "cocinare", "llevare", "dormire"],
          },
          {
            point: "Irregular Simple Future of *hacer* (**haré**)",
            keywords: ["hare"],
          },
          {
            point: "Irregular Simple Future of *salir* (**saldré**) or *ponerse* (**me pondré**)",
            keywords: ["saldre", "me pondre"],
          },
          {
            point: "Giving up an unhealthy habit with **dejaré de** + infinitive",
            keywords: ["dejare de"],
          },
        ],
        hints: [
          "Attach accented *-é* onto the full infinitive for regular verbs (*beberé, comeré*).",
          "Use the irregular H-T-P-S-P stems: *haré*, *saldré*, *me pondré*.",
          "Follow *dejaré de* with an unconjugated infinitive (*picar, comer, beber*), never *-ndo*.",
        ],
        commonError:
          "Writing non-existent regular forms (*haceré, saliré, poneré*), omitting accents on *-é*, or writing *dejaré de picando*.",
      },
      {
        id: "healthy-living-diet-p3-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Master raciones, feminine agua/grasa/sal and invariable adverb demasiado in one translation",
        question:
          "Translate these two challenging sentences accurately into Spanish, checking every accent and gender agreement carefully:\n1. 'I eat five portions of fruit and drink lots of water every day.'\n2. 'That hamburger is too greasy because it contains too much fat and too much salt.'",
        marks: 4,
        modelAnswer:
          "1. Como cinco raciones de fruta y bebo mucha agua todos los días. 2. Esa hamburguesa es demasiado grasienta porque contiene demasiada grasa y demasiada sal.",
        markScheme: [
          {
            point: "Unaccented plural **cinco raciones** (omitting *la* after *de*)",
            keywords: ["cinco raciones"],
          },
          {
            point: "Feminine agreement **mucha agua**",
            keywords: ["mucha agua"],
          },
          {
            point: "Invariable adverb **demasiado grasienta** before an adjective",
            keywords: ["demasiado grasienta"],
          },
          {
            point: "Feminine noun agreement **demasiada grasa** and **demasiada sal**",
            keywords: ["demasiada grasa", "demasiada sal"],
          },
        ],
        hints: [
          "Plural *cinco raciones* drops the accent that singular *ración* carries.",
          "Before adjective *grasienta*, *demasiado* is an adverb and NEVER changes to *-a*!",
          "Before feminine nouns *agua*, *grasa* and *sal*, *mucho/demasiado* MUST agree as *-a*.",
        ],
        commonError:
          "Writing *demasiada grasienta* (wrongly agreeing adverb *demasiado* with an adjective) or *mucho agua / demasiado sal*.",
      },
      {
        id: "healthy-living-diet-p3-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Write an empathetic Spanish advice email rotating across three distinct advice frames",
        question:
          "Write a 55–75 word Spanish email to your cousin who stays indoors on screens all weekend, drinks sugary fizzy drinks, and suffers from tiredness and poor concentration at school. Include:\n1. An empathetic opening mentioning their tiredness, stress or poor focus\n2. One impersonal advice rule (*one should / one must*) about outdoor exercise\n3. One negative personal tip (*you should not*) about sugary drinks or junk food\n4. One value-judgement opener (*it is essential / advisable / worth*) + infinitive\n5. A purpose clause (*in order to...*) explaining the wellbeing payoff",
        marks: 5,
        modelAnswer:
          "Hola primo, siento mucho que sufras cansancio y falta de concentración en clase. Para cambiar tu rutina, hay que salir al aire libre y dar un paseo cada tarde. Además, no deberías beber tantos refrescos azucarados delante de la pantalla. Es imprescindible desconectarse del móvil antes de cenar y dormir ocho horas para despejar la mente y tener más energía.",
        markScheme: [
          {
            point: "Acknowledges tiredness, stress, sedentary habits or lack of concentration (*cansancio / concentración / estrés / sedentaria / pantalla*)",
            keywords: ["cansancio", "concentracion", "estres", "sedentaria", "pantalla", "falta de sueno"],
          },
          {
            point: "Impersonal advice structure + infinitive (*hay que / se debe / no se debe / no hay que*)",
            keywords: ["hay que", "se debe", "no se debe", "no hay que"],
          },
          {
            point: "Negative personal advice with **no deberías** + infinitive",
            keywords: ["no deberias"],
          },
          {
            point: "Value-judgement opener (*es imprescindible / es importante / es aconsejable / es necesario / es mejor / vale la pena*)",
            keywords: ["es imprescindible", "es importante", "es aconsejable", "es necesario", "es mejor", "vale la pena"],
          },
          {
            point: "Purpose clause with *para* + infinitive explaining the benefit (*para despejar / para reducir / para tener / para estar / para mejorar / para dormir / para cuidar*)",
            keywords: ["para despejar", "para reducir", "para tener", "para estar", "para mejorar", "para dormir", "para cuidar", "para concentrarte"],
          },
        ],
        hints: [
          "Cycle across three distinct frames: e.g. *hay que*, *no deberías*, and *es imprescindible*.",
          "Check every verb directly after an advice opener — keep it in the infinitive!",
          "Close with *para* + infinitive (*para despejar la mente / para reducir el estrés*).",
        ],
        commonError:
          "Repeating *tienes que* instead of varying advice structures, or using *por* instead of **para** in the purpose clause.",
      },
      {
        id: "healthy-living-diet-p3-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Showcase nosotros across Preterite, Present, Immediate Future and unaccented Simple Future",
        question:
          "Write a 65–85 word Spanish blog post as a school sports-team captain (*nosotros*) describing your squad's health makeover. Include:\n1. One bad habit your team had last month (Preterite)\n2. One positive routine your team follows now (Present *nosotros*)\n3. One near-term plan for this week (Immediate Future *vamos a*)\n4. Two *nosotros* Simple Future pledges (at least one irregular: *we will do / have / be able / go out / get fit*)\n5. One linking connective (*however / therefore / moreover*)",
        marks: 5,
        modelAnswer:
          "El mes pasado comimos demasiada comida rápida y no hicimos suficiente entrenamiento físico. Sin embargo, ahora entrenamos tres veces a la semana y bebemos mucha agua mineral. Esta semana vamos a cocinar platos caseros con legumbres y pescado azul. Además, esta temporada haremos ejercicio todos los días, tendremos más energía y nos pondremos en forma para jugar mejor. Por lo tanto, podremos ganar más partidos y disfrutar mucho más del deporte juntos.",
        markScheme: [
          {
            point: "Past team habit in Preterite (*comimos / bebimos / hicimos / dormimos / nos acostamos / llevamos / comió*)",
            keywords: ["comimos", "bebimos", "hicimos", "dormimos", "nos acostamos", "llevamos", "pasamos", "comio"],
          },
          {
            point: "Current *nosotros* Present routine (*entrenamos / bebemos / comemos / jugamos / hacemos / salimos / llevamos*)",
            keywords: ["entrenamos", "bebemos", "comemos", "jugamos", "hacemos", "salimos", "practicamos", "cuidamos"],
          },
          {
            point: "Near-term plan with **vamos a** + infinitive",
            keywords: ["vamos a"],
          },
          {
            point: "Irregular *nosotros* Simple Future pledge (**haremos / tendremos / podremos / saldremos / nos pondremos** — NO accent!)",
            keywords: ["haremos", "tendremos", "podremos", "saldremos", "pondremos"],
          },
          {
            point: "Discourse connective (*sin embargo / por lo tanto / además*)",
            keywords: ["sin embargo", "por lo tanto", "ademas"],
          },
        ],
        hints: [
          "Open with *El mes pasado...* + Preterite (*comimos, no hicimos*) before pivoting with *Sin embargo, ahora...*.",
          "Use *Esta semana vamos a...* for the Immediate Future plan.",
          "Remember 'Five Hats, One Bare Head': *nosotros* Simple Future (*haremos, tendremos, pondremos*) carries NO written accent!",
        ],
        commonError:
          "Putting a written accent onto *nosotros* Simple Future (*harémos, tendrémos*) or forgetting *a* after *vamos*.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Lifestyle Contrasts, Wellbeing & Future Pledges
  // ===========================================================================
  {
    id: "healthy-living-diet-p4",
    title: "Written Paper 4 — Lifestyle Contrasts, Wellbeing & Future Pledges",
    questions: [
      {
        id: "healthy-living-diet-p4-q01",
        kind: "written",
        difficulty: "warmup",
        guideRef: "sport-fitness-stress",
        strategy: "Use singular verbs with infinitive subjects and mandatory a after ayudar",
        question:
          "Translate these two wellbeing sentences accurately into Spanish:\n1. 'Swimming gives me energy and strengthens the heart.'\n2. 'Walking outdoors helps me to clear my mind.'",
        marks: 2,
        modelAnswer:
          "1. La natación me da energía y fortalece el corazón. 2. Caminar al aire libre me ayuda a despejar la mente.",
        markScheme: [
          {
            point: "Swimming + *me da energía* and/or *fortalece el corazón*",
            keywords: ["me da energia", "fortalece el corazon"],
          },
          {
            point: "Mandatory preposition **a** in *me ayuda a despejar la mente*",
            keywords: ["me ayuda a despejar", "ayuda a despejar la mente"],
          },
        ],
        hints: [
          "Check the written accents on *la natación*, *la energía* and *el corazón*.",
          "Never drop the tiny preposition **a** between *me ayuda* and *despejar la mente*!",
        ],
        commonError:
          "Omitting mandatory **a** after *ayudar* (*me ayuda despejar*) or dropping written accents on *energía* and *corazón*.",
      },
      {
        id: "healthy-living-diet-p4-q02",
        kind: "written",
        difficulty: "warmup",
        guideRef: "future-health-resolutions",
        strategy: "Conjugate irregular Simple Future stems tendr- and podr- for 3rd-person subjects",
        question:
          "Translate these two predictions into Spanish using the **Simple Future**:\n1. 'Next term my sister will have more energy.'\n2. 'My friends will be able to sleep eight hours every night.'",
        marks: 2,
        modelAnswer:
          "1. El próximo trimestre mi hermana tendrá más energía. 2. Mis amigos podrán dormir ocho horas todas las noches.",
        markScheme: [
          {
            point: "Irregular 3rd-person singular Simple Future **tendrá** (with accent on *á*)",
            keywords: ["tendra"],
          },
          {
            point: "Irregular 3rd-person plural Simple Future **podrán** + infinitive *dormir* (with accent on *á*)",
            keywords: ["podran"],
          },
        ],
        hints: [
          "*Tener* uses irregular stem *tendr-* (*ella* → *-á*); *poder* uses irregular stem *podr-* (*ellos* → *-án*).",
          "Both *-á* and *-án* wear written accents in the Simple Future, and *dormir* stays in the infinitive!",
        ],
        commonError:
          "Inventing fake regular forms (*tenerá, poderán*) or forgetting the mandatory written accents on *-á* and *-án*.",
      },
      {
        id: "healthy-living-diet-p4-q03",
        kind: "written",
        difficulty: "core",
        guideRef: "balanced-diet-habits",
        strategy: "Use en lugar de to build crisp healthy-versus-unhealthy diet swaps",
        question:
          "Write 3 comparative sentences in Spanish recommending smart school-day food swaps using **en lugar de** ('instead of'). Include:\n1. One healthy drink swap\n2. One healthy snack or meal swap\n3. One clear nutritional justification (*sugar, fat, salt, vitamins, fibre* or *protein*)",
        marks: 3,
        modelAnswer:
          "En el colegio bebo agua mineral en lugar de refrescos azucarados. Para merendar como frutos secos y fruta en lugar de golosinas y bollería industrial. Prefiero el pan integral en lugar de patatas fritas porque aporta mucha fibra y tiene menos grasa.",
        markScheme: [
          {
            point: "Uses **en lugar de** accurately to pair two nouns",
            keywords: ["en lugar de"],
          },
          {
            point: "Healthy drink and/or food choice (*agua / fruta / frutos secos / pan integral / yogur / verdura / pescado / legumbres*)",
            keywords: ["agua", "fruta", "frutos secos", "pan integral", "yogur", "verdura", "pescado", "legumbres"],
          },
          {
            point: "Nutritional justification (*fibra / vitaminas / proteínas / calcio / grasa / azúcar / sal / nutritivo*)",
            keywords: ["fibra", "vitaminas", "proteinas", "calcio", "grasa", "azucar", "sal", "nutritivo", "nutritiva"],
          },
        ],
        hints: [
          "Place the healthy option BEFORE *en lugar de* and the unhealthy option right AFTER it.",
          "Include specific items such as *agua mineral*, *frutos secos*, *pan integral* or *fruta*.",
          "Justify at least one swap with *porque tiene / aporta...* + a specific nutrient.",
        ],
        commonError:
          "Using *sin embargo* ('however') between two nouns instead of **en lugar de** ('instead of'), or giving swaps with no nutrition reason.",
      },
      {
        id: "healthy-living-diet-p4-q04",
        kind: "written",
        difficulty: "core",
        guideRef: "giving-health-advice",
        strategy: "Rotate smoothly across impersonal, value-judgement and direct recommendation frames",
        question:
          "Draft 3 short Spanish tips for a school welcome leaflet titled *Cómo cuidar tu salud en el instituto*. Use **three different** advice frames:\n1. One impersonal rule (*one must / one should*)\n2. One value-judgement opener (*it is advisable / essential / better / worth*)\n3. One direct personal recommendation (*I recommend / I advise you / you should*)\nFollow every opener directly with an infinitive.",
        marks: 3,
        modelAnswer:
          "1. Hay que desayunar bien todos los días antes de llegar a clase. 2. Es aconsejable beber mucha agua y comer fruta en el recreo. 3. Te recomiendo hacer deporte al aire libre para reducir el estrés.",
        markScheme: [
          {
            point: "Impersonal rule + infinitive (*hay que / se debe / no se debe / no hay que*)",
            keywords: ["hay que", "se debe", "no se debe", "no hay que"],
          },
          {
            point: "Value-judgement opener + infinitive (*es aconsejable / es imprescindible / es importante / es necesario / es mejor / vale la pena*)",
            keywords: ["es aconsejable", "es imprescindible", "es importante", "es necesario", "es mejor", "vale la pena"],
          },
          {
            point: "Direct personal recommendation + infinitive (*te recomiendo / te aconsejo / deberías / no deberías*)",
            keywords: ["te recomiendo", "te aconsejo", "deberias", "no deberias"],
          },
        ],
        hints: [
          "Connect *es aconsejable / imprescindible / mejor* and *te recomiendo / te aconsejo* straight to an infinitive with NO *de* or *que*.",
          "Never repeat the same advice opener twice across the three tips.",
          "Check feminine *mucha agua* and the accent on *el estrés*.",
        ],
        commonError:
          "Inserting *que* or *de* directly before an infinitive (*te recomiendo que hacer* or *es aconsejable de beber*).",
      },
      {
        id: "healthy-living-diet-p4-q05",
        kind: "written",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Contrast 1st-person and 3rd-person frequency routines including reflexive verbs",
        question:
          "Write 35–50 words in Spanish comparing your active routine with a sibling's or friend's more sedentary routine. Include:\n1. Two different frequency adverbs from your frequency scale\n2. One contrast between sport/outdoor activity and screen time\n3. At least one accurate 3rd-person Present reflexive verb (*goes to bed / gets up / relaxes / switches off*)",
        marks: 3,
        modelAnswer:
          "Yo juego al tenis tres veces a la semana y a menudo doy un paseo al aire libre. Sin embargo, mi hermano rara vez hace ejercicio y pasa demasiado tiempo delante de la pantalla. Además, él se acuesta muy tarde y nunca se desconecta del móvil.",
        markScheme: [
          {
            point: "Clear frequency expressions (*veces a la semana / todos los días / a diario / a menudo / regularmente / de vez en cuando / rara vez / casi nunca / nunca*)",
            keywords: ["veces a la semana", "todos los dias", "a diario", "a menudo", "regularmente", "de vez en cuando", "rara vez", "casi nunca", "nunca"],
          },
          {
            point: "Contrast between sport and screen/sedentary habits (*pantalla / móvil / sedentaria* vs *deporte / tenis / natación / fútbol / paseo / ejercicio*)",
            keywords: ["pantalla", "pantallas", "movil", "sedentaria"],
          },
          {
            point: "Accurate 3rd-person Present reflexive verb (*se acuesta / se levanta / se relaja / se siente / se desconecta*)",
            keywords: ["se acuesta", "se levanta", "se relaja", "se siente", "se desconecta"],
          },
        ],
        hints: [
          "Contrast two ends of the frequency scale, e.g. *tres veces a la semana / a menudo* vs *rara vez / casi nunca*.",
          "Switch the reflexive pronoun from *me* (for *yo*) to **se** for *mi hermano / mi amigo*.",
          "Remember masculine *demasiado tiempo* and verb *pasar* (not *gastar*) for spending time!",
        ],
        commonError:
          "Keeping *me* when writing about a friend (*mi hermano me acuesta*), or forgetting the *o → ue* stem change in **se acuesta**.",
      },
      {
        id: "healthy-living-diet-p4-q06",
        kind: "written",
        difficulty: "core",
        guideRef: "future-health-resolutions",
        strategy: "Combine reflexive Immediate Future and irregular nosotros Simple Future in a dialogue",
        question:
          "Translate this short dialogue between two friends into accurate Spanish, using Immediate Future for the first speaker and Simple Future for the second:\n- Speaker A: 'This weekend I am going to go to bed early and I am going to avoid fast food.'\n- Speaker B: 'Great! Next month we will cook home-cooked food and we will be able to feel much better.'",
        marks: 4,
        modelAnswer:
          "—Este fin de semana voy a acostarme temprano y voy a evitar la comida rápida. —¡Genial! El mes que viene cocinaremos comida casera y podremos sentirnos mucho mejor.",
        markScheme: [
          {
            point: "Immediate Future reflexive bedtime (**voy a acostarme** or **me voy a acostar**)",
            keywords: ["voy a acostarme", "me voy a acostar"],
          },
          {
            point: "Immediate Future avoiding fast food (**voy a evitar** + *comida rápida / comida basura*)",
            keywords: ["voy a evitar", "comida rapida", "comida basura"],
          },
          {
            point: "Unaccented *nosotros* Simple Future cooking (*cocinaremos / prepararemos / haremos* + *comida casera*)",
            keywords: ["cocinaremos", "prepararemos", "comida casera"],
          },
          {
            point: "Irregular unaccented *nosotros* Simple Future **podremos** + reflexive *sentirnos*",
            keywords: ["podremos"],
          },
        ],
        hints: [
          "Never drop mandatory **a** in *voy a acostarme* (or *me voy a acostar*) and *voy a evitar*.",
          "In *nosotros* Simple Future, attach *-emos* with NO written accent (*cocinaremos, podremos*).",
          "Adapt reflexive *sentirse* to *nosotros*: *podremos **sentirnos***.",
        ],
        commonError:
          "Dropping *a* after *voy*, writing *poderemos* or *podrémos* instead of **podremos**, or leaving *sentirse* instead of *sentirnos*.",
      },
      {
        id: "healthy-living-diet-p4-q07",
        kind: "written",
        difficulty: "core",
        guideRef: "sport-fitness-stress",
        strategy: "Contrast 1st-person dormí with 3rd-person sandal Preterite durmió / durmieron",
        question:
          "Write a 45–60 word Spanish report describing how you slept and exercised last weekend. Include:\n1. How many hours YOU slept (Preterite of *dormir*)\n2. How many hours a sibling or friend slept (3rd-person Preterite of *dormir*)\n3. One sport or outdoor activity you did last weekend (Preterite)\n4. The impact on your energy, tiredness or concentration on Monday",
        marks: 4,
        modelAnswer:
          "El fin de semana pasado dormí nueve horas cada noche y descansé muchísimo. Sin embargo, mi hermano solo durmió cinco horas porque pasó demasiado tiempo con el móvil. El domingo salí a correr y di un paseo por el parque, así que el lunes tuve mucha energía y cero cansancio en clase.",
        markScheme: [
          {
            point: "1st-person Preterite of *dormir* without stem change (**dormí**)",
            keywords: ["dormi"],
          },
          {
            point: "3rd-person Preterite sandal shift *o → u* (**durmió** or **durmieron**)",
            keywords: ["durmio", "durmieron"],
          },
          {
            point: "Past sport/outdoor activity in Preterite (*salí / hice / jugué / di un paseo / nadé / entrené / corrí / caminé*)",
            keywords: ["sali", "hice", "jugue", "di un paseo", "nade", "entrene", "corri", "camine"],
          },
          {
            point: "Effect on wellbeing (*energía / cansancio / concentración / estrés / genial / descansado*)",
            keywords: ["energia", "cansancio", "concentracion", "estres", "genial", "descansado", "descansada"],
          },
        ],
        hints: [
          "Remember the *dormir* Preterite rule: *yo* stays **dormí** (no *u*!), while *él/ella/ellos* shift *o → u* (**durmió / durmieron**).",
          "Check irregular Preterite *yo* forms like *hice*, *jugué*, *di un paseo* or *salí a correr*.",
          "Connect your sleep and exercise to Monday's energy or focus using *así que* or *por lo tanto*.",
        ],
        commonError:
          "Writing *durmí* for *yo* or *dormió* for *él/ella* instead of **dormí** vs **durmió**.",
      },
      {
        id: "healthy-living-diet-p4-q08",
        kind: "written",
        difficulty: "challenge",
        guideRef: "giving-health-advice",
        strategy: "Script a cohesive exam-week wellbeing podcast using varied advice and por lo tanto",
        question:
          "Write a 50–70 word Spanish script for a short school podcast on staying healthy during exam week. Include:\n1. One hydration or balanced-diet tip naming at least one nutrient\n2. One warning against energy drinks or excessive sugar\n3. One sleep or screen-time tip with a reflexive infinitive (*acostarse / desconectarse / relajarse*)\n4. A concluding cause-and-effect sentence introduced by **por lo tanto** ('therefore')",
        marks: 4,
        modelAnswer:
          "¡Hola a todos! En semana de exámenes deberíamos cuidar nuestro bienestar mental. Primero, hay que hidratarse con mucha agua y comer fruta rica en vitaminas. Segundo, no se debe consumir bebidas energéticas porque provocan ansiedad. Además, es imprescindible desconectarse de las pantallas y acostarse temprano. Por lo tanto, tendremos mejor concentración y menos estrés.",
        markScheme: [
          {
            point: "Hydration/nutrition tip naming water or a nutrient (*agua / vitaminas / fibra / proteínas / calcio / hidratarse*)",
            keywords: ["vitaminas", "fibra", "proteinas", "calcio", "mucha agua", "hidratarse", "hidratarte"],
          },
          {
            point: "Warning against energy drinks or excess sugar (*bebidas energéticas / refrescos / azúcar / no se debe / no deberías / evitar*)",
            keywords: ["bebidas energeticas", "refrescos", "azucar", "no se debe", "no deberias", "no deberiamos"],
          },
          {
            point: "Sleep or screen-time tip using a reflexive infinitive (*desconectarse / desconectarte / desconectarnos / acostarse / acostarte / acostarnos / relajarse / relajarte*)",
            keywords: ["desconectarse", "desconectarte", "desconectarnos", "acostarse", "acostarte", "acostarnos", "relajarse", "relajarte", "relajarnos"],
          },
          {
            point: "Concluding cause-and-effect sentence introduced by **por lo tanto**",
            keywords: ["por lo tanto"],
          },
        ],
        hints: [
          "Match reflexive endings carefully: *-se* after impersonal *hay que / es imprescindible*, *-te* after *deberías*, *-nos* after *deberíamos*.",
          "Explain why energy drinks backfire during exams (*provocan ansiedad y cansancio*).",
          "Use **por lo tanto** to deliver a strong concluding benefit.",
        ],
        commonError:
          "Confusing *por lo tanto* ('therefore') with *sin embargo* ('however'), or mismatching reflexive endings after *deberías* vs *es imprescindible*.",
      },
      {
        id: "healthy-living-diet-p4-q09",
        kind: "written",
        difficulty: "challenge",
        guideRef: "balanced-diet-habits",
        strategy: "Build a balanced two-sided Spanish opinion paragraph with accurate quantifiers",
        question:
          "Write a 65–85 word Spanish opinion paragraph answering: *¿Llevan los jóvenes de hoy una vida sana o demasiado sedentaria?* Include:\n1. Two unhealthy habits seen among modern teenagers (diet, screens or sleep)\n2. Two healthy habits many young people practise (sport, home-cooked meals or hydration)\n3. At least one accurately agreed quantifier (*mucho/a/os/as* or *demasiado/a/os/as* before a noun)\n4. A clear contrast connective (*however / although*)\n5. A justified conclusion using an impersonal advice phrase",
        marks: 5,
        modelAnswer:
          "En mi opinión, muchos jóvenes llevan una vida demasiado sedentaria porque pasan demasiado tiempo delante de las pantallas y comen demasiada comida rápida. Además, algunos sufren falta de sueño y cansancio. Sin embargo, otros adolescentes practican deporte en el polideportivo, comen comida casera y beben mucha agua todos los días. En conclusión, creo que hay que equilibrar los estudios con el ejercicio físico y es imprescindible dormir ocho horas para cuidar la salud.",
        markScheme: [
          {
            point: "Unhealthy teen habits (*sedentaria / pantalla / comida rápida / comida basura / refrescos / golosinas / falta de sueño*)",
            keywords: ["sedentaria", "pantalla", "pantallas", "comida rapida", "comida basura", "refrescos", "golosinas", "falta de sueno"],
          },
          {
            point: "Healthy teen habits (*deporte / ejercicio / polideportivo / comida casera / fruta / verdura / agua / dieta equilibrada*)",
            keywords: ["deporte", "ejercicio", "polideportivo", "comida casera", "fruta", "verdura", "equilibrada"],
          },
          {
            point: "Accurately agreed noun quantifier (*muchos jóvenes / demasiado tiempo / demasiada comida / demasiada grasa / demasiados dulces / mucha agua / mucha fruta*)",
            keywords: ["muchos jovenes", "demasiado tiempo", "demasiada comida", "demasiada grasa", "demasiados dulces", "mucha agua", "mucha fruta", "muchas horas"],
          },
          {
            point: "Contrast connective (*sin embargo / aunque / pero / por otro lado*)",
            keywords: ["sin embargo", "aunque", "por otro lado"],
          },
          {
            point: "Conclusion with impersonal advice (*hay que / se debe / no se debe / es imprescindible / es importante / es necesario / es aconsejable*)",
            keywords: ["hay que", "se debe", "no se debe", "es imprescindible", "es importante", "es necesario", "es aconsejable"],
          },
        ],
        hints: [
          "Check every quantifier before a noun: *demasiado tiempo* (masc.), *demasiada comida rápida* (fem.), *mucha agua* (fem.).",
          "Present BOTH sides clearly, pivoting with *Sin embargo*.",
          "Wrap up with *En conclusión* + an impersonal advice structure + infinitive.",
        ],
        commonError:
          "Writing *demasiada tiempo* (forgetting *el tiempo* is masculine) or writing a one-sided paragraph with no contrast.",
      },
      {
        id: "healthy-living-diet-p4-q10",
        kind: "written",
        difficulty: "challenge",
        guideRef: "future-health-resolutions",
        strategy: "Weave Imperfect, Preterite, Present, Immediate Future and Simple Future into one cohesive letter",
        question:
          "Write an 85–110 word Spanish letter to your future self (*Querido yo del futuro*) reviewing your lifestyle journey and setting ambitious health goals. Include ALL six elements:\n1. One ongoing unhealthy habit you **used to have** (Imperfect tense)\n2. One specific unhealthy mistake from **last month** (Preterite tense)\n3. One healthy routine you **currently** follow with a frequency phrase (Present tense)\n4. One **near-term plan** starting tomorrow (Immediate Future *voy a*)\n5. At least **two irregular Simple Future pledges** (*haré / tendré / podré / saldré / me pondré*)\n6. One bad habit you **will give up** (*dejaré de* + infinitive) plus a *para* purpose clause",
        marks: 6,
        modelAnswer:
          "Querido yo del futuro: Antes llevaba una vida bastante malsana y comía demasiada bollería industrial. De hecho, el mes pasado bebí demasiados refrescos azucarados y me acosté muy tarde durante los exámenes. Ahora intento cuidarme mejor: como cinco raciones de fruta y verdura todos los días y juego al tenis dos veces a la semana. A partir de mañana voy a preparar comida casera y voy a desconectarme del móvil a las diez. El año que viene haré natación, saldré a correr, tendré mucha más energía y dejaré de picar golosinas para mantenerme en forma y cumplir mis propósitos.",
        markScheme: [
          {
            point: "Past ongoing habit in the Imperfect (*llevaba / comía / bebía / hacía / dormía / pasaba / me saltaba*)",
            keywords: ["llevaba", "comia", "bebia", "hacia", "dormia", "pasaba", "saltaba"],
          },
          {
            point: "Specific past action in the Preterite (*bebí / comí / me acosté / hice / dormí / pasé / llevé*)",
            keywords: ["bebi", "comi", "me acoste", "hice", "dormi", "pase", "lleve"],
          },
          {
            point: "Current Present habit with a clear frequency expression (*todos los días / a diario / veces a la semana / a menudo / regularmente*)",
            keywords: ["todos los dias", "a diario", "veces a la semana", "a menudo", "regularmente"],
          },
          {
            point: "Near-term Immediate Future plan (**voy a** + infinitive)",
            keywords: ["voy a"],
          },
          {
            point: "Irregular Simple Future pledges (**haré / tendré / podré / saldré / me pondré**)",
            keywords: ["hare", "tendre", "podre", "saldre", "me pondre"],
          },
          {
            point: "Giving up a bad habit with **dejaré de** + infinitive (plus *para* purpose clause)",
            keywords: ["dejare de"],
          },
        ],
        hints: [
          "Move chronologically: *Antes...* (Imperfect) → *El mes pasado...* (Preterite) → *Ahora...* (Present) → *A partir de mañana voy a...* (Immediate Future) → *El año que viene...* (Simple Future).",
          "Check every written accent on Preterite (*bebí, comí, me acosté*) and Simple Future (*haré, saldré, tendré, dejaré*).",
          "Follow *dejaré de* and *para* strictly with infinitives (*dejaré de picar... para mantenerme en forma*).",
        ],
        commonError:
          "Dropping written accents on Preterite or Simple Future verbs, or writing *dejaré de picando* instead of **dejaré de picar**.",
      },
    ],
  },
];
