import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1 — Core Mastery: Present, Preterite, Near & Simple Future
  // =========================================================================
  {
    id: "four-tenses-grammar-m1",
    title: "MCQ Paper 1 — Core Forms Across All Four Tenses",
    questions: [
      {
        id: "four-tenses-grammar-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Check boot verb outside-the-boot rule",
        question: "Choose the correct **nosotros** present-tense form of *poder* (*to be able to*): «Nosotros ___ estudiar juntos hoy.»",
        options: [
          "puedemos",
          "podemos",
          "podimos",
          "pueden",
        ],
        answerIndex: 1,
        hints: [
          "*poder* is an *o→ue* boot verb — does *nosotros* sit inside or outside the boot?",
        ],
        explanation:
          "**podemos** is correct because *nosotros* sits outside the boot, so the stem stays *pod-* and takes the *-er* ending *-emos*. *puedemos* wrongly stem-changes *nosotros*, and *podimos* uses an *-ir* ending.",
      },
      {
        id: "four-tenses-grammar-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Check u→ue boot stem change in jugar",
        question: "Complete with the **ellos** present-tense form of *jugar*: «Los sábados mis amigos ___ al tenis.»",
        options: [
          "jugan",
          "juegon",
          "jueguen",
          "juegan",
        ],
        answerIndex: 3,
        hints: [
          "*jugar* is the only *u→ue* boot verb in Spanish, and *ellos* sits inside the boot.",
        ],
        explanation:
          "**juegan** applies *u→ue* inside the boot and adds the regular *-ar* *ellos* ending *-an*. *jugan* forgets the stem change, and *jueguen* is the subjunctive.",
      },
      {
        id: "four-tenses-grammar-m1-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Spot yo-go verbs in the present tense",
        question: "Which row shows **all three** *yo* present-tense forms of *hacer*, *salir*, and *poner* accurately?",
        options: [
          "hago · salgo · pongo",
          "haco · salo · pono",
          "hago · salo · pongo",
          "hice · salí · puse",
        ],
        answerIndex: 0,
        hints: [
          "All three verbs belong to the *yo-go* family in the present tense.",
          "Make sure none of the forms have slipped into the preterite tense!",
        ],
        explanation:
          "**hago · salgo · pongo** are the three *yo-go* present forms. *haco / salo / pono* ignore the *-go* irregularity, while *hice / salí / puse* are preterite forms.",
      },
      {
        id: "four-tenses-grammar-m1-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Use present tense + desde hace for ongoing duration",
        question: "How do you translate \"I have lived in Singapore for four years\" (and still live there) into natural Spanish?",
        options: [
          "Viví en Singapur desde hace cuatro años.",
          "Viviré en Singapur desde hace cuatro años.",
          "Vivo en Singapur desde hace cuatro años.",
          "Voy a vivir en Singapur desde hace cuatro años.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the action started in the past and is **still true right now**.",
          "Which Spanish tense pairs with *desde hace* to express an ongoing duration?",
        ],
        explanation:
          "**Vivo en Singapur desde hace cuatro años.** pairs the **present tense** (*vivo*) with **desde hace** to express an action that began in the past and continues into the present.",
      },
      {
        id: "four-tenses-grammar-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check accents on regular preterite yo vs él/ella",
        question: "Translate into English: *«Ayer Sofía **habló** con su profesora y **comió** en la cantina.»*",
        options: [
          "Yesterday Sofía spoke with her teacher and ate in the canteen.",
          "Yesterday I spoke with my teacher and ate in the canteen.",
          "Tomorrow Sofía will speak with her teacher and eat in the canteen.",
          "Normally Sofía speaks with her teacher and eats in the canteen.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the time clue *Ayer* and the endings **-ó** and **-ió**.",
          "Remember *-ó* (accented) is *él/ella* preterite, NOT *yo* present (*hablo*)!",
        ],
        explanation:
          "**Yesterday Sofía spoke with her teacher and ate in the canteen.** matches *Ayer* + 3rd-person singular preterite **habló** (*-ar* → *-ó*) and **comió** (*-er* → *-ió*).",
      },
      {
        id: "four-tenses-grammar-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply -car/-gar/-zar yo preterite spelling rule",
        question: "Complete with the **yo** preterite of *sacar* and *llegar*: «Ayer ___ fotos y ___ tarde al hotel.»",
        options: [
          "sacé / llegé",
          "saqué / llegé",
          "sacé / llegué",
          "saqué / llegué",
        ],
        answerIndex: 3,
        hints: [
          "*-car* changes to *-qué* and *-gar* changes to *-gué* in the *yo* preterite.",
          "Both spelling changes protect the hard *k* and *g* sound before *-é*.",
        ],
        explanation:
          "**saqué / llegué** applies both *-car → -qué* (*sacar → saqué*) and *-gar → -gué* (*llegar → llegué*). Writing *sacé* or *llegé* changes the pronunciation and is incorrect.",
      },
      {
        id: "four-tenses-grammar-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Zero-accent strong irregular preterites",
        question: "Choose the completely accurate preterite sentence for \"Last week I went to Spain and had a great time (it was fantastic)\":",
        options: [
          "La semana pasada fuí a España y fué fantástico.",
          "La semana pasada fui a España y fue fantástico.",
          "La semana pasada fue a España y fui fantástico.",
          "La semana pasada iba a España y seré fantástico.",
        ],
        answerIndex: 1,
        hints: [
          "Check which form means 'I went' (*yo*) and which means 'it was' (*él/ella*).",
          "Do one-syllable irregular preterites (*fui, fue*) take written accents?",
        ],
        explanation:
          "**La semana pasada fui a España y fue fantástico.** uses **fui** (*I went*) and **fue** (*it was*) with **zero accents**. *fuí / fué* have incorrect accents, and swapping *fue / fui* reverses the subjects.",
      },
      {
        id: "four-tenses-grammar-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check hacer (él/ella → hizo) and tener (yo → tuve)",
        question: "Complete in the preterite: «Ayer yo ___ (*tener*) mucho trabajo, pero mi hermano ___ (*hacer*) la cena.»",
        options: [
          "tení / hació",
          "tuvo / hice",
          "tuve / hizo",
          "tuvé / hico",
        ],
        answerIndex: 2,
        hints: [
          "Both *tener* and *hacer* are strong irregular preterites with zero accents.",
          "In *él/ella* of *hacer*, *c* changes to *z* before *o*.",
        ],
        explanation:
          "**tuve / hizo** is exact: *tener* (*yo*) = **tuve** and *hacer* (*él*) = **hizo**, with zero accents. *tuvé* adds an illegal accent and *hico* fails to change *c → z*.",
      },
      {
        id: "four-tenses-grammar-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "immediate-vs-simple-future",
        strategy: "Never drop 'a' in ir + a + infinitive",
        question: "How do you say \"We are going to travel to Granada\" using the Immediate Future?",
        options: [
          "Vamos viajar a Granada.",
          "Vamos a viajamos a Granada.",
          "Iremos a viajar a Granada.",
          "Vamos a viajar a Granada.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the 3-part immediate future formula: present of *ir* + *a* + infinitive.",
        ],
        explanation:
          "**Vamos a viajar a Granada.** includes present *vamos*, the mandatory preposition **a**, and the unchanged infinitive *viajar*. Omitting *a* or conjugating *viajamos* breaks the structure.",
      },
      {
        id: "four-tenses-grammar-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Simple future keeps the full infinitive + 5/6 accents",
        question: "Complete in the **Simple Future** (*nosotros*): «El próximo verano ___ (*viajar*) en tren y ___ (*comer*) paella.»",
        options: [
          "viajaremos / comeremos",
          "viajarémos / comerémos",
          "viajamos / comemos",
          "viajé / comí",
        ],
        answerIndex: 0,
        hints: [
          "Attach the *nosotros* simple future ending *-emos* to each full infinitive.",
          "Remember the 5-out-of-6 rule: does *-emos* take a written accent?",
        ],
        explanation:
          "**viajaremos / comeremos** keeps both full infinitives and adds **-emos** with **NO accent** (the only Simple Future ending without a tilde!). *viajarémos* adds an illegal accent.",
      },
      {
        id: "four-tenses-grammar-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Memorise irregular future stems tendr- and har-",
        question: "Complete in the **Simple Future** (*yo*): «El año que viene ___ (*tener*) más tiempo y ___ (*hacer*) yoga.»",
        options: [
          "teneré / haceré",
          "tendre / hare",
          "tendré / haré",
          "tuve / hice",
        ],
        answerIndex: 2,
        hints: [
          "Both *tener* and *hacer* have irregular simple future stems (*tendr-* and *har-*).",
          "Check the mandatory accent on the *yo* simple future ending *-é*.",
        ],
        explanation:
          "**tendré / haré** pairs the irregular stems **tendr-** and **har-** with accented **-é**. *teneré / haceré* ignore the irregular stems, and *tendre / hare* omit the required accents.",
      },
      {
        id: "four-tenses-grammar-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Use irregular stem habr- for 'there will be'",
        question: "How do you translate \"Tomorrow there will be a concert in the square\" using Simple Future?",
        options: [
          "Mañana hay un concierto en la plaza.",
          "Mañana habrá un concierto en la plaza.",
          "Mañana haberá un concierto en la plaza.",
          "Mañana hubo un concierto en la plaza.",
        ],
        answerIndex: 1,
        hints: [
          "The verb *haber* ('there is/will be') uses the irregular drop-*e* future stem **habr-**.",
          "Attach the 3rd-person singular future ending **-á**.",
        ],
        explanation:
          "**Mañana habrá un concierto en la plaza.** uses irregular stem **habr-** + **-á** (*there will be*). *hay* is present, *hubo* is past, and *haberá* does not exist.",
      },
      {
        id: "four-tenses-grammar-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Use the R-Test: compré (Past) vs compraré (Future)",
        question: "Compare **compré** and **compraré**. Which English pair matches them in exact order?",
        options: [
          "I bought / I will buy",
          "I will buy / I bought",
          "I buy / he bought",
          "he bought / I will buy",
        ],
        answerIndex: 0,
        hints: [
          "Apply the R-Test: which word keeps the full infinitive *comprar* before *-é*?",
          "The form that chopped off *-ar* before adding *-é* is the preterite.",
        ],
        explanation:
          "**I bought / I will buy** matches **compré** (Preterite: stem *compr-* + *-é*) and **compraré** (Simple Future: full infinitive *comprar* + *-é*).",
      },
      {
        id: "four-tenses-grammar-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Match time marker to exact verb tense",
        question: "Which verb correctly completes the sentence? «El fin de semana pasado ___ (*ir*) al museo con mi clase.»",
        options: [
          "voy",
          "voy a ir",
          "iré",
          "fui",
        ],
        answerIndex: 3,
        hints: [
          "Look at the time expression *El fin de semana pasado* ('last weekend').",
          "Which form of *ir* is the *yo* preterite?",
        ],
        explanation:
          "**fui** is the *yo* preterite matching *El fin de semana pasado*. *voy* is present, *voy a ir* is immediate future, and *iré* is simple future.",
      },
      {
        id: "four-tenses-grammar-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Verify tense alignment across a 4-verb sentence",
        question: "Which sentence aligns **every** verb tense accurately with its time marker?",
        options: [
          "Normalmente fui en bici, pero ayer voy en bus y mañana iré a pie.",
          "Normalmente voy en bici, pero ayer fui en bus y mañana fui a pie.",
          "Normalmente voy en bici, pero ayer fui en bus y mañana iré a pie.",
          "Normalmente iré en bici, pero ayer voy en bus y mañana fui a pie.",
        ],
        answerIndex: 2,
        hints: [
          "Check each of the three signposts: *Normalmente* (Present), *ayer* (Preterite), *mañana* (Future).",
          "Trace the *yo* forms of *ir* across those three tenses: *voy → fui → iré*.",
        ],
        explanation:
          "**Normalmente voy en bici, pero ayer fui en bus y mañana iré a pie.** matches Present **voy** (*normalmente*), Preterite **fui** (*ayer*), and Simple Future **iré** (*mañana*).",
      },
      {
        id: "four-tenses-grammar-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Contrast regular -ER (-emos) and -IR (-imos) nosotros endings",
        question: "In the present tense, regular *-er* and *-ir* endings are identical everywhere EXCEPT *nosotros* and *vosotros*. Complete: «Nosotros ___ (*beber*) agua y ___ (*escribir*) apuntes en clase.»",
        options: [
          "bebimos / escribemos",
          "bebemos / escribimos",
          "bebemos / escribemos",
          "bebimos / escribimos",
        ],
        answerIndex: 1,
        hints: [
          "*beber* is an *-er* verb (*-emos*) and *escribir* is an *-ir* verb (*-imos*) in the present tense.",
        ],
        explanation:
          "**bebemos / escribimos** matches regular *-er* (*-emos*) and *-ir* (*-imos*) in the *nosotros* present tense. A common student trap is using *bebimos* (which is actually preterite) or writing *-emos* on an *-ir* verb (*escribemos*).",
      },
      {
        id: "four-tenses-grammar-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Apply o→ue stem change and singular/plural agreement with doler",
        question: "Which sentence accurately translates \"My head hurts and my legs hurt\" using the *o→ue* boot verb *doler*?",
        options: [
          "Me dolo la cabeza y me dolen las piernas.",
          "Me duelen la cabeza y me duele las piernas.",
          "Me duele la cabeza y me duele las piernas.",
          "Me duele la cabeza y me duelen las piernas.",
        ],
        answerIndex: 3,
        hints: [
          "*doler* is an *o→ue* boot verb, so *o* shifts to *ue* in both *duele* and *duelen*.",
          "Check singular (*la cabeza* → *duele*) versus plural (*las piernas* → *duelen*).",
        ],
        explanation:
          "**Me duele la cabeza y me duelen las piernas.** applies *o→ue* and matches singular *duele* with *la cabeza* and plural *duelen* with *las piernas*. Students often forget the *o→ue* shift (*dolo / dolen*) or leave *duele* singular before a plural body part.",
      },
      {
        id: "four-tenses-grammar-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply -zar → -cé and -car → -qué in the yo preterite",
        question: "Complete in the **yo** preterite: «El viernes pasado ___ (*organizar*) una fiesta y ___ (*tocar*) la guitarra.»",
        options: [
          "organicé / toqué",
          "organizé / tocé",
          "organicé / tocé",
          "organizó / tocó",
        ],
        answerIndex: 0,
        hints: [
          "Check both *yo* preterite spelling rules: *-zar → -cé* and *-car → -qué*.",
          "Make sure both endings are *yo* (**-é**) rather than *él/ella* (**-ó**).",
        ],
        explanation:
          "**organicé / toqué** applies *-zar → -cé* (*organizar → organicé*) and *-car → -qué* (*tocar → toqué*) in the *yo* preterite. Writing *organizé* or *tocé* breaks Spanish spelling rules before *-é*, while *organizó / tocó* switch the subject to *él/ella*.",
      },
      {
        id: "four-tenses-grammar-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Form vosotros Immediate Future without dropping 'a'",
        question: "Your coach asks the team (*vosotros*): \"Are you all going to train (*entrenar*) at the sports centre this afternoon?\" Which Spanish question is accurate?",
        options: [
          "¿Vais entrenar en el polideportivo esta tarde?",
          "¿Vais a entrenar en el polideportivo esta tarde?",
          "¿Vais a entrenáis en el polideportivo esta tarde?",
          "¿Vamos a entrenar en el polideportivo esta tarde?",
        ],
        answerIndex: 1,
        hints: [
          "For *vosotros* in the Immediate Future, use **vais + a + infinitive**.",
          "Never drop the preposition **a** and never conjugate the second verb!",
        ],
        explanation:
          "**¿Vais a entrenar en el polideportivo esta tarde?** uses *vosotros* **vais** + mandatory **a** + infinitive **entrenar**. Common exam slips are omitting *a* (*vais entrenar*), conjugating the second verb (*vais a entrenáis*), or writing *vamos* (*we*).",
      },
      {
        id: "four-tenses-grammar-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Use the R-Test on -IR verbs: viví (Past) vs viviré (Future)",
        question: "Compare **viví** and **viviré**. Which English pair translates them in exact order?",
        options: [
          "I will live / I lived",
          "I live / I will live",
          "I lived / I will live",
          "he lived / he will live",
        ],
        answerIndex: 2,
        hints: [
          "Apply the R-Test: **viviré** keeps the full infinitive *vivir* before *-é*.",
          "Both endings (**-í** and **-é**) belong to the *yo* person.",
        ],
        explanation:
          "**I lived / I will live** matches *yo* preterite **viví** (stem *viv-* + *-í*) followed by *yo* Simple Future **viviré** (full infinitive *vivir* + *-é*). Learners often confuse *viví* with present *vivo* (*I live*) or reverse the past and future order.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2 — Irregulars, Accent Traps & Reading Tense Shifts
  // =========================================================================
  {
    id: "four-tenses-grammar-m2",
    title: "MCQ Paper 2 — Irregular Stems, Accent Traps & Tense Reading",
    questions: [
      {
        id: "four-tenses-grammar-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Check e→i boot verb pedir across persons",
        question: "Complete both present-tense forms of *pedir* (*e→i*): «Yo siempre ___ agua, pero nosotros ___ zumo.»",
        options: [
          "pedo / pedimos",
          "pido / pidimos",
          "pido / pedimos",
          "piedo / pedimos",
        ],
        answerIndex: 2,
        hints: [
          "*pedir* changes *e → i* inside the boot (*yo*), NOT *e → ie*.",
          "Remember *nosotros* sits outside the boot so it keeps its original *e*!",
        ],
        explanation:
          "**pido / pedimos** correctly changes *e → i* in *yo* (**pido**) and keeps *nosotros* regular outside the boot (**pedimos**). *pidimos* wrongly stem-changes *nosotros*.",
      },
      {
        id: "four-tenses-grammar-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Check accents on present tense of estar",
        question: "Which set of present-tense forms of **estar** has 100% accurate written accents?",
        options: [
          "estoy · estás · está · estamos · estáis · están",
          "estoy · estas · esta · estámos · estais · estan",
          "estóy · estás · está · estámos · estáis · están",
          "estoy · estás · esta · estamos · estais · están",
        ],
        answerIndex: 0,
        hints: [
          "In *estar*, the accent falls on the final syllable in *tú, él/ella, vosotros, ellos*.",
          "Neither *estoy* nor *estamos* takes a written accent.",
        ],
        explanation:
          "**estoy · estás · está · estamos · estáis · están** places accents on all four ending-stressed forms (*estás, está, estáis, están*) while leaving *estoy* and *estamos* unaccented.",
      },
      {
        id: "four-tenses-grammar-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Confirm -car/-gar/-zar changes happen in yo ONLY",
        question: "Complete both preterite forms of *jugar*: «Ayer yo ___ al fútbol y mi hermana ___ al baloncesto.»",
        options: [
          "jugé / jugó",
          "jugué / juguó",
          "juegué / jugó",
          "jugué / jugó",
        ],
        answerIndex: 3,
        hints: [
          "In the preterite, *-gar → -gué* applies in *yo* ONLY (before *-é*), never before *-ó*!",
          "Does *jugar* have a *u→ue* stem change in the preterite? No — boot changes are present tense!",
        ],
        explanation:
          "**jugué / jugó** uses *-gué* in *yo* (protecting hard *g* before *é*) and regular **jugó** in *ella* (since *g* before *o* is already hard!). *juegué* wrongly imports the present stem change.",
      },
      {
        id: "four-tenses-grammar-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check preterite of ver and dar (zero accents!)",
        question: "Complete in the preterite: «Anoche ___ (*ver*, *yo*) un documental y mi padre me ___ (*dar*, *él*) un consejo.»",
        options: [
          "ví / dió",
          "vi / dio",
          "vio / di",
          "veo / da",
        ],
        answerIndex: 1,
        hints: [
          "Check the subject of each verb: *yo* for *ver*, and *mi padre* (*él*) for *dar*.",
          "Monosyllable preterites (*vi, vio, di, dio*) NEVER carry written accents!",
        ],
        explanation:
          "**vi / dio** matches *yo* (**vi**) and *él* (**dio**) with zero accents. *ví / dió* have outdated/incorrect accents, and *vio / di* swap the two subjects.",
      },
      {
        id: "four-tenses-grammar-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check strong irregular preterites estar & poder",
        question: "Which sentence accurately says \"Yesterday we were (*estar*) in Toledo and we could (*poder*) visit the cathedral\"?",
        options: [
          "Ayer estamos en Toledo y podemos visitar la catedral.",
          "Ayer estuvemos en Toledo y pudemos visitar la catedral.",
          "Ayer estuvimos en Toledo y pudimos visitar la catedral.",
          "Ayer estubimos en Toledo y podimos visitar la catedral.",
        ],
        answerIndex: 2,
        hints: [
          "What are the irregular preterite stems of *estar* (*estuv-*) and *poder* (*pud-*)?",
          "All strong irregular preterites take the *-imos* ending for *nosotros* (NOT *-emos*!).",
        ],
        explanation:
          "**Ayer estuvimos en Toledo y pudimos visitar la catedral.** pairs strong stems **estuv-** and **pud-** with the universal strong-preterite *nosotros* ending **-imos**.",
      },
      {
        id: "four-tenses-grammar-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Recognise all Add-D irregular future stems",
        question: "Which row shows **all three** *yo* Simple Future forms of *salir*, *venir*, and *poner* accurately?",
        options: [
          "saliré · veniré · poneré",
          "saldré · vendré · pondré",
          "saldro · vendro · pondro",
          "saldé · vendé · pondé",
        ],
        answerIndex: 1,
        hints: [
          "All three verbs belong to the Add-D future stem group (drop the theme vowel and insert *-d-* before *-r-*).",
          "Attach accented *-é* for *yo*.",
        ],
        explanation:
          "**saldré · vendré · pondré** use the exact Add-D irregular stems **saldr-, vendr-, pondr-** + **-é**. *saliré / veniré / poneré* wrongly treat them as regular.",
      },
      {
        id: "four-tenses-grammar-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Recognise Drop-E irregular future stems",
        question: "Complete in the Simple Future (*ellos*): «El año que viene mis primos ___ (*poder*) hablar español y ___ (*querer*) viajar a Perú.»",
        options: [
          "podrán / querrán",
          "poderán / quererán",
          "podran / querran",
          "pudieron / quisieron",
        ],
        answerIndex: 0,
        hints: [
          "*poder* → **podr-** and *querer* → **querr-** (notice the double *-rr-* in *querr-*!).",
          "Don't forget the accent on the *ellos* simple future ending *-án*!",
        ],
        explanation:
          "**podrán / querrán** uses Drop-E stems **podr-** and **querr-** + accented **-án**. *podran / querran* drop the required accents, and *pudieron / quisieron* are preterite.",
      },
      {
        id: "four-tenses-grammar-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Remember ir and ser are 100% REGULAR in Simple Future",
        question: "Complete in the Simple Future: «El próximo año yo ___ (*ir*) a Colombia y el viaje ___ (*ser*) increíble.»",
        options: [
          "fui / fue",
          "voy / es",
          "iría / sería",
          "iré / será",
        ],
        answerIndex: 3,
        hints: [
          "Even though *ir* and *ser* are super irregular in Present and Preterite, they are 100% REGULAR in the Simple Future!",
          "Keep full infinitives *ir* and *ser* and add *-é* (*yo*) and *-á* (*él/ella*).",
        ],
        explanation:
          "**iré / será** keeps the full infinitives *ir* and *ser* and adds **-é** and **-á**. *iría / sería* are conditional (*would go / would be*), not future.",
      },
      {
        id: "four-tenses-grammar-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Check reflexive pronoun placement in Immediate Future",
        question: "How do you say \"Tomorrow I am going to get up early\" (*levantarse*) in the Immediate Future?",
        options: [
          "Mañana voy a levanto temprano.",
          "Mañana voy a levantarme temprano.",
          "Mañana me voy levantar temprano.",
          "Mañana levantaré me temprano.",
        ],
        answerIndex: 1,
        hints: [
          "With *voy a + infinitive*, keep the verb in the infinitive and attach *me* to the end (*levantarme*) — or place *me* before *voy* (*me voy a levantar*).",
          "Never omit the *a* after *voy*!",
        ],
        explanation:
          "**Mañana voy a levantarme temprano.** (or *Me voy a levantar*) keeps *a* + infinitive and attaches reflexive **me** to the infinitive. Dropping *a* or conjugating *levanto* is incorrect.",
      },
      {
        id: "four-tenses-grammar-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Read a multi-tense passage to identify exact timeframes",
        question:
          "Read Claudia's blog entry:\n\n*«Normalmente desayuno fruta y yogur. Sin embargo, ayer comí churros con chocolate en el centro. Mañana voy a cocinar una ensalada sana y el mes que viene correré mi primera carrera de cinco kilómetros.»*\n\nWhich activity happened in the **past**?",
        options: [
          "Cooking a healthy salad",
          "Running a 5 km race",
          "Eating churros with chocolate",
          "Having fruit and yoghurt for breakfast",
        ],
        answerIndex: 2,
        hints: [
          "Locate the past time marker (*ayer*) and preterite verb (*comí*).",
          "Check which verb is Present (*desayuno*), Near Future (*voy a cocinar*), and Simple Future (*correré*).",
        ],
        explanation:
          "**Eating churros with chocolate** is marked by *ayer* + preterite **comí**. Fruit and yoghurt is her normal routine (*normalmente desayuno*), the salad is tomorrow (*voy a cocinar*), and the 5 km race is next month (*correré*).",
      },
      {
        id: "four-tenses-grammar-m2-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Distinguish hablo / habló / hablaré / hablé",
        question: "Which verb form means **\"he/she spoke\"**?",
        options: [
          "habló",
          "hablo",
          "hablé",
          "hablará",
        ],
        answerIndex: 0,
        hints: [
          "Check BOTH tense (past vs present vs future) AND person (*yo* vs *él/ella*).",
          "Look closely at the accent mark and whether the *-r-* is present.",
        ],
        explanation:
          "**habló** (accent on *ó*) is 3rd-person singular preterite (*he/she spoke*). *hablo* = *I speak*, *hablé* = *I spoke*, and *hablará* = *he/she will speak*.",
      },
      {
        id: "four-tenses-grammar-m2-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Check saber → sabr- and decir → dir- in Simple Future",
        question: "Complete in the Simple Future: «Pronto tú ___ (*saber*) la verdad y yo te ___ (*decir*) todo.»",
        options: [
          "saberás / deciré",
          "supiste / dije",
          "sabes / digo",
          "sabrás / diré",
        ],
        answerIndex: 3,
        hints: [
          "*saber* drops *-e-* → **sabr-**; *decir* shortens to **dir-**.",
          "Match *tú* (*-ás*) and *yo* (*-é*) with written accents.",
        ],
        explanation:
          "**sabrás / diré** pairs irregular stems **sabr-** and **dir-** with accented **-ás** (*tú*) and **-é** (*yo*). *supiste / dije* are preterite, and *saberás / deciré* miss the irregular stems.",
      },
      {
        id: "four-tenses-grammar-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Track tense clues when nosotros -amos is identical in Present & Preterite",
        question:
          "Look at these two sentences:\n\n1. *Todos los domingos **cenamos** con nuestros abuelos.*\n2. *Anoche **cenamos** en un restaurante italiano.*\n\nWhy is the exact same verb form **cenamos** correct in BOTH sentences?",
        options: [
          "Because *cenar* is an irregular verb that never changes form.",
          "Because Spanish uses the present tense for every action with *anoche*.",
          "Because regular *-ar* *nosotros* ends in *-amos* in both Present and Preterite.",
          "Because *cenamos* is actually the immediate future form of *cenar*.",
        ],
        answerIndex: 2,
        hints: [
          "Compare the regular *-ar* *nosotros* ending in the Present tense and the Preterite tense.",
          "Notice how the time markers (*Todos los domingos* vs *Anoche*) tell the reader which tense is meant!",
        ],
        explanation:
          "Regular *-ar* (and *-ir*) verbs share identical *nosotros* forms (**-amos / -imos**) in Present and Preterite, so time markers (*todos los domingos* vs *anoche*) clarify the tense immediately.",
      },
      {
        id: "four-tenses-grammar-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Spot -zar → -cé spelling change in empezar & almorzar",
        question: "Complete in the preterite (*yo*): «Ayer ___ (*almorzar*) a la una y ___ (*empezar*) el proyecto a las dos.»",
        options: [
          "almorzé / empezé",
          "almorcé / empecé",
          "almuercé / empiecé",
          "almorzó / empezó",
        ],
        answerIndex: 1,
        hints: [
          "In the *yo* preterite, *-zar* changes *z → c* before *-é*.",
          "Remember: *-ar* verbs NEVER stem-change (*o→ue* / *e→ie*) in the preterite!",
        ],
        explanation:
          "**almorcé / empecé** applies *-zar → -cé* without importing present-tense boot changes. *almuercé / empiecé* wrongly keep the present stem change, and *almorzé / empezé* break the *z→c* spelling rule.",
      },
      {
        id: "four-tenses-grammar-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Spot the ONE sentence with a tense error",
        question: "Three of these sentences are 100% accurate; **one** contains a tense or accent error. Which sentence is flawed?",
        options: [
          "El año que viene viajarémos a México con el colegio.",
          "Ayer estuve en el centro comercial y compré unos vaqueros.",
          "Normalmente prefiero las comedias, pero anoche vi una de terror.",
          "Este sábado vamos a visitar el museo y comeremos tapas después.",
        ],
        answerIndex: 0,
        hints: [
          "Scan every verb ending carefully for illegal accents!",
          "Remember the 5-out-of-6 accent rule in the Simple Future.",
        ],
        explanation:
          "**El año que viene viajarémos a México con el colegio.** is flawed because Simple Future *nosotros* (**-emos**) NEVER takes an accent — it must be **viajaremos**. All other three sentences are spotless.",
      },
      {
        id: "four-tenses-grammar-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Apply e→ie boot rule inside yo vs outside nosotros",
        question: "Complete in the present tense: «Yo te ___ (*recomendar*) este hotel, pero nosotros ___ (*pensar*) ir al camping.»",
        options: [
          "recomendo / piensamos",
          "recomiendo / piensamos",
          "recomendo / pensamos",
          "recomiendo / pensamos",
        ],
        answerIndex: 3,
        hints: [
          "Both *recomendar* and *pensar* are *e→ie* boot verbs.",
          "Check which subject sits inside the boot (*yo*) and which sits outside (*nosotros*).",
        ],
        explanation:
          "**recomiendo / pensamos** applies *e→ie* inside the boot for *yo* (**recomiendo**) while keeping *nosotros* untouched outside the boot (**pensamos**). Writing *piensamos* is a classic boot-verb error, and *recomendo* forgets the stem change in *yo*.",
      },
      {
        id: "four-tenses-grammar-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check regular tú preterite endings (-aste / -iste, never -astes)",
        question: "Choose the 100% accurate **tú** preterite question for \"Did you buy (*comprar*) the jacket and eat (*comer*) at the market?\"",
        options: [
          "¿Comprastes la chaqueta y comistes en el mercado?",
          "¿Compraste la chaqueta y comiste en el mercado?",
          "¿Comprasté la chaqueta y comisté en el mercado?",
          "¿Compras la chaqueta y comes en el mercado?",
        ],
        answerIndex: 1,
        hints: [
          "Regular *tú* preterite endings are **-aste** (*-ar*) and **-iste** (*-er/-ir*).",
          "Watch out: *tú* preterite NEVER ends in *-s* and carries NO written accent!",
        ],
        explanation:
          "**¿Compraste la chaqueta y comiste en el mercado?** uses exact *tú* preterite endings **-aste** and **-iste** with zero accents. Adding a final *-s* (*comprastes / comistes*) is a very common transfer error from present *tú*, and *comprasté / comisté* add illegal accents.",
      },
      {
        id: "four-tenses-grammar-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Apply irregular future stems pondr- and har- for él/ella",
        question: "Complete in the Simple Future: «Mañana el chef ___ (*poner*) la mesa y ___ (*hacer*) gazpacho fresco.»",
        options: [
          "ponerá / hacerá",
          "puso / hizo",
          "pondrá / hará",
          "pondra / hara",
        ],
        answerIndex: 2,
        hints: [
          "*poner* uses Add-D stem **pondr-** and *hacer* uses shortened stem **har-**.",
          "Attach the accented 3rd-person singular future ending **-á**.",
        ],
        explanation:
          "**pondrá / hará** pairs irregular stems **pondr-** and **har-** with accented **-á**. Students often fall for regularised stems (*ponerá / hacerá*), forget the required accents (*pondra / hara*), or accidentally choose preterite *puso / hizo*.",
      },
      {
        id: "four-tenses-grammar-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Understand stress rules behind zero-accent strong preterites",
        question: "Why do strong irregular preterites like **tuve**, **estuve**, and **hice** carry **no written accent**, unlike regular **hablé**?",
        options: [
          "Their spoken stress falls on the stem rather than the final syllable.",
          "Spanish verbs ending in the letter -e never carry any written accent.",
          "Irregular verbs in every Spanish tense always omit written accents.",
          "They are one-syllable words that follow the same rule as fui and vi.",
        ],
        answerIndex: 0,
        hints: [
          "Say *TU-ve* and *HI-ce* aloud and compare where the stress lands against *ha-BLÉ*.",
          "Spanish words ending in a vowel naturally stress the second-to-last syllable without needing a tilde.",
        ],
        explanation:
          "**Their spoken stress falls on the stem rather than the final syllable.** Because *TU-ve, es-TU-ve,* and *HI-ce* stress the second-to-last syllable and end in a vowel, Spanish stress rules require zero accent. Claiming no *-e* verb takes an accent fails on *hablé*, and claiming all irregulars omit accents fails on *estás* or *tendré*.",
      },
      {
        id: "four-tenses-grammar-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Hunt for a tense-and-time-marker mismatch across four sentences",
        question: "Three of these sentences match their tense and time expression accurately; **one** contains a grammar mistake. Which sentence is flawed?",
        options: [
          "Toco el violín desde hace seis años y practico todos los días.",
          "Hace tres días pagué la cuenta en el restaurante con tarjeta.",
          "Esta noche vamos a ver una película de ciencia ficción en casa.",
          "Vivo en Madrid desde hace dos años, pero ayer llego muy tarde.",
        ],
        answerIndex: 3,
        hints: [
          "Check every verb directly against the time marker right in front of it.",
          "Look closely at the past time clue *ayer* and the verb that follows it!",
        ],
        explanation:
          "**Vivo en Madrid desde hace dos años, pero ayer llego muy tarde.** is flawed because *ayer* requires preterite **llegué** (*-gar → -gué*), not present *llego*. The trap is assuming *desde hace* in the first clause allows the whole sentence to stay in the present tense.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3 — Exam-Ready Four-Tense Synthesis & Error Hunting
  // =========================================================================
  {
    id: "four-tenses-grammar-m3",
    title: "MCQ Paper 3 — Exam-Style Four-Tense Synthesis",
    questions: [
      {
        id: "four-tenses-grammar-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Check all 6 persons of tener (yo-go + e→ie boot)",
        question: "Choose the completely accurate pair for *tener* in the present tense (*tú* and *nosotros*):",
        options: [
          "tienes / tienemos",
          "tenes / tenemos",
          "tengas / tenemos",
          "tienes / tenemos",
        ],
        answerIndex: 3,
        hints: [
          "In *tú*, *tener* is inside the *e→ie* boot.",
          "In *nosotros*, *tener* sits outside the boot — no stem change!",
        ],
        explanation:
          "**tienes / tenemos** applies *e→ie* inside the boot (*tú tienes*) and keeps *nosotros* regular (**tenemos**). *tienemos* wrongly stem-changes *nosotros*, and *tengas* is subjunctive.",
      },
      {
        id: "four-tenses-grammar-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check -er/-ir preterite plural endings (-imos, -ieron)",
        question: "Complete in the preterite: «El verano pasado nosotros ___ (*beber*) gazpacho y mis padres ___ (*vivir*) cerca de la playa.»",
        options: [
          "bebemos / viven",
          "bebimos / vivieron",
          "bebieron / vivimos",
          "bebíamos / vivían",
        ],
        answerIndex: 1,
        hints: [
          "Regular *-er* and *-ir* verbs share the exact same preterite endings (*-imos* for *nosotros*, *-ieron* for *ellos*).",
          "Check that each verb matches its subject (*nosotros* vs *mis padres*).",
        ],
        explanation:
          "**bebimos / vivieron** matches *nosotros* (**-imos**) and *mis padres* (**-ieron**) in the preterite. *bebemos / viven* are present, and *bebíamos / vivían* are imperfect.",
      },
      {
        id: "four-tenses-grammar-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Check vosotros Simple Future ending (-éis)",
        question: "Your teacher tells the class (*vosotros*): \"Next year you all will learn (*aprender*) more and you all will have (*tener*) new challenges.\" Which pair is accurate?",
        options: [
          "aprendéis / tenéis",
          "aprenderán / tendrán",
          "aprenderéis / tendréis",
          "aprendisteis / tuvisteis",
        ],
        answerIndex: 2,
        hints: [
          "Use Spain-standard *vosotros* Simple Future ending **-éis** (with an accent on *é*!).",
          "Remember *tener* uses irregular stem **tendr-**.",
        ],
        explanation:
          "**aprenderéis / tendréis** attaches *vosotros* Simple Future **-éis** to *aprender* and irregular stem **tendr-**. *aprendéis / tenéis* are present, and *aprendisteis / tuvisteis* are preterite.",
      },
      {
        id: "four-tenses-grammar-m3-q04",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Read a multi-tense text for precise timeline comprehension",
        question:
          "Read Hugo's holiday update:\n\n*«Todos los años voy a la costa con mis padres, pero hace dos semanas fui a la montaña con mi instituto. Lo pasé bomba y saqué cien fotos. Este sábado voy a enseñar las fotos a mis abuelos y algún día volveré a los Pirineos para esquiar.»*\n\nWhich two actions are set in the **future**?",
        options: [
          "Showing photos to his grandparents and returning to the Pyrenees",
          "Going to the mountains and taking a hundred photos",
          "Going to the coast every year and skiing in the Pyrenees",
          "Having a great time and visiting his grandparents last week",
        ],
        answerIndex: 0,
        hints: [
          "Spot the two future structures in the final sentence: *voy a enseñar* and *volveré*.",
          "Notice *hace dos semanas fui* and *saqué* are in the past (Preterite).",
        ],
        explanation:
          "**Showing photos to his grandparents** (*Este sábado voy a enseñar*, Immediate Future) and **returning to the Pyrenees** (*algún día volveré*, Simple Future) are the two future events.",
      },
      {
        id: "four-tenses-grammar-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Check -ir sandal verb dormir (o→u in él/ellos preterite)",
        question: "In the preterite, *-ir* stem-changers like *dormir* and *pedir* shift ONLY in *él/ella* and *ellos/ellas*. Which sentence is accurate?",
        options: [
          "Anoche dormió diez horas y pedió un café por la mañana.",
          "Anoche duermió diez horas y piedió un café por la mañana.",
          "Anoche durmí diez horas y pidí un café por la mañana.",
          "Anoche durmió diez horas y pidió un café por la mañana.",
        ],
        answerIndex: 3,
        hints: [
          "In the preterite *él/ella* form (the 'sole of the sandal'), *o → u* (*dormir*) and *e → i* (*pedir*).",
          "In *yo*, those verbs stay regular (*dormí, pedí* — NOT *durmí*!).",
        ],
        explanation:
          "**Anoche durmió diez horas y pidió un café por la mañana.** applies the *-ir* preterite sandal change (*o→u* → **durmió**, *e→i* → **pidió**) accurately in 3rd-person singular.",
      },
      {
        id: "four-tenses-grammar-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Compare Immediate Future vs Simple Future of hacer",
        question: "Which pair translates **\"I am going to do\"** and **\"I will do\"** in exact order?",
        options: [
          "voy a hacer / haré",
          "haré / voy a hacer",
          "voy hacer / haceré",
          "hago / hice",
        ],
        answerIndex: 0,
        hints: [
          "Immediate Future ('going to') uses *ir + a + infinitive*.",
          "Simple Future ('will') uses irregular stem *har-* + *-é*.",
        ],
        explanation:
          "**voy a hacer / haré** pairs the Immediate Future (*I am going to do*) with the Simple Future (*I will do*). *voy hacer* drops *a*, and *haceré* forgets the irregular stem **har-**.",
      },
      {
        id: "four-tenses-grammar-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Transform a single verb (salir) cleanly across all four tenses",
        question: "Which sequence shows **salir** (*yo*) in **Present → Preterite → Immediate Future → Simple Future**?",
        options: [
          "salo → salí → voy a salir → saliré",
          "salgo → salé → voy a salir → saldré",
          "salgo → salí → voy a salir → saldré",
          "salgo → salí → voy salir → saldré",
        ],
        answerIndex: 2,
        hints: [
          "Check all four traps: *yo-go* present (*salgo*), *-ir* preterite (*salí*), *a* in *voy a salir*, and Add-D future stem (*saldré*).",
          "Eliminate any sequence that drops *a* or uses an *-ar* preterite ending (*-é*).",
        ],
        explanation:
          "**salgo → salí → voy a salir → saldré** nails every single tense: *yo-go* present **salgo**, regular *-ir* preterite **salí**, immediate future **voy a salir**, and irregular Add-D future **saldré**.",
      },
      {
        id: "four-tenses-grammar-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Choose ser vs estar in present tense",
        question: "Complete accurately: «Mi hotel ___ moderno y bonito, pero ___ un poco lejos de la playa y hoy yo ___ cansado.»",
        options: [
          "está / es / soy",
          "es / está / estoy",
          "es / es / estoy",
          "está / está / soy",
        ],
        answerIndex: 1,
        hints: [
          "Use **ser** for inherent traits (*moderno y bonito*), and **estar** for location (*lejos de la playa*) and temporary states (*cansado*).",
          "Check the *yo* form of *estar* for the final gap.",
        ],
        explanation:
          "**es / está / estoy** uses **ser** (*es*) for permanent description and **estar** (*está* for location, *estoy* for feeling tired).",
      },
      {
        id: "four-tenses-grammar-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Audit a multi-tense translation for subtle errors",
        question: "Which Spanish sentence accurately translates \"Normally we eat healthily, yesterday we ate pizza, and next year we will eat more fruit\"?",
        options: [
          "Normalmente comemos sano, ayer comimos pizza y el año que viene comeremos más fruta.",
          "Normalmente comimos sano, ayer comemos pizza y el año que viene comerémos más fruta.",
          "Normalmente comemos sano, ayer comemos pizza y el año que viene vamos comer más fruta.",
          "Normalmente comemos sano, ayer comimos pizza y el año que viene comimos más fruta.",
        ],
        answerIndex: 0,
        hints: [
          "Check all three *nosotros* forms of *-er* verb *comer*: Present (*-emos*), Preterite (*-imos*), Simple Future (*-emos*, NO accent!).",
          "Notice that for *-er* verbs, Present *comemos* and Preterite *comimos* are DIFFERENT!",
        ],
        explanation:
          "**Normalmente comemos sano, ayer comimos pizza y el año que viene comeremos más fruta.** uses Present **comemos**, Preterite **comimos**, and unaccented Simple Future **comeremos**.",
      },
      {
        id: "four-tenses-grammar-m3-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Distinguish hace + time (ago) from desde hace (for)",
        question: "Translate into English: *«**Hace dos meses** compré una guitarra, pero toco el piano **desde hace cinco años**.»*",
        options: [
          "In two months I will buy a guitar, and five years ago I played piano.",
          "I have bought a guitar for two months, and five years ago I played piano.",
          "Two months ago I will buy a guitar, and I will play piano for five years.",
          "Two months ago I bought a guitar, but I have played the piano for five years.",
        ],
        answerIndex: 3,
        hints: [
          "**Hace + time + Preterite** means *'[time] ago'*. **Present + desde hace + time** means *'have been doing for [time]'*.",
          "Check both verbs: *compré* (Preterite) and *toco* (Present).",
        ],
        explanation:
          "**Two months ago I bought a guitar, but I have played the piano for five years.** accurately distinguishes *hace + time + preterite* (*ago*) from *present + desde hace + time* (*for [duration] up to now*).",
      },
      {
        id: "four-tenses-grammar-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Check all 10 core irregular future stems",
        question: "Which list contains **ONLY** valid Spanish Simple Future *él/ella* forms?",
        options: [
          "tendrá · hará · poderá · saldrá",
          "tendrá · hará · podrá · saldrá",
          "tendrá · hacerá · podrá · saldrá",
          "tenrá · hará · podrá · saliría",
        ],
        answerIndex: 1,
        hints: [
          "Test each of the four stems: *tener → tendr-*, *hacer → har-*, *poder → podr-*, *salir → saldr-*.",
          "Also check that none of the four slipped into the conditional (*-ía*)!",
        ],
        explanation:
          "**tendrá · hará · podrá · saldrá** uses all four irregular stems accurately with accented **-á**. *poderá*, *hacerá*, and *tenrá* are non-existent forms, and *saliría* is a broken conditional.",
      },
      {
        id: "four-tenses-grammar-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Verify accent marks on 4 closely related forms",
        question: "Choose the option that accurately matches ALL FOUR forms of **estudiar** (*tú*): Present · Preterite · Immediate Future · Simple Future.",
        options: [
          "estudias · estudiaste · vas estudiar · estudiarás",
          "estudias · estudiasté · vas a estudiar · estudiaras",
          "estudias · estudiaste · vas a estudiar · estudiarás",
          "estudiás · estudiaste · vas a estudiar · estudiarás",
        ],
        answerIndex: 2,
        hints: [
          "Check every single accent: does *tú* Preterite (*-aste*) take an accent? No! Does *tú* Simple Future (*-ás*) take an accent? Yes!",
          "Also verify the mandatory *a* inside *vas a estudiar*.",
        ],
        explanation:
          "**estudias · estudiaste · vas a estudiar · estudiarás** gets every single accent and preposition right: zero accent on *estudias* and *estudiaste*, mandatory *a* in *vas a estudiar*, and accented *-ás* in *estudiarás*.",
      },
      {
        id: "four-tenses-grammar-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Identify irregular preterite stems venir (vin-) and decir (dij-)",
        question: "Complete in the preterite: «Ayer mis amigos ___ (*venir*) a mi casa y me ___ (*decir*) una noticia genial.»",
        options: [
          "venieron / decieron",
          "vinieron / dijeron",
          "vinieron / dijieron",
          "vendrán / dirán",
        ],
        answerIndex: 1,
        hints: [
          "*venir* uses strong stem **vin-** (*vinieron*), and *decir* uses *j*-stem **dij-**.",
          "Watch the *j*-stem rule in *ellos* preterite: *-jeron* (NO *i* after *j* — *dijeron*, NOT *dijieron*!).",
        ],
        explanation:
          "**vinieron / dijeron** applies strong stems **vin-** and **dij-**, remembering that *j*-stem preterites (*dijeron, trajeron*) drop the *i* in *-eron*. *vendrán / dirán* are Simple Future.",
      },
      {
        id: "four-tenses-grammar-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Spot the best four-tense Year 9 exam conclusion",
        question: "Which short paragraph accurately uses **all four** Year 9 tenses (Present, Preterite, Immediate Future, Simple Future) with zero errors?",
        options: [
          "Normalmente corro por la mañana. Ayer jugué al tenis con Ana. Esta tarde voy a nadar y el año que viene haré un triatlón.",
          "Normalmente corro por la mañana. Ayer jugé al tenis con Ana. Esta tarde voy nadar y el año que viene haré un triatlón.",
          "Normalmente corrí por la mañana. Ayer juego al tenis con Ana. Esta tarde voy a nadar y el año que viene haceré un triatlón.",
          "Normalmente corro por la mañana. Ayer jugué al tenis con Ana. Esta tarde voy a nadar y el año que viene hice un triatlón.",
        ],
        answerIndex: 0,
        hints: [
          "Check every single verb: Present (*corro*), Preterite *-gar* (*jugué*), Immediate Future (*voy a nadar*), Simple Future irregular (*haré*).",
          "Eliminate any paragraph with *jugé*, missing *a* in *voy nadar*, *haceré*, or past *hice* with *el año que viene*.",
        ],
        explanation:
          "**Normalmente corro por la mañana. Ayer jugué al tenis con Ana. Esta tarde voy a nadar y el año que viene haré un triatlón.** cleanly integrates all four Year 9 tenses with exact spelling and accents.",
      },
      {
        id: "four-tenses-grammar-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Decode four tense markers inside a listening-style transcript",
        question:
          "Read Sara's message:\n\n*«Antes no me gustaba cocinar, pero el mes pasado hice un curso de cocina en Madrid y aprendí a preparar paella. Ahora cocino todos los domingos y este sábado voy a preparar tortilla española para mis amigos. Algún día tendré mi propio restaurante.»*\n\nWhich tense is used for **each** of these three italicised actions: *hice un curso*, *voy a preparar*, *tendré mi propio restaurante*?",
        options: [
          "Present → Preterite → Immediate Future",
          "Preterite → Simple Future → Immediate Future",
          "Immediate Future → Preterite → Simple Future",
          "Preterite → Immediate Future → Simple Future",
        ],
        answerIndex: 3,
        hints: [
          "Check *hice* (*hacer* + *el mes pasado*), *voy a preparar* (*ir + a + inf.*), and *tendré* (*tendr- + -é* + *algún día*).",
          "Match the exact order of the three actions.",
        ],
        explanation:
          "**Preterite → Immediate Future → Simple Future** matches *hice* (Preterite), *voy a preparar* (Immediate Future), and *tendré* (Simple Future).",
      },
      {
        id: "four-tenses-grammar-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Apply e→i boot rule on reflexive vestirse inside vs outside the boot",
        question: "Complete in the present tense with reflexive *vestirse* (*e→i*): «Por la mañana yo ___ rápido, pero nosotros ___ con uniforme.»",
        options: [
          "me vesto / nos vestimos",
          "me visto / nos vistimos",
          "me visto / nos vestimos",
          "me viesto / nos vestimos",
        ],
        answerIndex: 2,
        hints: [
          "*vestirse* is an *e→i* boot verb: change *e → i* inside the boot (*yo*), NOT *e → ie*.",
          "Remember *nosotros* sits outside the boot and keeps the original *e*!",
        ],
        explanation:
          "**me visto / nos vestimos** shifts *e → i* in *yo* (**me visto**) and keeps *nosotros* regular outside the boot (**nos vestimos**). Students often over-apply the stem change to *nosotros* (*nos vistimos*) or misclassify *vestirse* as *e→ie* (*me viesto*).",
      },
      {
        id: "four-tenses-grammar-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Use context to distinguish ir ('went') from ser ('was') in preterite",
        question: "In the sentence *«El verano pasado mi familia **fue** a Málaga y el hotel **fue** estupendo»*, what do the two uses of **fue** mean in exact order?",
        options: [
          "went / was",
          "was / went",
          "went / went",
          "was / will be",
        ],
        answerIndex: 0,
        hints: [
          "*ir* and *ser* share the exact same preterite form **fue**, so read what comes immediately after it.",
          "*fue a* + destination indicates movement (*ir*), while *fue* + adjective describes quality (*ser*).",
        ],
        explanation:
          "**went / was** decodes both uses from context: *fue a Málaga* (*ir* + *a* + place = **went**), whereas *fue estupendo* (*ser* + adjective = **was**). Reversing them ignores the preposition *a* signalling destination.",
      },
      {
        id: "four-tenses-grammar-m3-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Understand why Simple Future keeps the full infinitive intact",
        question: "Why do Simple Future endings (**-é, -ás, -á, -emos, -éis, -án**) attach directly to the **full infinitive** rather than a chopped stem?",
        options: [
          "Because Spanish forbids removing -ar, -er, or -ir in any future tense.",
          "Because the endings evolved from the present tense of the verb estar.",
          "Because keeping the infinitive avoids confusion with the present tense.",
          "Because the tense fused the full infinitive with present forms of haber.",
        ],
        answerIndex: 3,
        hints: [
          "Compare *-é, -ás, -á, -emos, -éis, -án* with the present tense of *haber* (*he, has, ha, hemos, habéis, han*).",
          "Think about how *hablar + he* ('I have to speak') merged over centuries into one word.",
        ],
        explanation:
          "**Because the tense fused the full infinitive with present forms of haber.** Historically, *hablar + he* merged into **hablaré**, leaving the full infinitive intact. Confusing *haber* with *estar* misses the clear resemblance to *he, has, ha, hemos, habéis, han*.",
      },
      {
        id: "four-tenses-grammar-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Transform hacer (nosotros) cleanly across all four core tenses",
        question: "Which sequence shows **hacer** (*nosotros*) in exact order: **Present → Preterite → Immediate Future → Simple Future**?",
        options: [
          "hacemos → hicimos → vamos hacer → haremos",
          "hacemos → hacimos → vamos a hacer → haremos",
          "hacemos → hicimos → vamos a hacer → haremos",
          "hacemos → hicimos → vamos a hacer → harémos",
        ],
        answerIndex: 2,
        hints: [
          "Check *hacer* in Preterite *nosotros* (strong stem **hic-** + *-imos*) and Simple Future *nosotros* (short stem **har-** + unaccented *-emos*).",
          "Verify that *vamos a hacer* includes the mandatory preposition **a**.",
        ],
        explanation:
          "**hacemos → hicimos → vamos a hacer → haremos** gets every checkpoint right: regular *nosotros* present **hacemos**, strong preterite **hicimos**, **vamos a hacer** with *a*, and unaccented Simple Future **haremos**. Traps include *hacimos*, dropping *a*, and putting an illegal accent on *harémos*.",
      },
      {
        id: "four-tenses-grammar-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Read a four-tense cinema message to verify exact past vs future facts",
        question:
          "Read Diego's message about films:\n\n*«A menudo veo películas de acción con mi hermano. El viernes pasado fuimos al cine nuevo del centro, pero las entradas fueron muy caras. Por eso, esta noche vamos a ver una comedia en casa y el mes que viene compraremos un proyector.»*\n\nWhich statement is **TRUE** according to Diego's message?",
        options: [
          "He plans to watch an action film at the new cinema tonight.",
          "They found the cinema tickets expensive last Friday.",
          "They already bought a projector for their house last month.",
          "He normally watches comedies with his brother at home.",
        ],
        answerIndex: 1,
        hints: [
          "Match each sentence to its time marker: *a menudo* (habit), *el viernes pasado* (past), *esta noche* (tonight), *el mes que viene* (next month).",
          "Check what *las entradas fueron muy caras* says about last Friday's cinema trip.",
        ],
        explanation:
          "**They found the cinema tickets expensive last Friday.** matches *El viernes pasado... las entradas fueron muy caras* (Preterite). The distractors deliberately scramble tenses: *compraremos* means they *will* buy a projector next month (not last month), and comedies are for *tonight* (*vamos a ver*), not his normal habit.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4 — Present & Preterite Precision
  // =========================================================================
  {
    id: "four-tenses-grammar-m4",
    title: "MCQ Paper 4 — Present & Preterite Precision",
    questions: [
      {
        id: "four-tenses-grammar-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Master Spain-standard vosotros present endings (-áis, -éis, -ís)",
        question: "In Spain, which row shows the accurate **vosotros** present-tense forms of *hablar*, *comer*, and *vivir*?",
        options: [
          "hablais · comeis · vivis",
          "habláis · comís · vivéis",
          "habláis · coméis · vivís",
          "hablamos · comemos · vivimos",
        ],
        answerIndex: 2,
        hints: [
          "All three *vosotros* present endings carry a written accent: *-áis* (-AR), *-éis* (-ER), and *-ís* (-IR).",
        ],
        explanation:
          "**habláis · coméis · vivís** applies the exact accented *vosotros* endings for *-ar*, *-er*, and *-ir*. Common slips are dropping all three accents (*hablais · comeis · vivis*) or swapping *-éis* and *-ís* between *-er* and *-ir* verbs.",
      },
      {
        id: "four-tenses-grammar-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "present-tense-mastery",
        strategy: "Apply o→ue boot rule on volver (tú inside vs vosotros outside)",
        question: "Complete in the present tense (*tú* and *vosotros* of *volver*): «¿A qué hora ___ tú a casa y cuándo ___ vosotros del colegio?»",
        options: [
          "vuelves / volvéis",
          "volves / vuelvéis",
          "vuelves / vuelvéis",
          "vuelvas / volvéis",
        ],
        answerIndex: 0,
        hints: [
          "*tú* sits inside the *o→ue* boot (*vuelves*), while *vosotros* sits outside (*volvéis*).",
        ],
        explanation:
          "**vuelves / volvéis** shifts *o → ue* inside the boot for *tú* and keeps the original *o* outside the boot for *vosotros*. A frequent exam mistake is stem-changing *vosotros* (*vuelvéis*) or using the subjunctive ending *-as* (*vuelvas*).",
      },
      {
        id: "four-tenses-grammar-m4-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Apply e→i boot changes on servir and repetir",
        question: "Complete in the present tense: «En este restaurante ___ (*servir*, *ellos*) paella casera y yo siempre ___ (*repetir*) el postre.»",
        options: [
          "serven / repeto",
          "sierven / repieto",
          "sirven / repeto",
          "sirven / repito",
        ],
        answerIndex: 3,
        hints: [
          "Both *servir* and *repetir* belong to the **e → i** boot family (like *pedir*).",
          "Both *ellos* and *yo* sit inside the boot, so both verbs change *e → i*.",
        ],
        explanation:
          "**sirven / repito** correctly applies *e → i* inside the boot for both *ellos* (*sirven*) and *yo* (*repito*). Many students confuse *e → i* verbs with the *e → ie* family and write non-existent forms like *sierven* or *repieto*.",
      },
      {
        id: "four-tenses-grammar-m4-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Recall irregular present yo forms of ir, ver, and poner",
        question: "Complete in the present tense (*yo*): «Los sábados ___ (*ir*) al mercado, ___ (*ver*) a mis vecinos y ___ (*poner*) la fruta en la mesa.»",
        options: [
          "vo / veo / pono",
          "voy / veo / pongo",
          "voy / vo / pongo",
          "fui / vi / puse",
        ],
        answerIndex: 1,
        hints: [
          "*Los sábados* signals a present-tense habit, NOT the preterite.",
          "Check all three irregular *yo* forms: *ir* (**voy**), *ver* (**veo** — keeps the *e*!), and *poner* (**pongo** — *yo-go*).",
        ],
        explanation:
          "**voy / veo / pongo** accurately conjugates all three irregular *yo* present forms. A common trap is chopping the *e* off *ver* (*vo*), forgetting *-go* on *poner* (*pono*), or shifting into preterite (*fui / vi / puse*) despite the habitual marker *Los sábados*.",
      },
      {
        id: "four-tenses-grammar-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Keep the -g- of yo-go verbs strictly in the yo form",
        question: "Complete in the present tense: «Yo ___ (*hacer*) ciclismo los martes, pero mi hermana ___ (*salir*) a correr.»",
        options: [
          "hago / sale",
          "hago / salge",
          "haco / sale",
          "hago / salgo",
        ],
        answerIndex: 0,
        hints: [
          "The *-g-* of a *yo-go* verb appears **ONLY** in the *yo* form!",
          "For *mi hermana* (*ella*), conjugate *salir* like a regular *-ir* verb.",
        ],
        explanation:
          "**hago / sale** uses *yo-go* **hago** for *yo* and regular *él/ella* **sale** for *mi hermana*. Students frequently over-extend the *-g-* into other persons (*salge*) or forget to switch away from *yo* (*salgo*).",
      },
      {
        id: "four-tenses-grammar-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Contrast vosotros (outside boot) vs ellos (inside boot) for querer",
        question: "Complete in the present tense (*querer*): «¿___ vosotros probar el gazpacho, o ___ ellos pedir ensalada?»",
        options: [
          "Quieréis / quieren",
          "Queréis / queren",
          "Queréis / quieren",
          "Quieréis / queren",
        ],
        answerIndex: 2,
        hints: [
          "*querer* is an *e→ie* boot verb: *vosotros* sits outside the boot (no *ie*!), whereas *ellos* sits inside.",
          "Check the accented *vosotros* *-er* ending **-éis**.",
        ],
        explanation:
          "**Queréis / quieren** keeps *vosotros* stem-unchanged outside the boot (**queréis**) and shifts *e → ie* inside the boot for *ellos* (**quieren**). Writing *Quieréis* is one of the highest-frequency Year 9 boot-verb errors.",
      },
      {
        id: "four-tenses-grammar-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Distinguish ser (traits) from estar (temporary state & location)",
        question: "Complete accurately in the present tense: «La sopa ___ muy caliente ahora, el camarero ___ muy amable y nosotros ___ en la terraza.»",
        options: [
          "es / está / somos",
          "está / está / somos",
          "es / es / estamos",
          "está / es / estamos",
        ],
        answerIndex: 3,
        hints: [
          "Use **estar** for temporary temperature/condition (*muy caliente ahora*) and physical location (*en la terraza*).",
          "Use **ser** for an inherent personality trait (*muy amable*).",
        ],
        explanation:
          "**está / es / estamos** matches *estar* with temporary condition (*está caliente ahora*) and location (*estamos en la terraza*), and *ser* with a character trait (*es amable*). Using *somos* for location is a classic *ser/estar* trap.",
      },
      {
        id: "four-tenses-grammar-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Apply o→ue boot rule on almorzar (él/ella vs nosotros)",
        question: "Complete in the present tense (*almorzar*): «En el instituto Elena ___ a la una, pero nosotros ___ a las dos.»",
        options: [
          "almorza / almuerzamos",
          "almuerza / almorzamos",
          "almuerza / almuerzamos",
          "almorzó / almorzamos",
        ],
        answerIndex: 1,
        hints: [
          "*almorzar* is an *o→ue* boot verb in the present tense.",
          "*Elena* (*ella*) sits inside the boot, while *nosotros* sits outside the boot.",
        ],
        explanation:
          "**almuerza / almorzamos** applies *o → ue* inside the boot (*almuerza*) and keeps *nosotros* regular outside (**almorzamos**). Writing *almuerzamos* wrongly stem-changes *nosotros*, and *almorzó* slips into the preterite.",
      },
      {
        id: "four-tenses-grammar-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "present-tense-mastery",
        strategy: "Use present tense + desde hace with 3rd-person subjects",
        question: "How do you translate \"My brother has played basketball for five years\" (and still plays) into natural Spanish?",
        options: [
          "Mi hermano jugó al baloncesto desde hace cinco años.",
          "Mi hermano jugará al baloncesto desde hace cinco años.",
          "Mi hermano juga al baloncesto desde hace cinco años.",
          "Mi hermano juega al baloncesto desde hace cinco años.",
        ],
        answerIndex: 3,
        hints: [
          "An action that began in the past and is still continuing takes **Present tense + desde hace**.",
          "Remember *jugar* is a *u→ue* boot verb in *él/ella* (**juega**).",
        ],
        explanation:
          "**Mi hermano juega al baloncesto desde hace cinco años.** combines the present tense (*juega*, *u→ue*) with **desde hace** for ongoing duration. The main traps are translating English *has played* with preterite *jugó* or forgetting the boot change (*juga*).",
      },
      {
        id: "four-tenses-grammar-m4-q10",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply regular -AR (-aron) and -ER/-IR (-ieron) ellos preterite endings",
        question: "Complete in the preterite (*ellos*): «El sábado pasado mis amigos ___ (*comprar*) ropa nueva y ___ (*comer*) churros.»",
        options: [
          "compraron / comieron",
          "comprieron / comaron",
          "compraban / comían",
          "compran / comen",
        ],
        answerIndex: 0,
        hints: [
          "Regular *ellos* preterite endings are **-aron** for *-ar* verbs and **-ieron** for *-er/-ir* verbs (no accents!).",
        ],
        explanation:
          "**compraron / comieron** matches regular *-ar* (**-aron**) and *-er* (**-ieron**) in the *ellos* preterite. Swapping the endings (*comprieron / comaron*) or slipping into present (*compran / comen*) loses the mark.",
      },
      {
        id: "four-tenses-grammar-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply -car → -qué and -gar → -gué on buscar and pagar",
        question: "Complete in the **yo** preterite: «Ayer ___ (*buscar*) unos vaqueros azules en la tienda y ___ (*pagar*) treinta euros.»",
        options: [
          "buscé / pagé",
          "busqué / pagé",
          "busqué / pagué",
          "busco / pago",
        ],
        answerIndex: 2,
        hints: [
          "Both *buscar* (*-car*) and *pagar* (*-gar*) trigger the *yo* preterite spelling guard.",
          "Write **-qué** for *-car* and **-gué** for *-gar* to preserve the hard *k* and *g* sounds.",
        ],
        explanation:
          "**busqué / pagué** preserves both hard consonant sounds before *-é* via *-car → -qué* and *-gar → -gué*. Writing *buscé* or *pagé* changes the pronunciation and is a classic Year 9 spelling slip.",
      },
      {
        id: "four-tenses-grammar-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Apply -gar → -gué and -zar → -cé on navegar and cruzar",
        question: "Complete in the **yo** preterite: «Durante el viaje ___ (*navegar*) por el río y ___ (*cruzar*) el puente antiguo.»",
        options: [
          "navegé / cruzé",
          "navegué / crucé",
          "navegué / cruzé",
          "navegó / cruzó",
        ],
        answerIndex: 1,
        hints: [
          "*navegar* ends in *-gar* (**-gué**) and *cruzar* ends in *-zar* (**-cé**).",
          "Check the final vowel: *yo* takes **-é**, whereas *él/ella* takes **-ó**.",
        ],
        explanation:
          "**navegué / crucé** applies *-gar → -gué* and *-zar → -cé* in *yo* preterite. Students often remember *-gué* on *navegué* but forget that a *-zar* verb never writes *-zé* (*cruzé* must become **crucé**).",
      },
      {
        id: "four-tenses-grammar-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Restrict -car/-gar/-zar spelling changes to the yo form ONLY",
        question: "Complete in the preterite: «Ayer tú ___ (*sacar*) una nota excelente y Marcos ___ (*llegar*) el primero.»",
        options: [
          "sacaste / llegó",
          "saquaste / lleguó",
          "sacaste / lleguó",
          "saqué / llegó",
        ],
        answerIndex: 0,
        hints: [
          "Before *-a* (*-aste*) and *-o* (*-ó*), *c* and *g* are ALREADY hard, so no spelling change is needed!",
          "Match each subject carefully: *tú* (*-aste*) and *Marcos* (*él*, *-ó*).",
        ],
        explanation:
          "**sacaste / llegó** keeps regular *c* and *g* because *-car/-gar/-zar* spelling changes happen ONLY before *-é* in the *yo* form. Writing *saquaste* or *lleguó* over-generalises the *yo* rule to other persons.",
      },
      {
        id: "four-tenses-grammar-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Conjugate strong zero-accent irregular preterites querer & poner",
        question: "Complete in the preterite: «Anoche yo ___ (*querer*) reservar una habitación, pero el hotel ___ (*poner*) un precio demasiado alto.»",
        options: [
          "querí / ponió",
          "quisé / pusó",
          "quiso / puse",
          "quise / puso",
        ],
        answerIndex: 3,
        hints: [
          "*querer* uses strong stem **quis-** and *poner* uses strong stem **pus-**.",
          "Strong irregular preterites take *-e* (*yo*) and *-o* (*él/ella*) with **ZERO written accents**!",
        ],
        explanation:
          "**quise / puso** pairs strong stems **quis-** (*yo*) and **pus-** (*él/ella*) with zero accents. Common pitfalls are regularising them (*querí / ponió*), adding illegal accents (*quisé / pusó*), or swapping *yo* and *él/ella* (*quiso / puse*).",
      },
      {
        id: "four-tenses-grammar-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Use unaccented vosotros preterite endings (-asteis, -isteis)",
        question: "Ask your Spanish cousins (*vosotros*) in the preterite: \"Did you all go (*ir*) to Córdoba and visit (*visitar*) the Mezquita?\"",
        options: [
          "¿Fuistéis a Córdoba y visitastéis la Mezquita?",
          "¿Fuisteis a Córdoba y visitasteis la Mezquita?",
          "¿Vais a Córdoba y visitáis la Mezquita?",
          "¿Fueron a Córdoba y visitaron la Mezquita?",
        ],
        answerIndex: 1,
        hints: [
          "In the preterite, *vosotros* endings are **-asteis** and **-isteis** — and unlike present *vosotros*, they take NO accent!",
          "Make sure the verb forms match *vosotros* rather than *ellos* or the present tense.",
        ],
        explanation:
          "**¿Fuisteis a Córdoba y visitasteis la Mezquita?** uses exact unaccented *vosotros* preterite forms **fuisteis** and **visitasteis**. Adding accents (*fuistéis / visitastéis*) by analogy with present *-áis/-éis* is a classic exam slip.",
      },
      {
        id: "four-tenses-grammar-m4-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "preterite-tense-mastery",
        strategy: "Check all three key forms of hacer in the preterite",
        question: "Which row shows **hacer** in the preterite for **yo · él/ella · nosotros** with 100% accurate spelling and accents?",
        options: [
          "hicé · hizó · hicimos",
          "hice · hico · hacimos",
          "hice · hizo · hicimos",
          "hizo · hice · hicimos",
        ],
        answerIndex: 2,
        hints: [
          "*hacer* is a strong irregular preterite with **zero written accents** on any form.",
          "Remember the *c → z* shift before *o* in *él/ella* (**hizo**) and stem **hic-** in *nosotros* (**hicimos**).",
        ],
        explanation:
          "**hice · hizo · hicimos** keeps zero accents throughout, applies *c → z* in *él/ella* (**hizo**), and uses stem **hic-** in *nosotros* (**hicimos**). Traps include adding regular preterite accents (*hicé / hizó*) or writing *hico / hacimos*.",
      },
      {
        id: "four-tenses-grammar-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Separate present yo (-o) from preterite él/ella (-ó)",
        question: "What is the exact difference in meaning between **compro** and **compró**?",
        options: [
          "compro = I bought · compró = I buy",
          "compro = I buy · compró = he/she bought",
          "compro = I buy · compró = I bought",
          "compro = he/she buys · compró = I will buy",
        ],
        answerIndex: 1,
        hints: [
          "Unaccented **-o** is *yo* present; accented **-ó** is *él/ella* preterite.",
          "Notice that BOTH the time frame AND the subject person change when that single accent appears!",
        ],
        explanation:
          "**compro = I buy · compró = he/she bought** captures the double shift caused by one accent mark: present *yo* (**compro**) versus preterite *él/ella* (**compró**). Students often wrongly think *compró* means *I bought* (which is **compré**).",
      },
      {
        id: "four-tenses-grammar-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Conjugate ver and dar in nosotros & ellos preterite with zero accents",
        question: "Complete in the preterite: «El domingo nosotros ___ (*ver*) una obra de teatro y nuestros padres nos ___ (*dar*) las entradas.»",
        options: [
          "vimos / dieron",
          "veímos / daron",
          "vímos / diéron",
          "vieron / dimos",
        ],
        answerIndex: 0,
        hints: [
          "Both *ver* and *dar* use *-er/-ir* preterite endings (**-imos, -ieron**) with ZERO written accents.",
          "Match *nosotros* (**vimos**) and *nuestros padres* (*ellos*, **dieron**).",
        ],
        explanation:
          "**vimos / dieron** applies *-er/-ir* preterite endings to both *ver* and *dar* with zero accents. A frequent error is treating *dar* as an *-ar* verb (*daron*), adding illegal accents (*vímos / diéron*), or reversing the two subjects (*vieron / dimos*).",
      },
      {
        id: "four-tenses-grammar-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "preterite-tense-mastery",
        strategy: "Restrict the -ir preterite sandal change to él/ella and ellos ONLY",
        question: "A Year 9 student wrote four preterite sentences for a past-tense homework sheet. Spot the **one** sentence with an incorrect verb conjugation:",
        options: [
          "Ayer pedí una ensalada mixta y mi amigo pidió paella.",
          "El martes estuve en el médico porque tuve dolor de garganta.",
          "Anoche mis padres durmieron mal por el ruido de la calle.",
          "La semana pasada pidí un uniforme nuevo en la tienda escolar.",
        ],
        answerIndex: 3,
        hints: [
          "Remember *-ir* sandal verbs (*pedir, dormir*) shift *e→i* or *o→u* ONLY in 3rd person (*él/ella, ellos/ellas*).",
          "Check every *yo* preterite form carefully — did one verb change its stem vowel when it shouldn't?",
        ],
        explanation:
          "**La semana pasada pidí un uniforme nuevo en la tienda escolar.** is flawed because *pedir* stays regular in *yo* preterite (**pedí**); the *e → i* sandal shift occurs ONLY in *él/ella* (**pidió**) and *ellos* (**pidieron**).",
      },
      {
        id: "four-tenses-grammar-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "present-tense-mastery",
        strategy: "Analyse hybrid yo-go + e→ie boot structure in venir",
        question: "Compare *yo **vengo***, *tú **vienes***, and *nosotros **venimos***. Which grammatical explanation is completely accurate?",
        options: [
          "venir is a regular -ir verb in yo and an o→ue boot verb in tú.",
          "venir is a yo-go verb in all six persons and drops the -g- in nosotros.",
          "venir is yo-go in yo, an e→ie boot verb in tú, and regular outside the boot.",
          "venir changes e→ie in all plural forms while keeping yo completely regular.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the three patterns shown: *-go* in *yo*, *e → ie* in *tú*, and unchanged *ven-* + *-imos* in *nosotros*.",
          "Remember *tener* follows the exact same hybrid pattern (*tengo, tienes, tenemos*).",
        ],
        explanation:
          "**venir is yo-go in yo, an e→ie boot verb in tú, and regular outside the boot.** accurately explains *vengo*, *vienes*, and *venimos*. Saying *venir* is *yo-go* in all six persons or changes *e→ie* in all plural forms contradicts the boot rule.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5 — Future Mastery & Irregular Stems
  // =========================================================================
  {
    id: "four-tenses-grammar-m5",
    title: "MCQ Paper 5 — Future Mastery & Irregular Stems",
    questions: [
      {
        id: "four-tenses-grammar-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "immediate-vs-simple-future",
        strategy: "Form él/ella Immediate Future with mandatory 'a' + infinitive",
        question: "Complete using the **Immediate Future**: «Esta semana mi primo ___ (*dejar*) de beber refrescos azucarados.»",
        options: [
          "va dejar",
          "va a dejar",
          "va a deja",
          "voy a dejar",
        ],
        answerIndex: 1,
        hints: [
          "Match *mi primo* (*él*) to present *ir* (**va**), then add **a** + unchanged infinitive.",
        ],
        explanation:
          "**va a dejar** pairs 3rd-person singular **va** with mandatory **a** and unchanged infinitive **dejar**. Common slips include omitting *a* (*va dejar*), conjugating the second verb (*va a deja*), or leaving *ir* in the *yo* form (*voy a dejar*).",
      },
      {
        id: "four-tenses-grammar-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "immediate-vs-simple-future",
        strategy: "Keep full -IR infinitives intact in Simple Future",
        question: "Complete in the **Simple Future**: «En el futuro Ana ___ (*vivir*) en Valencia y sus padres ___ (*escribir*) un libro.»",
        options: [
          "viverá / escriberán",
          "vivira / escribiran",
          "vivió / escribieron",
          "vivirá / escribirán",
        ],
        answerIndex: 3,
        hints: [
          "Attach accented **-á** (*él/ella*) and **-án** (*ellos*) directly onto the full infinitives *vivir* and *escribir*.",
        ],
        explanation:
          "**vivirá / escribirán** keeps both full *-ir* infinitives intact and adds accented **-á** and **-án**. Students often swap *-ir* to *-er* (*viverá / escriberán*), omit accents (*vivira / escribiran*), or write preterite (*vivió / escribieron*).",
      },
      {
        id: "four-tenses-grammar-m5-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Place 'no' directly before the conjugated verb ir in Immediate Future",
        question: "How do you accurately say \"Tomorrow I am not going to wear (*llevar*) the school uniform\" in Spanish?",
        options: [
          "Mañana no voy a llevar el uniforme escolar.",
          "Mañana voy a no llevar el uniforme escolar.",
          "Mañana no voy llevar el uniforme escolar.",
          "Mañana no voy a llevo el uniforme escolar.",
        ],
        answerIndex: 0,
        hints: [
          "In Spanish negative sentences, **no** sits immediately BEFORE the conjugated verb (*voy*).",
          "Keep both **a** and the unchanged infinitive *llevar*.",
        ],
        explanation:
          "**Mañana no voy a llevar el uniforme escolar.** puts **no** directly before **voy** and keeps **a + infinitive**. Traps include *voy a no llevar*, which means 'I am going to NOT wear' (a deliberate choice) rather than the standard negative, dropping *a* (*no voy llevar*), or conjugating *llevo*.",
      },
      {
        id: "four-tenses-grammar-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Use ir + a + ir cleanly for 'going to go'",
        question: "Translate accurately using the **Immediate Future**: \"This Sunday we are going to go to the street market.\"",
        options: [
          "Este domingo vamos ir al mercadillo.",
          "Este domingo iremos a ir al mercadillo.",
          "Este domingo vamos a ir al mercadillo.",
          "Este domingo vamos a vamos al mercadillo.",
        ],
        answerIndex: 2,
        hints: [
          "Even when the second verb is *ir* itself, follow the exact same formula: **vamos + a + ir**.",
          "Never conjugate the second verb and never drop the preposition **a**.",
        ],
        explanation:
          "**Este domingo vamos a ir al mercadillo.** follows **ir (present) + a + infinitive** cleanly. Learners often hesitate at repeating *ir* and write broken blends like *vamos ir*, *iremos a ir*, or *vamos a vamos*.",
      },
      {
        id: "four-tenses-grammar-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Match reflexive pronoun nos with nosotros in Immediate Future",
        question: "Which sentence accurately translates \"Tonight we are going to go to bed (*acostarse*) early\"?",
        options: [
          "Esta noche vamos acostarnos temprano.",
          "Esta noche vamos a acostamos temprano.",
          "Esta noche vamos a acostarse temprano.",
          "Esta noche vamos a acostarnos temprano.",
        ],
        answerIndex: 3,
        hints: [
          "Keep **a** + infinitive *acostar-*, and change the attached reflexive pronoun *-se* to match *nosotros* (**-nos**).",
          "Never conjugate the second verb (*acostamos*) after *vamos a*!",
        ],
        explanation:
          "**Esta noche vamos a acostarnos temprano.** (or *Nos vamos a acostar*) keeps *vamos + a + infinitive* and matches **nos** to *nosotros*. Leaving *-se* unchanged (*acostarse*) or dropping *a* (*vamos acostarnos*) costs accuracy marks.",
      },
      {
        id: "four-tenses-grammar-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Recall all four Drop-E irregular Simple Future stems",
        question: "Which set shows **all four** \"Drop-E\" irregular Simple Future stems accurately?",
        options: [
          "poder- · querer- · saber- · haber-",
          "podr- · querr- · sabr- · habr-",
          "pond- · querr- · sabr- · habr-",
          "podr- · quer- · sabr- · har-",
        ],
        answerIndex: 1,
        hints: [
          "Drop the *-e-* from *poder, querer, saber,* and *haber* — leaving double *-rr-* in *querer*!",
          "Watch out: *har-* belongs to *hacer*, NOT *haber*, and *pondr-* belongs to *poner*, NOT *poder*.",
        ],
        explanation:
          "**podr- · querr- · sabr- · habr-** drops the *-e-* from *poder, querer, saber,* and *haber*. Frequent traps are dropping an *r* in *quer-* instead of double **querr-**, or confusing *habr-* (*haber*) with *har-* (*hacer*).",
      },
      {
        id: "four-tenses-grammar-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Apply Add-D irregular future stems pondr- and saldr- for tú",
        question: "Complete in the Simple Future (*tú*): «El lunes ___ (*poner*) la maleta en el coche y ___ (*salir*) a las seis.»",
        options: [
          "ponerás / salirás",
          "pondras / saldras",
          "pondrás / saldrás",
          "pusiste / saliste",
        ],
        answerIndex: 2,
        hints: [
          "Both *poner* and *salir* belong to the Add-D future stem group (**pondr-** and **saldr-**).",
          "Attach the accented *tú* Simple Future ending **-ás**.",
        ],
        explanation:
          "**pondrás / saldrás** pairs Add-D stems **pondr-** and **saldr-** with accented **-ás**. Treating them as regular (*ponerás / salirás*) or dropping the required accent (*pondras / saldras*) are the two biggest traps.",
      },
      {
        id: "four-tenses-grammar-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Apply Short-2 irregular future stems har- and dir- for ellos",
        question: "Complete in the Simple Future (*ellos*): «Los médicos ___ (*hacer*) unas pruebas y te ___ (*decir*) el tratamiento.»",
        options: [
          "harán / dirán",
          "hacerán / decirán",
          "haran / diran",
          "hicieron / dijeron",
        ],
        answerIndex: 0,
        hints: [
          "*hacer* and *decir* are the Short-2 irregular future stems (**har-** and **dir-**).",
          "Attach the accented *ellos* Simple Future ending **-án**.",
        ],
        explanation:
          "**harán / dirán** combines Short-2 stems **har-** and **dir-** with accented **-án**. Writing *hacerán / decirán* ignores the irregular stems, *haran / diran* omit mandatory accents, and *hicieron / dijeron* shift into the preterite.",
      },
      {
        id: "four-tenses-grammar-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Pair Add-D future stems vendr- & tendr- with unaccented -emos",
        question: "Complete in the Simple Future (*nosotros*): «El próximo mes ___ (*venir*) en tren y ___ (*tener*) más tiempo para visitar museos.»",
        options: [
          "vendrémos / tendrémos",
          "vendremos / tendremos",
          "veniremos / teneremos",
          "vinimos / tuvimos",
        ],
        answerIndex: 1,
        hints: [
          "Use Add-D stems **vendr-** (*venir*) and **tendr-** (*tener*).",
          "Remember the 5-out-of-6 accent rule: Simple Future *nosotros* (**-emos**) NEVER takes an accent!",
        ],
        explanation:
          "**vendremos / tendremos** combines Add-D stems **vendr-** and **tendr-** with unaccented **-emos**. Adding accents (*vendrémos / tendrémos*) or forgetting the Add-D stem change (*veniremos / teneremos*) are both high-frequency exam errors.",
      },
      {
        id: "four-tenses-grammar-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Combine Drop-E future stems with accented vosotros ending -éis",
        question: "Complete in the Simple Future (*vosotros*): «Con mucha práctica, ___ (*poder*) hablar mejor y ___ (*saber*) más vocabulario.»",
        options: [
          "podreis / sabreis",
          "poderéis / saberéis",
          "podéis / sabéis",
          "podréis / sabréis",
        ],
        answerIndex: 3,
        hints: [
          "Drop the *-e-* from *poder* (**podr-**) and *saber* (**sabr-**).",
          "Attach the accented *vosotros* Simple Future ending **-éis**.",
        ],
        explanation:
          "**podréis / sabréis** pairs Drop-E stems **podr-** and **sabr-** with accented **-éis**. Traps include omitting the accent (*podreis / sabreis*), forgetting the irregular stems (*poderéis / saberéis*), or leaving both verbs in the present (*podéis / sabéis*).",
      },
      {
        id: "four-tenses-grammar-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Remember ser and ir are 100% regular in Simple Future",
        question: "Complete in the Simple Future (*nosotros*): «En el futuro ___ (*ser*) más sanos y ___ (*ir*) al gimnasio tres veces por semana.»",
        options: [
          "seremos / iremos",
          "serémos / irémos",
          "somos / vamos",
          "fuimos / fuimos",
        ],
        answerIndex: 0,
        hints: [
          "*ser* and *ir* are completely REGULAR in the Simple Future: full infinitive + **-emos**.",
          "Remember *-emos* is the ONE Simple Future ending with zero written accent.",
        ],
        explanation:
          "**seremos / iremos** attaches unaccented **-emos** directly onto full infinitives *ser* and *ir*. Students often add illegal accents (*serémos / irémos*) or fall back on present (*somos / vamos*) or preterite (*fuimos*).",
      },
      {
        id: "four-tenses-grammar-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Keep impersonal habrá singular even before plural nouns",
        question: "How do you translate \"Next summer there will be lots of tourists on the coast\" into accurate Spanish?",
        options: [
          "El próximo verano haberá muchos turistas en la costa.",
          "El próximo verano habrán muchos turistas en la costa.",
          "El próximo verano habrá muchos turistas en la costa.",
          "El próximo verano hay muchos turistas en la costa.",
        ],
        answerIndex: 2,
        hints: [
          "Just like *hay* ('there is/there are'), impersonal **habrá** ('there will be') stays 3rd-person singular even with plural nouns!",
          "*haber* uses the Drop-E irregular stem **habr-**.",
        ],
        explanation:
          "**El próximo verano habrá muchos turistas en la costa.** uses impersonal **habrá** (*habr-* + *-á*), which never becomes plural (*habrán*) in standard Spanish. Writing *haberá* misses the Drop-E stem, and *hay* is present tense.",
      },
      {
        id: "four-tenses-grammar-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "immediate-vs-simple-future",
        strategy: "Distinguish communicative functions of Simple vs Immediate Future",
        question: "According to Spanish usage, when do speakers prefer the **Simple Future** (*lloverá, estudiaré, tendré*) over the **Immediate Future** (*voy a…*)?",
        options: [
          "Only when the subject of the sentence is nosotros or vosotros.",
          "Whenever a sentence includes an irregular verb like tener or hacer.",
          "Whenever an action happened yesterday and has finished completely.",
          "For long-term ambitions, resolutions, promises, and weather forecasts.",
        ],
        answerIndex: 3,
        hints: [
          "Contrast *esta tarde voy a ver una peli* (definite near plan) with *lloverá mañana* and *el año que viene tendré más energía*.",
          "Think about what time horizon and functions belong to *will…* in Spanish.",
        ],
        explanation:
          "**For long-term ambitions, resolutions, promises, and weather forecasts.** accurately captures Simple Future usage, whereas the Immediate Future expresses definite near-term plans. Claiming it depends on person or irregular verbs is a misconception — *voy a tener* and *voy a hacer* are completely natural!",
      },
      {
        id: "four-tenses-grammar-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Apply Spanish stress rules to explain unaccented -emos",
        question: "Why does **tendremos** carry **no written accent**, whereas **tendré**, **tendrás**, and **tendrán** all require one?",
        options: [
          "Words ending in -s naturally stress the second-to-last syllable (ten-DRE-mos).",
          "Irregular Spanish future stems drop all written accents in plural forms.",
          "The ending -emos is identical to the present tense so accents are banned.",
          "Words with three syllables never take a written accent in Spanish.",
        ],
        answerIndex: 0,
        hints: [
          "Say *ten-DRE-mos* aloud versus *ten-DRÉ*, *ten-DRÁS*, and *ten-DRÁN*.",
          "In Spanish, words ending in a vowel, *-n*, or *-s* naturally carry stress on the second-to-last syllable.",
        ],
        explanation:
          "**Words ending in -s naturally stress the second-to-last syllable (ten-DRE-mos).** Because stress already falls naturally on *-DRE-*, no tilde is needed — whereas *tendré, tendrás,* and *tendrán* stress the final syllable and must be marked. Plural *tendrán* and *tendréis* still take accents, disproving the plural-ban myth.",
      },
      {
        id: "four-tenses-grammar-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Separate double-r querr- from pondr- and podr-",
        question: "Which sentence spells **both** irregular Simple Future verbs with 100% accuracy?",
        options: [
          "Algún día queré visitar Toledo y pondré las fotos en mi blog.",
          "Algún día querré visitar Toledo y podré las fotos en mi blog.",
          "Algún día querré visitar Toledo y pondré las fotos en mi blog.",
          "Algún día querré visitar Toledo y poneré las fotos en mi blog.",
        ],
        answerIndex: 2,
        hints: [
          "Check double *-rr-* in *querer* (**querré**) and the *-n-* inside *poner* (**pondré** = I will put).",
          "Watch out for the look-alike trap: *podré* means *I will be able to* (*poder*), NOT *I will put* (*poner*)!",
        ],
        explanation:
          "**Algún día querré visitar Toledo y pondré las fotos en mi blog.** nails double-r **querré** (*querer*) and Add-D **pondré** (*poner*). A classic trap is confusing *pondré* (*poner*) with *podré* (*poder*) or dropping one *r* in *queré*.",
      },
      {
        id: "four-tenses-grammar-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Distinguish regular daré (dar) from irregular diré (decir)",
        question: "Complete in the Simple Future (*yo*): «Mañana le ___ (*dar*) el regalo a Sofía y le ___ (*decir*) feliz cumpleaños.»",
        options: [
          "diré / daré",
          "daré / diré",
          "daré / deciré",
          "di / dije",
        ],
        answerIndex: 1,
        hints: [
          "*dar* is 100% REGULAR in the Simple Future (full infinitive *dar* + *-é*), while *decir* uses Short-2 stem **dir-**.",
          "Check the exact order: *give* first, *say* second!",
        ],
        explanation:
          "**daré / diré** pairs regular Simple Future **daré** (*I will give*) with Short-2 irregular **diré** (*I will say*). Students frequently mix up *daré* and *diré* because they differ by only one vowel, or regularise *decir* as *deciré*.",
      },
      {
        id: "four-tenses-grammar-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Conjugate reflexive vestirse in Simple Future without present stem change",
        question: "Complete in the **Simple Future** (*él* of *vestirse*): «Para la boda, mi hermano ___ con un traje elegante.»",
        options: [
          "se vestirá",
          "se vistirá",
          "vestiráse",
          "se va vestir",
        ],
        answerIndex: 0,
        hints: [
          "Place the reflexive pronoun **se** directly BEFORE the conjugated Simple Future verb.",
          "Does the present-tense *e→i* boot change ever carry over into the Simple Future? No!",
        ],
        explanation:
          "**se vestirá** puts **se** before the Simple Future verb and keeps the full infinitive **vestir** + **-á** with zero stem change. Importing the present boot vowel (*se vistirá*) or attaching *se* onto a conjugated verb (*vestiráse*) are common errors.",
      },
      {
        id: "four-tenses-grammar-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Apply the R-Test to verify Preterite vs Simple Future order",
        question: "Which pair of *yo* verb forms puts **Preterite first** and **Simple Future second**?",
        options: [
          "estudiaré / estudié",
          "bebo / beberé",
          "estudié / estudiaré",
          "estudió / estudiará",
        ],
        answerIndex: 2,
        hints: [
          "Remember the R-Test: infinitive ending gone before *-é* = Preterite; whole infinitive kept before *-é* = Simple Future.",
          "Verify that BOTH forms are *yo* (not *él/ella*!) and that Preterite comes FIRST.",
        ],
        explanation:
          "**estudié / estudiaré** puts *yo* Preterite (**estudié**, infinitive ending gone before *-é*) first and *yo* Simple Future (**estudiaré**, full infinitive + *-é*) second. Distractors flip the order (*estudiaré / estudié*), use present (*bebo*), or shift to *él/ella* (*estudió / estudiará*).",
      },
      {
        id: "four-tenses-grammar-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Audit Simple Future sentences for missing accents on -éis",
        question: "Proofread these four Simple Future predictions written by a Spanish class. Which sentence contains a verb or accent mistake?",
        options: [
          "El año que viene iremos a Sevilla y veremos la Giralda.",
          "Pronto tu hermana y tú tendreis una fiesta en el jardín.",
          "En el futuro comeremos más verdura y haremos natación.",
          "Mañana habrá tormenta por la tarde y no saldré de casa.",
        ],
        answerIndex: 1,
        hints: [
          "Apply the 5-out-of-6 accent rule to EVERY Simple Future verb in all four sentences.",
          "Look closely at the *vosotros* verb for *tu hermana y tú* — does *-éis* need an accent?",
        ],
        explanation:
          "**Pronto tu hermana y tú tendreis una fiesta en el jardín.** is flawed because *vosotros* Simple Future (**-éis**) requires a written accent — it must be **tendréis**. Only *-emos* (*iremos, veremos, comeremos, haremos*) gets a free pass without an accent.",
      },
      {
        id: "four-tenses-grammar-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "immediate-vs-simple-future",
        strategy: "Separate Immediate Future plans from Simple Future resolutions in a text",
        question:
          "Read Marta's message to her friend:\n\n*«Esta tarde voy a comprar fruta fresca en el mercado y voy a preparar una cena ligera. Sin embargo, el próximo trimestre haré judo los jueves, dormiré ocho horas cada noche y tendré mucha más energía.»*\n\nWhich activities are expressed in the **Simple Future** rather than the Immediate Future?",
        options: [
          "Buying fresh fruit at the market and cooking a light dinner",
          "Buying fresh fruit at the market and sleeping eight hours a night",
          "Cooking a light dinner and doing judo on Thursdays",
          "Doing judo on Thursdays, sleeping eight hours, and having more energy",
        ],
        answerIndex: 3,
        hints: [
          "Immediate Future uses *voy a + infinitive* (*voy a comprar, voy a preparar*).",
          "Simple Future uses one-word verbs ending in *-é* (*haré, dormiré, tendré*) anchored by *el próximo trimestre*.",
        ],
        explanation:
          "**Doing judo on Thursdays, sleeping eight hours, and having more energy** matches the three Simple Future verbs **haré**, **dormiré**, and **tendré**. Buying fruit (*voy a comprar*) and preparing dinner (*voy a preparar*) are immediate plans for this afternoon.",
      },
    ],
  },

  // =========================================================================
  // PAPER M6 — Full Four-Tense Exam Mastery
  // =========================================================================
  {
    id: "four-tenses-grammar-m6",
    title: "MCQ Paper 6 — Full Four-Tense Exam Mastery",
    questions: [
      {
        id: "four-tenses-grammar-m6-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Transform ver (yo) cleanly across all four time markers",
        question: "Which sequence of *yo* forms of **ver** matches: *todos los días · anoche · esta tarde · en el futuro*?",
        options: [
          "veo · ví · voy a ver · veré",
          "vo · vi · voy a ver · veré",
          "veo · vi · voy ver · veré",
          "veo · vi · voy a ver · veré",
        ],
        answerIndex: 3,
        hints: [
          "Check four checkpoints: irregular *yo* present **veo**, zero-accent monosyllable **vi**, mandatory **a** in *voy a ver*, and regular **veré**.",
          "Eliminate any choice with an illegal accent on *vi* or a missing *a*.",
        ],
        explanation:
          "**veo · vi · voy a ver · veré** nails every form: irregular present **veo**, zero-accent preterite **vi**, **voy a ver** with *a*, and regular Simple Future **veré**. Writing *ví*, *vo*, or *voy ver* are classic Year 9 slips.",
      },
      {
        id: "four-tenses-grammar-m6-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Keep u→ue in Present and -gar → -gué in Preterite separate for jugar",
        question: "Choose the spotless 4-tense sequence for **jugar** (*yo*): **Present → Preterite → Immediate Future → Simple Future**.",
        options: [
          "juego → jugé → voy a jugar → jugaré",
          "juego → jugué → voy a jugar → jugaré",
          "juego → juegué → voy a jugar → jugaré",
          "jugo → jugué → voy a jugar → jugaré",
        ],
        answerIndex: 1,
        hints: [
          "In Present, *jugar* shifts *u→ue* (**juego**); in Preterite, it drops *ue* and applies *-gar → -gué* (**jugué**).",
          "Both future tenses use the full infinitive *jugar* with no stem change.",
        ],
        explanation:
          "**juego → jugué → voy a jugar → jugaré** keeps the *u→ue* boot strictly in Present (**juego**) and applies *-gar → -gué* in Preterite (**jugué**). Merging both rules into *juegué* or forgetting *u* in *jugé* are top exam traps.",
      },
      {
        id: "four-tenses-grammar-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Maintain consistent Preterite verbs inside one past clause",
        question: "Complete cleanly without drifting out of the past time frame: «El sábado pasado fui al restaurante con mis tíos, ___ (*pedir*) gazpacho y ___ (*pagar*) la cuenta.»",
        options: [
          "pido / pago",
          "pedí / pagé",
          "pedí / pagué",
          "pidí / pagué",
        ],
        answerIndex: 2,
        hints: [
          "All three actions happened *El sábado pasado*, so keep every verb in the *yo* Preterite!",
          "Remember *pedir* stays **pedí** in *yo* preterite (no *i* shift!) and *pagar* applies *-gar → -gué*.",
        ],
        explanation:
          "**pedí / pagué** stays anchored in the *yo* preterite: regular **pedí** (sandal shift only hits *él/ellos*) and *-gar → -gué* **pagué**. Common errors are drifting back to present (*pido / pago*), writing *pidí*, or forgetting *u* in *pagé*.",
      },
      {
        id: "four-tenses-grammar-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Contrast hace + time (ago) with desde hace + time (for)",
        question: "Complete accurately: «___ (*two weeks ago*) me torcí el tobillo, pero practico natación ___ (*for three years*).»",
        options: [
          "Hace dos semanas / desde hace tres años",
          "Desde hace dos semanas / hace tres años",
          "Hace dos semanas / hace tres años",
          "En dos semanas / desde hace tres años",
        ],
        answerIndex: 0,
        hints: [
          "**Hace + time + Preterite** translates *'[time] ago'* (*me torcí* = I sprained).",
          "**Present tense + desde hace + time** translates *'have been doing for [time]'* (*practico*).",
        ],
        explanation:
          "**Hace dos semanas / desde hace tres años** pairs *hace + time* with completed past *me torcí* (*ago*) and *desde hace + time* with ongoing present *practico* (*for three years*). Swapping them confuses a one-off past event with an ongoing habit.",
      },
      {
        id: "four-tenses-grammar-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Select a cause-and-effect connective to pivot from Preterite to Near Future",
        question: "Which connective best links a past problem to a near-future solution in: *«Ayer dormí solo cinco horas; ___, esta noche voy a acostarme a las nueve.»*",
        options: [
          "normalmente",
          "por eso",
          "anteayer",
          "desde hace",
        ],
        answerIndex: 1,
        hints: [
          "The second clause (*tonight I am going to go to bed at nine*) is the direct **result** of sleeping only five hours yesterday.",
          "Look for the Spanish connective meaning *'therefore / that is why'*.",
        ],
        explanation:
          "**por eso** (*therefore / that is why*) creates a logical bridge from a past cause (*ayer dormí solo cinco horas*) to a future action (*esta noche voy a acostarme*). *normalmente*, *anteayer*, and *desde hace* are time expressions, not cause-and-effect connectives, so they cannot link the problem to its solution.",
      },
      {
        id: "four-tenses-grammar-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Read a multi-tense hotel review to distinguish past, present & future",
        question:
          "Read Lucas's hotel review:\n\n*«El hotel está muy cerca de la playa y el personal es amable. Sin embargo, anoche hubo mucho ruido en el pasillo y no pude dormir bien. Hoy voy a hablar con la recepción y el próximo verano elegiré un hotel más tranquilo.»*\n\nWhich action has **NOT** happened yet?",
        options: [
          "There was a lot of noise in the corridor",
          "Lucas could not sleep well last night",
          "The hotel is located close to the beach",
          "Speaking to reception and choosing a quieter hotel",
        ],
        answerIndex: 3,
        hints: [
          "Scan the final sentence for both future structures: Immediate Future (*voy a hablar*) and Simple Future (*elegiré*).",
          "Check which events use Preterite (*hubo, pude*) or Present (*está, es*).",
        ],
        explanation:
          "**Speaking to reception and choosing a quieter hotel** matches Immediate Future **voy a hablar** and Simple Future **elegiré** — both lie in the future. Noise (*hubo*) and poor sleep (*no pude*) already happened *anoche*, and the location (*está*) is a current fact.",
      },
      {
        id: "four-tenses-grammar-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Compare -ER vs -AR nosotros forms across Present and Preterite",
        question: "Look at *«Compramos recuerdos»* vs *«Comemos / Comimos tapas»*. Why is **comemos / comimos** NEVER ambiguous between Present and Preterite, unlike **compramos**?",
        options: [
          "Regular -er verbs use -emos in Present and -imos in Preterite.",
          "Regular -er verbs always carry a written accent in the Preterite.",
          "Regular -ar verbs never use a nosotros form in the Preterite.",
          "Regular -er verbs switch to irregular stems in the Preterite.",
        ],
        answerIndex: 0,
        hints: [
          "Compare the exact *nosotros* endings of *comer* in the Present table (*-emos*) and Preterite table (*-imos*).",
          "Notice that *-ar* (*-amos / -amos*) and *-ir* (*-imos / -imos*) stay identical, whereas *-er* changes vowel!",
        ],
        explanation:
          "**Regular -er verbs use -emos in Present and -imos in Preterite.** That vowel switch (*comemos* vs *comimos*) distinguishes the tenses immediately without relying solely on time markers. Claiming *-er* verbs take an accent on *nosotros* is false (*comimos* has zero accent).",
      },
      {
        id: "four-tenses-grammar-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Transform ir (ellos) cleanly across all four tenses",
        question: "Which sequence gives **ir** (*ellos*) in exact order: **Present → Preterite → Immediate Future → Simple Future**?",
        options: [
          "van → fueron → van ir → irán",
          "van → fuimos → van a ir → irán",
          "van → fueron → van a ir → irán",
          "van → fueron → van a ir → iran",
        ],
        answerIndex: 2,
        hints: [
          "Verify all four *ellos* forms: Present **van**, Preterite **fueron**, Immediate Future **van a ir**, Simple Future **irán**.",
          "Check both the mandatory preposition *a* and the accent on *-án*!",
        ],
        explanation:
          "**van → fueron → van a ir → irán** accurately conjugates *ir* for *ellos* across all four tenses. Traps include dropping *a* (*van ir*), switching person to *nosotros* (*fuimos*), or omitting the accent on *iran*.",
      },
      {
        id: "four-tenses-grammar-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Translate a three-tense shopping sentence with exact accents & reflexives",
        question: "Which Spanish sentence accurately translates \"Normally I wear (*llevar*) trainers, yesterday I bought (*comprar*) boots, and tomorrow I am going to try on (*probarse*) a coat\"?",
        options: [
          "Normalmente llevo zapatillas, ayer compré botas y mañana voy a probarme un abrigo.",
          "Normalmente llevé zapatillas, ayer compro botas y mañana voy a probarme un abrigo.",
          "Normalmente llevo zapatillas, ayer compró botas y mañana voy probarme un abrigo.",
          "Normalmente llevo zapatillas, ayer compraré botas y mañana voy a probarme un abrigo.",
        ],
        answerIndex: 0,
        hints: [
          "Check each *yo* verb against its time clue: *normalmente* (**llevo**), *ayer* (**compré**), *mañana* (**voy a probarme**).",
          "Watch out for *compró* (*he/she bought*) and *compraré* (*I will buy*) as classic traps!",
        ],
        explanation:
          "**Normalmente llevo zapatillas, ayer compré botas y mañana voy a probarme un abrigo.** aligns Present **llevo**, Preterite *yo* **compré**, and reflexive Immediate Future **voy a probarme**. Distractors swap Present/Preterite, shift to 3rd-person *compró* + drop *a*, or use Simple Future *compraré* after *ayer*.",
      },
      {
        id: "four-tenses-grammar-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "mixing-four-tenses",
        strategy: "Decode person and tense shifts across three clauses",
        question: "Translate accurately into English: *«Todos los sábados cocino pasta, ayer mi abuela cocinó paella y mañana cenaremos en la terraza.»*",
        options: [
          "Every Saturday my grandmother cooks pasta, yesterday I cooked paella, and tomorrow we will dine on the terrace.",
          "Every Saturday I cooked pasta, yesterday my grandmother cooks paella, and tomorrow we dined on the terrace.",
          "Every Saturday I cook pasta, yesterday my grandmother will cook paella, and tomorrow we are dining on the terrace.",
          "Every Saturday I cook pasta, yesterday my grandmother cooked paella, and tomorrow we will have dinner on the terrace.",
        ],
        answerIndex: 3,
        hints: [
          "Separate **cocino** (*I cook*, Present) from **cocinó** (*she cooked*, Preterite) — notice the accent on *ó*!",
          "Check **cenaremos** (*cenar* + *-emos*): Simple Future *nosotros* ('we will have dinner').",
        ],
        explanation:
          "**Every Saturday I cook pasta, yesterday my grandmother cooked paella, and tomorrow we will have dinner on the terrace.** tracks all three verbs and subjects accurately: *cocino* (Present *yo*), *cocinó* (Preterite *ella*), and *cenaremos* (Simple Future *nosotros*).",
      },
      {
        id: "four-tenses-grammar-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Transform poner (yo) accurately across all four Year 9 tenses",
        question: "A student conjugates **poner** (*yo*) across four time frames (*normalmente · ayer · esta tarde · en el futuro*). Which line is completely accurate?",
        options: [
          "pono → puse → voy a poner → pondré",
          "pongo → puse → voy a poner → pondré",
          "pongo → pusé → voy a poner → pondré",
          "pongo → puse → voy a poner → poneré",
        ],
        answerIndex: 1,
        hints: [
          "*poner* is irregular in THREE of the four tenses: *yo-go* (**pongo**), zero-accent strong preterite (**puse**), and Add-D future (**pondré**).",
          "Only Immediate Future (**voy a poner**) uses the regular infinitive!",
        ],
        explanation:
          "**pongo → puse → voy a poner → pondré** avoids every single *poner* trap: regularised present *pono*, illegal accent *pusé*, and regularised future *poneré*.",
      },
      {
        id: "four-tenses-grammar-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Transform querer (él/ella) across boot, strong preterite, and Drop-E future",
        question: "Choose the accurate four-tense row for **querer** in the **él/ella** form (*now → yesterday → tonight → next year*):",
        options: [
          "quere → quiso → va a querer → querrá",
          "quiere → quisió → va a querer → querrá",
          "quiere → quiso → va a querer → querrá",
          "quiere → quiso → va a querer → quererá",
        ],
        answerIndex: 2,
        hints: [
          "Check *e→ie* boot in Present (**quiere**), zero-accent strong preterite (**quiso**), and double-r Drop-E future (**querrá**).",
          "Eliminate any option with regularised *quisió*, missing *ie* (*quere*), or *quererá*.",
        ],
        explanation:
          "**quiere → quiso → va a querer → querrá** nails all four forms of *querer* for *él/ella*. Common slips include writing *quere* (missing boot change), *quisió* (adding regular *-ió* to a strong stem), or *quererá* (missing Drop-E double-r stem **querr-**).",
      },
      {
        id: "four-tenses-grammar-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Identify exact tenses inside an authentic illness-and-recovery message",
        question:
          "Read Sofía's message to her Spanish teacher:\n\n*«Normalmente nunca falto a clase y hago deporte todos los días. Sin embargo, anteayer tuve fiebre, fui al médico y me recetó jarabe. Hoy estoy mucho mejor, así que mañana voy a volver al instituto y la semana que viene podré jugar el partido.»*\n\nWhich tense is used for **tuve fiebre**, **voy a volver**, and **podré jugar** in exact order?",
        options: [
          "Present → Immediate Future → Simple Future",
          "Preterite → Immediate Future → Simple Future",
          "Preterite → Simple Future → Immediate Future",
          "Simple Future → Preterite → Immediate Future",
        ],
        answerIndex: 1,
        hints: [
          "Match each verb to its time signpost: *anteayer* (**tuve**), *mañana* (**voy a volver**), *la semana que viene* (**podré**).",
          "Keep the exact order of the three phrases listed in the question.",
        ],
        explanation:
          "**Preterite → Immediate Future → Simple Future** matches strong irregular preterite **tuve** (*anteayer*), **voy a volver** (*ir + a + inf.*), and Drop-E Simple Future **podré** (*la semana que viene*). Confusing the two futures swaps their order.",
      },
      {
        id: "four-tenses-grammar-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Proofread boot verb dormir across Present, Preterite, and Immediate Future",
        question: "Clara wants to describe her sleep routine using *dormir* across Present, Preterite, and Immediate Future. Which sentence has **no** grammar, stem, or preposition mistakes?",
        options: [
          "Todos los días duermo ocho horas, pero anoche dormí mal y mañana voy dormir más.",
          "Todos los días duermo ocho horas, pero anoche durmí mal y mañana voy a dormir más.",
          "Todos los días duermo ocho horas, pero anoche dormí mal y mañana voy a dormir más.",
          "Todos los días dormo ocho horas, pero anoche dormí mal y mañana voy a dormir más.",
        ],
        answerIndex: 2,
        hints: [
          "Check three checkpoints for *yo*: Present *o→ue* boot (**duermo**), Preterite *yo* stays regular (**dormí**, NOT *durmí*!), and mandatory **a** in *voy a dormir*.",
          "Remember the *-ir* preterite sandal change (*o→u*) applies ONLY in *él/ella* and *ellos*, never in *yo*!",
        ],
        explanation:
          "**Todos los días duermo ocho horas, pero anoche dormí mal y mañana voy a dormir más.** passes all three tests: Present boot **duermo**, regular *yo* preterite **dormí**, and **voy a dormir** with *a*. Distractors drop *a*, over-apply sandal *durmí* to *yo*, or forget *o→ue* in *dormo*.",
      },
      {
        id: "four-tenses-grammar-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Decode four near-identical verb forms using accents and the R-Test",
        question: "Match the four forms **hablo · habló · hablé · hablaré** to their exact English meanings in order:",
        options: [
          "I speak · he/she spoke · I spoke · I will speak",
          "I spoke · he/she spoke · I speak · I will speak",
          "I speak · I spoke · he/she spoke · I will speak",
          "he/she speaks · I spoke · I speak · he/she will speak",
        ],
        answerIndex: 0,
        hints: [
          "Check the ending of each word: unaccented *-o* = Present *yo*; accented *-ó* = Preterite *él/ella*; *-é* added to the stem = Preterite *yo*; infinitive + *-é* (*-aré*) = Simple Future *yo*.",
          "Pay special attention to the middle pair: **habló** comes BEFORE **hablé**!",
        ],
        explanation:
          "**I speak · he/she spoke · I spoke · I will speak** decodes all four forms precisely. The biggest student trap is reversing **habló** (*he/she spoke*) and **hablé** (*I spoke*), since learners often assume *-ó* is *I* by analogy with present *hablo*.",
      },
      {
        id: "four-tenses-grammar-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Transform venir (nosotros) across all four tenses without boot or accent errors",
        question: "Pick the accurate four-tense timeline for **venir** in the **nosotros** form (Present · Preterite · Near Future · Simple Future):",
        options: [
          "vienimos → vinimos → vamos a venir → vendremos",
          "venimos → venimos → vamos a venir → vendremos",
          "venimos → vinimos → vamos a venir → vendrémos",
          "venimos → vinimos → vamos a venir → vendremos",
        ],
        answerIndex: 3,
        hints: [
          "In Present *nosotros*, *venir* sits outside the boot (**venimos**); in Preterite, it uses strong stem **vin-** (**vinimos**).",
          "In Simple Future *nosotros*, use Add-D stem **vendr-** + unaccented **-emos**.",
        ],
        explanation:
          "**venimos → vinimos → vamos a venir → vendremos** clears all three traps: stem-changing *nosotros* (*vienimos*), assuming *-ir* irregular *venir* stays *venimos* in Preterite, and putting an illegal accent on Simple Future *vendrémos*.",
      },
      {
        id: "four-tenses-grammar-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Hunt for a single irregular preterite spelling error in an exam draft",
        question: "Read the four sentences of Pablo's draft essay. Which sentence contains a verb mistake?",
        options: [
          "Normalmente almuerzo en la cantina con mis amigos y bebemos agua.",
          "Esta tarde vamos a organizar una fiesta sorpresa para nuestra prima.",
          "El domingo pasado mi abuelo hico una tortilla enorme para toda la familia.",
          "El año que viene aprenderemos a cocinar platos típicos y haremos paella.",
        ],
        answerIndex: 2,
        hints: [
          "Audit every verb for boot stems, preterite spelling changes, *ir + a + inf.*, and Simple Future accents.",
          "Inspect the 3rd-person singular preterite of *hacer* in the past-tense sentence!",
        ],
        explanation:
          "**El domingo pasado mi abuelo hico una tortilla enorme para toda la familia.** contains the error: *hacer* in *él/ella* preterite must change *c → z* before *o* → **hizo** (zero accents). All other three sentences are 100% accurate.",
      },
      {
        id: "four-tenses-grammar-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Extract an exact past detail from a four-tense fashion blog",
        question:
          "Read Inés's fashion blog:\n\n*«Siempre prefiero llevar ropa cómoda y vaqueros oscuros. El mes pasado busqué una chaqueta de cuero en las rebajas, pero al final compré un jersey verde muy barato. Este sábado voy a ir al centro comercial con Paula y algún día diseñaré mi propia colección.»*\n\nWhat did Inés actually buy during the sales?",
        options: [
          "An inexpensive green jumper",
          "A black leather jacket",
          "Comfortable dark blue jeans",
          "Her own fashion collection",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish what she **looked for** (*busqué*) from what she actually **bought** (*compré*) after the pivot *pero al final*.",
          "Check the tense of *prefiero* (habit) and *diseñaré* (future ambition).",
        ],
        explanation:
          "**An inexpensive green jumper** matches *al final compré un jersey verde muy barato*. The classic exam distractor is the leather jacket, which she only looked for (*busqué*) without buying.",
      },
      {
        id: "four-tenses-grammar-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Verify tú conjugations of tener across all four tenses",
        question: "Which option gives ALL FOUR **tú** forms of **tener** (Present · Preterite · Immediate Future · Simple Future) with zero errors?",
        options: [
          "tienes · tuvistes · vas a tener · tendrás",
          "tienes · tuviste · vas tener · tendrás",
          "tenes · tuviste · vas a tener · tenerás",
          "tienes · tuviste · vas a tener · tendrás",
        ],
        answerIndex: 3,
        hints: [
          "Check four checkpoints: *e→ie* boot (**tienes**), *tú* preterite with NO trailing *-s* (**tuviste**), mandatory **a** (*vas a tener*), and Add-D future (**tendrás**).",
          "Eliminate *tuvistes*, *vas tener*, and *tenerás*!",
        ],
        explanation:
          "**tienes · tuviste · vas a tener · tendrás** is spotless across all four tenses. Students often add an illegal *-s* to *tuvistes*, omit *a* in *vas tener*, or regularise *tener* into *tenes* or *tenerás*.",
      },
      {
        id: "four-tenses-grammar-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "mixing-four-tenses",
        strategy: "Run a full four-checkpoint audit on a two-person Year 9 exam paragraph",
        question: "Four students drafted a 4-tense sports paragraph combining *poder*, *ir*, *sacar*, *correr*, and *tener*. Select the **only** draft with zero errors:",
        options: [
          "Normalmente podemos nadar los domingos. Ayer fuí a la piscina y saqué fotos. Mañana vamos a correr y el año que viene tendrémos mejor forma física.",
          "Normalmente podemos nadar los domingos. Ayer fui a la piscina y saqué fotos. Mañana vamos a correr y el año que viene tendremos mejor forma física.",
          "Normalmente puedemos nadar los domingos. Ayer fui a la piscina y sacé fotos. Mañana vamos a correr y el año que viene tendremos mejor forma física.",
          "Normalmente podemos nadar los domingos. Ayer fui a la piscina y saqué fotos. Mañana vamos correr y el año que viene teneremos mejor forma física.",
        ],
        answerIndex: 1,
        hints: [
          "Run the 5-point Year 9 audit on every paragraph: (1) *podemos* outside the boot, (2) zero accent on *fui*, (3) *-car → -qué* in *saqué*, (4) *a* in *vamos a correr*, (5) irregular unaccented *tendremos*.",
          "Eliminate any paragraph containing *puedemos*, *fuí*, *sacé*, *vamos correr*, *tendrémos*, or *teneremos*!",
        ],
        explanation:
          "**Normalmente podemos nadar los domingos. Ayer fui a la piscina y saqué fotos. Mañana vamos a correr y el año que viene tendremos mejor forma física.** passes every single Year 9 accuracy test. Each distractor packs high-frequency exam slips (*fuí / tendrémos*, *puedemos / sacé*, or *vamos correr / teneremos*).",
      },
    ],
  },
];
