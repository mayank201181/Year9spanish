import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER M1: Destinations, Transport & Core Preterite
  // =========================================================================
  {
    id: "holidays-activities-m1",
    title: "MCQ Paper 1 — Destinations, Transport & Past Holidays",
    questions: [
      {
        id: "holidays-activities-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Check contraction a + el = al",
        question:
          "Complete the sentence accurately: *Todos los años voy de vacaciones ___ campo con mis abuelos.*",
        options: ["a el", "al", "en el", "a la"],
        answerIndex: 1,
        hints: [
          "What is the gender of *el campo* (the countryside), and which preposition follows *ir*?",
          "In Spanish, *a + el* always fuses into a single word.",
        ],
        explanation:
          "*El campo* is masculine singular, so *ir a + el campo* contracts obligatorily to **al campo**. Writing *a el* is grammatically incorrect, and *en el* describes location rather than movement toward a destination.",
      },
      {
        id: "holidays-activities-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Transport preposition en vs a",
        question:
          "Which phrase correctly translates *I travel by plane, and in the city I go on foot*?",
        options: [
          "Viajo en avión y en la ciudad voy a pie.",
          "Viajo a avión y en la ciudad voy en pie.",
          "Viajo por avión y en la ciudad voy con pie.",
          "Viajo en el avión y en la ciudad voy por pie.",
        ],
        answerIndex: 0,
        hints: [
          "Vehicles take **en** with no article.",
          "*On foot* is the key transport exception that uses **a** instead of *en*.",
        ],
        explanation:
          "Vehicles use **en** without an article (**en avión**), while *on foot* is always **a pie** (never *en pie* or *por pie*).",
      },
      {
        id: "holidays-activities-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Match possessive adjective to plural noun",
        question:
          "Choose the grammatically accurate Spanish translation of *In summer I go to the coast with my parents.*",
        options: [
          "En Verano voy a la costa con mi padres.",
          "En verano voy al costa con mis padres.",
          "En verano voy a la costa con mis padres.",
          "En verano voy en la costa con mi padres.",
        ],
        answerIndex: 2,
        hints: [
          "Check three details: season capitalisation, the gender of *la costa*, and singular *mi* vs plural *mis*.",
        ],
        explanation:
          "Seasons start lowercase (*en verano*), *la costa* is feminine (**a la costa**), and *padres* is plural (**con mis padres**). Using *mi padres* fails to make the possessive plural.",
      },
      {
        id: "holidays-activities-m1-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holiday-activities-preterite",
        strategy: "Regular -AR yo preterite ending",
        question:
          "Which *yo* verb form completes this past holiday sentence ('I swam')? *El verano pasado ___ en el mar todos los días.*",
        options: ["nado", "nadé", "nadó", "nadí"],
        answerIndex: 1,
        hints: [
          "*El verano pasado* signals the preterite tense, and *nadar* is an **-AR** verb.",
        ],
        explanation:
          "The *yo* preterite ending for regular **-AR** verbs is **-é**: **nadé** (I swam). *Nado* is present tense, *nadó* means *he/she swam*, and *-í* belongs to -ER/-IR verbs.",
      },
      {
        id: "holidays-activities-m1-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Spot accent shifts between present and preterite",
        question:
          "What does the sentence *Mi hermano tomó el sol en la playa ayer* mean in English?",
        options: [
          "My brother takes sun cream to the beach.",
          "I sunbathed on the beach yesterday.",
          "My brother sunbathes on the beach daily.",
          "My brother sunbathed on the beach yesterday.",
        ],
        answerIndex: 3,
        hints: [
          "Look closely at the subject (*mi hermano*) and the accent on **tomó**.",
          "*-ó* with an accent is the *él/ella* preterite ending, paired with *ayer* (yesterday).",
        ],
        explanation:
          "**Tomó** has an accent on the final **-ó**, showing *él/ella* preterite (*sunbathed*). Without an accent, *tomo* would mean *I take* in the present tense.",
      },
      {
        id: "holidays-activities-m1-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Irregular preterite of ir/ser",
        question:
          "Select the correct preterite form of **ir**: *El año pasado mis amigos y yo ___ a Mallorca en barco.*",
        options: ["fuimos", "fui", "fueron", "vamos"],
        answerIndex: 0,
        hints: [
          "*Mis amigos y yo* is equivalent to **nosotros** (we).",
          "*Vamos* is present tense — you need the **nosotros** preterite of *ir*.",
        ],
        explanation:
          "*Mis amigos y yo* = **nosotros**, and the *nosotros* preterite of *ir* is **fuimos** (we went). *Fueron* means *they went*, while *vamos* is present tense (*we go*).",
      },
      {
        id: "holidays-activities-m1-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -car → -qué in yo preterite",
        question:
          "How do you write *I took lots of photos* in Spanish using **sacar**?",
        options: [
          "Sacé muchas fotos.",
          "Saqué muchas fotos.",
          "Saco muchas fotos.",
          "Saquí muchas fotos.",
        ],
        answerIndex: 1,
        hints: [
          "*Sacar* is an **-AR** verb whose stem ends in **-c**.",
          "Before **-é**, change **c** to **qu** to preserve the hard /k/ sound.",
        ],
        explanation:
          "Verbs ending in **-car** change to **-qué** in the *yo* preterite: **saqué**. *Sacé* changes the pronunciation to a soft *c*, and *-í* is only for -ER/-IR verbs.",
      },
      {
        id: "holidays-activities-m1-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Regular -ER preterite endings",
        question:
          "Complete the past sentence: *En Valencia ___ paella deliciosa y ___ zumo de naranja.* (yo)",
        options: [
          "comé … bebé",
          "como … bebo",
          "comí … bebí",
          "comió … bebió",
        ],
        answerIndex: 2,
        hints: [
          "Both *comer* and *beber* are regular **-ER** verbs.",
          "The *yo* preterite ending for -ER and -IR verbs is **-í**.",
        ],
        explanation:
          "Regular -ER verbs take **-í** for *yo* in the preterite: **comí** (I ate) and **bebí** (I drank). *Comé/bebé* mistakenly uses -AR endings, and *comió/bebió* is *él/ella*.",
      },
      {
        id: "holidays-activities-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-holiday-plans",
        strategy: "Immediate future: ir + a + infinitive",
        question:
          "Choose the accurate immediate future sentence for *Next summer we are going to travel to Italy.*",
        options: [
          "El próximo verano vamos viajar a Italia.",
          "El próximo verano vamos a viajamos a Italia.",
          "El próximo verano fuimos a viajar a Italia.",
          "El próximo verano vamos a viajar a Italia.",
        ],
        answerIndex: 3,
        hints: [
          "The immediate future needs all three parts: present of *ir* + **a** + **infinitive**.",
        ],
        explanation:
          "**Vamos a viajar** keeps the essential **a** and leaves *viajar* in the infinitive. Dropping *a* (*vamos viajar*) or conjugating both verbs (*vamos a viajamos*) breaks the rule.",
      },
      {
        id: "holidays-activities-m1-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Weather uses mucho with nouns",
        question:
          "Which phrase correctly says *Tomorrow it is going to be very hot*?",
        options: [
          "Mañana va a hacer mucho calor.",
          "Mañana va a hacer muy calor.",
          "Mañana va hacer mucho calor.",
          "Mañana hace mucho calor ayer.",
        ],
        answerIndex: 0,
        hints: [
          "Is *calor* (heat) a noun or an adjective in Spanish?",
          "Check both the **a** in *va a hacer* and whether *mucho* or *muy* fits before *calor*.",
        ],
        explanation:
          "*Calor* is a masculine noun, so it requires **mucho** (never *muy*), and immediate future requires **va a hacer**. Therefore **Mañana va a hacer mucho calor** is exact.",
      },
      {
        id: "holidays-activities-m1-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Me gustaría + infinitive",
        question:
          "Complete the wish accurately: *En el futuro, me gustaría ___ los monumentos de México.*",
        options: ["visito", "visitar", "visité", "visitando"],
        answerIndex: 1,
        hints: [
          "What verb form ALWAYS follows *me gustaría* (I would like)?",
          "Just like in English (*would like **to visit***), Spanish uses the unconjugated infinitive.",
        ],
        explanation:
          "**Me gustaría** is always followed directly by an **infinitive**: **me gustaría visitar**. Conjugating the verb (*visito / visité*) after *me gustaría* is a classic exam slip.",
      },
      {
        id: "holidays-activities-m1-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Agree verb & adjective with las vacaciones",
        question:
          "Which sentence has 100% accurate verb and adjective agreement?",
        options: [
          "Las vacaciones fue muy divertido.",
          "Las vacaciones fueron muy divertido.",
          "Las vacaciones fueron muy divertidas.",
          "Las vacaciones fue muy divertidas.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the article **las** in *las vacaciones*: singular or plural? Masculine or feminine?",
          "Both the verb (*ser* in the preterite) and the adjective must match feminine plural.",
        ],
        explanation:
          "*Las vacaciones* is **feminine plural**, so it takes **fueron** (they were) and **divertidas** (fem. pl.). Writing *fue* or *divertido* breaks number and gender agreement.",
      },
      {
        id: "holidays-activities-m1-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Match connective to sentence meaning",
        question:
          "Choose the best connective to join these contrasting ideas: *Hizo mucho sol en Grecia, ___ perdí mi maleta en el aeropuerto.*",
        options: ["porque", "también", "además", "sin embargo"],
        answerIndex: 3,
        hints: [
          "One idea is positive (*it was very sunny*) and the second is negative (*I lost my suitcase*).",
          "Which connective introduces a contrast meaning *however*?",
        ],
        explanation:
          "**Sin embargo** means *however* and smoothly links a positive detail to a contrasting negative event. *También* and *además* add similar points, while *porque* gives a reason.",
      },
      {
        id: "holidays-activities-m1-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Read carefully for negative & transport detail",
        question:
          "Read Lucas's note: *«Normalmente vamos al sur de Francia en coche, pero este año vamos a ir en tren porque es más ecológico.»* How is Lucas travelling this year?",
        options: [
          "By train, as it is greener.",
          "By car, as it is cheaper.",
          "By plane, as it is faster.",
          "By coach, as it is comfier.",
        ],
        answerIndex: 0,
        hints: [
          "Separate what Lucas *normally* does (*normalmente*) from what he is doing *this year* (*este año*).",
          "Look closely after the contrast word *pero* (but).",
        ],
        explanation:
          "Although Lucas usually goes *en coche*, **pero este año vamos a ir en tren porque es más ecológico** confirms he is going **by train** because it is more eco-friendly.",
      },
      {
        id: "holidays-activities-m1-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Distinguish ser + adjective vs pasarlo + adverb",
        question:
          "Which Spanish expression accurately translates *I had a blast and the trip was incredible*?",
        options: [
          "Lo pasé bueno y el viaje fue bien.",
          "Lo pasé bomba y el viaje fue increíble.",
          "Lo pasé bomba y el viaje fui increíble.",
          "Lo paso bomba y el viaje fue increíble.",
        ],
        answerIndex: 1,
        hints: [
          "Check the tense of *pasarlo* (*had* = preterite) and the subject of *was* (*el viaje* = it).",
          "*Fui* means *I was*, whereas *fue* means *it was*.",
        ],
        explanation:
          "**Lo pasé bomba** (*I had a blast*) uses the *yo* preterite, and **el viaje fue increíble** uses third-person singular **fue** (*it was*) with an adjective. *Fue bien* and *fui increíble* are incorrect.",
      },
      {
        id: "holidays-activities-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Distinguish autocar vs autobús",
        question:
          "A Spanish travel brochure advertises *«Viaje a Granada en autocar»*. Which type of transport does **autocar** refer to?",
        options: [
          "A city bus for short local routes",
          "A high-speed intercity rail service",
          "A long-distance coach for longer trips",
          "A passenger ferry crossing to an island",
        ],
        answerIndex: 2,
        hints: [
          "Compare *el autocar* with *el autobús* in Spain-standard Spanish.",
          "Think about the kind of vehicle used for longer intercity excursions.",
        ],
        explanation:
          "In Spain-standard Spanish, **el autocar** means a **long-distance coach**, whereas *el autobús* refers to a city bus for local routes. Confusing *autocar* with a car (*el coche*) or local city bus is a common false-friend trap.",
      },
      {
        id: "holidays-activities-m1-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Match gender of solo/sola and preposition con",
        question:
          "Complete Marta's sentence accurately: *A veces viajo ___ en tren, pero en primavera voy a Valencia ___ el colegio.*",
        options: ["solo … en", "sola … a", "solos … con", "sola … con"],
        answerIndex: 3,
        hints: [
          "Marta is female and singular, so *solo* must agree with her.",
          "Which preposition introduces travel companions (*with the school*)?",
        ],
        explanation:
          "Because Marta is feminine singular, *alone* agrees as **sola**, and travel companions always take **con** (**con el colegio**). Leaving *solo* in the masculine form or using *en* for companions is a frequent slip.",
      },
      {
        id: "holidays-activities-m1-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply regular -IR yo preterite ending -í",
        question:
          "Choose the accurate **yo** preterite forms of *subir* and *salir*: *Ayer ___ a la torre del castillo y por la noche ___ con mis primos.*",
        options: ["subí … salí", "subé … salé", "subió … salió", "subo … salgo"],
        answerIndex: 0,
        hints: [
          "Both *subir* and *salir* are regular **-IR** verbs in the preterite.",
          "What accented ending marks the **yo** preterite for -ER and -IR verbs?",
        ],
        explanation:
          "Regular -ER and -IR verbs take **-í** for *yo* in the preterite: **subí** (I went up) and **salí** (I went out). Using *-é* (*subé/salé*) wrongly borrows the -AR ending, and *subió/salió* shifts the subject to *él/ella*.",
      },
      {
        id: "holidays-activities-m1-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Form tú immediate future questions with ir + a + infinitive",
        question:
          "How do you ask a friend *What are you going to do at Easter?* using the immediate future?",
        options: [
          "¿Qué vas hacer en Semana Santa?",
          "¿Qué vas a haces en Semana Santa?",
          "¿Qué va a hacer en Semana Santa?",
          "¿Qué vas a hacer en Semana Santa?",
        ],
        answerIndex: 3,
        hints: [
          "Use the **tú** form of *ir* (**vas**) + **a** + infinitive.",
          "Keep the second verb unconjugated after **a**.",
        ],
        explanation:
          "**¿Qué vas a hacer en Semana Santa?** keeps all three bricks of the immediate future: *tú* present **vas** + **a** + infinitive **hacer**. Dropping *a* (*vas hacer*) or conjugating both verbs (*vas a haces*) are classic exam mistakes.",
      },
      {
        id: "holidays-activities-m1-q20",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Pair ser with adjectives and pasarlo with adverbs",
        question:
          "A student wants to say *The trip was good and I had a good time*, and writes *«El viaje fue bien»*. Which version fixes the **ser + adjective** rule?",
        options: [
          "El viaje fue bien y lo pasé bueno.",
          "El viaje fui bueno y lo pasé bien.",
          "El viaje fue bueno y lo pasé bien.",
          "El viaje fueron bueno y lo pasé bien.",
        ],
        answerIndex: 2,
        hints: [
          "*Ser* takes an **adjective** (*bueno*), whereas *pasarlo* takes an **adverb** (*bien*).",
          "Check the subject of *el viaje* (*it* = **fue**, not *fui* or *fueron*).",
        ],
        explanation:
          "With **ser**, you must use an adjective (**el viaje fue bueno**), while **lo pasé** takes the adverb **bien** (**lo pasé bien**). Writing *fue bien* swaps adverb and adjective, and *fui* wrongly means *I was* instead of *it was*.",
      },
    ],
  },

  // =========================================================================
  // PAPER M2: -car/-gar/-zar, Irregulars, Simple Future & Weather
  // =========================================================================
  {
    id: "holidays-activities-m2",
    title: "MCQ Paper 2 — Preterite Traps, Future Tenses & Weather",
    questions: [
      {
        id: "holidays-activities-m2-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -gar → -gué without present stem-change",
        question:
          "How do you say *I played volleyball on the beach* in the preterite?",
        options: [
          "Juegué al voleibol en la playa.",
          "Jugé al voleibol en la playa.",
          "Jugué al voleibol en la playa.",
          "Jugó al voleibol en la playa.",
        ],
        answerIndex: 2,
        hints: [
          "*Jugar* ends in **-gar**, so *g* changes to *gu* before *-é*.",
          "Does the present-tense *u→ue* boot change happen in the preterite?",
        ],
        explanation:
          "The *yo* preterite of *jugar* is **jugué** (-gar → -gué, with NO *ue* stem change). *Juegué* falsely mixes in the present stem, *jugé* alters the sound, and *jugó* means *he/she played*.",
      },
      {
        id: "holidays-activities-m2-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Check where -car/-gar/-zar applies",
        question:
          "Complete the sentence for **ellos**: *Mis padres ___ tarde al aeropuerto por el tráfico.* (llegar)",
        options: ["lleguaron", "llegué", "llegaron", "llegó"],
        answerIndex: 2,
        hints: [
          "Does the *-gar → -gué* spelling change happen in all persons or ONLY in *yo*?",
          "*Mis padres* = *ellos*, so add the regular *-aron* ending to the stem *lleg-*.",
        ],
        explanation:
          "The **-gar → -gué** change ONLY happens before *-e* (the *yo* form). For *ellos*, *llegar* is completely regular: **llegaron**. *Lleguaron* is a very common over-correction.",
      },
      {
        id: "holidays-activities-m2-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Irregular preterite of hacer (c → z in él/ella)",
        question:
          "Choose the accurate preterite forms of **hacer**: *Ayer yo ___ senderismo y mi amiga ___ turismo en el centro.*",
        options: [
          "hice … hizo",
          "hize … hico",
          "hace … hizo",
          "hice … hizó",
        ],
        answerIndex: 0,
        hints: [
          "*Hacer* has an irregular preterite stem *hic-*, and in *él/ella* the **c** becomes **z** before **o**.",
          "Strong irregular preterites (*hice, hizo*) NEVER take written accents.",
        ],
        explanation:
          "*Hacer* in the preterite is **hice** (yo) and **hizo** (él/ella), with **no accents**. Writing *hizó* adds an incorrect accent, and *hico* fails to keep the soft sound.",
      },
      {
        id: "holidays-activities-m2-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Recognise -zar → -cé in yo preterite",
        question:
          "Which verb form completes *El sábado pasado ___ la frontera en coche con mi familia* (cruzar, yo)?",
        options: ["cruzé", "crucé", "cruzó", "cruzo"],
        answerIndex: 1,
        hints: [
          "Spanish spelling never allows *z* directly before *e*.",
          "Swap **z → c** before **-é** in the *yo* preterite.",
        ],
        explanation:
          "Verbs ending in **-zar** switch to **-cé** in the *yo* preterite: **crucé** (I crossed). *Cruzé* violates Spanish spelling rules, *cruzó* is *él/ella*, and *cruzo* is present.",
      },
      {
        id: "holidays-activities-m2-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "No accents on monosyllabic preterites vi / fue",
        question:
          "Which sentence is spelled with 100% accurate Spanish accents?",
        options: [
          "En París ví muchos monumentos y fué genial.",
          "En París vi muchos monumentos y fué genial.",
          "En París ví muchos monumentos y fue genial.",
          "En París vi muchos monumentos y fue genial.",
        ],
        answerIndex: 3,
        hints: [
          "How many syllables do **vi** and **fue** have?",
          "Under modern Spanish spelling rules, monosyllabic preterites like *vi, vio, fui, fue* take NO written accent.",
        ],
        explanation:
          "**Vi** and **fue** are single-syllable words and NEVER carry written accents. Remember to keep the accent on **París** as well!",
      },
      {
        id: "holidays-activities-m2-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Simple future = full infinitive + ending",
        question:
          "How do you write *Next year I will travel to Greece and I will eat fresh fish* in the **simple future**?",
        options: [
          "El año que viene viajaré a Grecia y comeré pescado fresco.",
          "El año que viene viajé a Grecia y comí pescado fresco.",
          "El año que viene viajáre a Grecia y comére pescado fresco.",
          "El año que viene viajará a Grecia y comerá pescado fresco.",
        ],
        answerIndex: 0,
        hints: [
          "For simple future, keep the **whole infinitive** (*viajar, comer*) and add the *yo* ending **-é**.",
          "Watch out for *-á*, which means *he/she will*, not *I will*.",
        ],
        explanation:
          "Simple future *yo* attaches **-é** directly to the full infinitive: **viajaré** and **comeré**. *Viajé/comí* is preterite (*travelled/ate*), and *viajará/comerá* is *él/ella*.",
      },
      {
        id: "holidays-activities-m2-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Irregular simple future stems (har-, tendr-)",
        question:
          "Choose the accurate **simple future** forms of *hacer* and *tener*: *El verano que viene ___ deportes acuáticos y ___ unas vacaciones geniales.* (nosotros)",
        options: [
          "haceremos … teneremos",
          "haremos … tendremos",
          "harémos … tendrémos",
          "hicimos … tuvimos",
        ],
        answerIndex: 1,
        hints: [
          "Both *hacer* (**har-**) and *tener* (**tendr-**) have shortened stems in the simple future.",
          "Which simple future ending is the ONLY one WITHOUT a written accent?",
        ],
        explanation:
          "*Hacer* → **haremos** and *tener* → **tendremos**. The *-emos* ending is the only simple future ending with NO accent, while *hicimos/tuvimos* is the preterite.",
      },
      {
        id: "holidays-activities-m2-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Shift weather verbs accurately into the past",
        question:
          "How do you translate *Last week the weather was bad and it rained every day*?",
        options: [
          "La semana pasada hace mal tiempo y llueve todos los días.",
          "La semana pasada hizo mal tiempo y llueva todos los días.",
          "La semana pasada hizo mal tiempo y llovió todos los días.",
          "La semana pasada va a hacer mal tiempo y llovió todos los días.",
        ],
        answerIndex: 2,
        hints: [
          "*La semana pasada* requires BOTH weather verbs in the **preterite**.",
          "*Hacer* → *hizo*; *llover* (regular -ER preterite, 3rd sg.) → *llovió*.",
        ],
        explanation:
          "In the preterite, *it was bad weather* is **hizo mal tiempo** and *it rained* is **llovió** (regular -ER preterite with accent on *-ó*). *Hace / llueve* stays in the present tense.",
      },
      {
        id: "holidays-activities-m2-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Use infinitive after va a for weather",
        question:
          "Which weather forecast is grammatically accurate for *This weekend it is going to snow in the mountains*?",
        options: [
          "Este fin de semana va a nieva en la montaña.",
          "Este fin de semana va nevar en la montaña.",
          "Este fin de semana nevó en la montaña.",
          "Este fin de semana va a nevar en la montaña.",
        ],
        answerIndex: 3,
        hints: [
          "After **va a**, you MUST use the unconjugated **infinitive** of *to snow*.",
          "*Nieva* is conjugated present tense (*it snows*); what is its *-ar* infinitive?",
        ],
        explanation:
          "The infinitive of *nieva* is **nevar**, so the immediate future is **va a nevar**. Writing *va a nieva* wrongly puts a conjugated verb after *va a*.",
      },
      {
        id: "holidays-activities-m2-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Plural destinations take a los / a las",
        question:
          "Complete the sentence: *En agosto siempre volamos ___ Islas Baleares porque nos encanta la playa.*",
        options: ["a las", "a los", "al", "en las"],
        answerIndex: 0,
        hints: [
          "Check the gender and number of *Islas Baleares* (*la isla → las islas*).",
          "Movement toward a place uses **a**, not *en*.",
        ],
        explanation:
          "*Islas* is feminine plural (*las islas*), so *to the Balearic Islands* is **a las Islas Baleares**. *Al* is masculine singular and *en las* shows static location.",
      },
      {
        id: "holidays-activities-m2-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Identify tense via time marker when nosotros matches",
        question:
          "Read: *«El verano pasado visitamos Sevilla y salimos a cenar tapas cada noche.»* Which tense are **visitamos** and **salimos** in here?",
        options: [
          "Present tense, because -amos/-imos are present endings.",
          "Preterite tense, signalled by el verano pasado.",
          "Simple future tense, describing next summer's plan.",
          "Immediate future tense, describing an upcoming trip.",
        ],
        answerIndex: 1,
        hints: [
          "Regular -AR and -IR *nosotros* forms look identical in two tenses.",
          "Look at the opening time marker: *El verano pasado* (Last summer).",
        ],
        explanation:
          "Regular -AR and -IR *nosotros* forms (*visitamos, salimos*) share the same spelling in present and preterite, so the time marker **el verano pasado** confirms they are **preterite** (*we visited / we went out*).",
      },
      {
        id: "holidays-activities-m2-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Spot subtle tense & preposition accuracy",
        question:
          "Read Sofía's postcard: *«Llegué a Valencia el lunes. Aunque llovió el primer día, lo mejor fue que probé la paella auténtica y compré recuerdos para mis amigos.»* Which statement is TRUE?",
        options: [
          "It stayed sunny from the very first day.",
          "Sofía regretted buying souvenirs for friends.",
          "The highlight was trying authentic paella.",
          "Sofía is travelling to Valencia next Monday.",
        ],
        answerIndex: 2,
        hints: [
          "Look at the phrase *aunque llovió el primer día* and *lo mejor fue que…*.",
          "*Lo mejor fue que* introduces the highlight of the trip.",
        ],
        explanation:
          "*Aunque llovió el primer día* means it rained on day one, and **lo mejor fue que probé la paella auténtica** directly states that trying authentic paella was the highlight.",
      },
      {
        id: "holidays-activities-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Distinguish simple future endings by person",
        question:
          "Who is doing the action in *El próximo año irán a los Pirineos y esquiarán todos los días*?",
        options: [
          "I (yo)",
          "We (nosotros)",
          "He or she (él / ella)",
          "They (ellos / ellas)",
        ],
        answerIndex: 3,
        hints: [
          "Check the simple future ending **-án** on both *irán* and *esquiarán*.",
          "Compare: *-é (yo), -ás (tú), -á (él/ella), -emos (nosotros), -éis (vosotros), -án (ellos/ellas)*.",
        ],
        explanation:
          "The simple future ending **-án** belongs to **ellos / ellas / ustedes**: *irán* (they will go) and *esquiarán* (they will ski).",
      },
      {
        id: "holidays-activities-m2-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Distinguish autocar, barco, vuelo, equipaje",
        question:
          "Read the announcement: *«Atención pasajeros: el vuelo a Málaga tiene un retraso de dos horas por la tormenta.»* What is the problem?",
        options: [
          "The flight to Málaga is delayed by two hours due to a storm.",
          "The ferry to Málaga is cancelled because of heavy snow.",
          "The coach to Málaga leaves two hours early because of traffic.",
          "Passengers lost their suitcases at Málaga train station.",
        ],
        answerIndex: 0,
        hints: [
          "Break down the key nouns: *el vuelo*, *un retraso*, *la tormenta*.",
          "Notice *dos horas* (two hours) and *por* (because of).",
        ],
        explanation:
          "*El vuelo* = the flight, *tiene un retraso de dos horas* = has a two-hour delay, and *por la tormenta* = because of the storm.",
      },
      {
        id: "holidays-activities-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Check all four verbs in a 3-tense sentence",
        question:
          "Which sentence combines **present**, **preterite** and **immediate future** with ZERO grammar errors?",
        options: [
          "Normalmente voy a la playa, pero el verano pasado fui al campo y el próximo año voy visitar Japón.",
          "Normalmente voy a la playa, pero el verano pasado fui al campo y el próximo año voy a visitar Japón.",
          "Normalmente fui a la playa, pero el verano pasado voy al campo y el próximo año voy a visitar Japón.",
          "Normalmente voy a la playa, pero el verano pasado fuí a el campo y el próximo año voy a visitar Japón.",
        ],
        answerIndex: 1,
        hints: [
          "Check each of the three verbs: *normalmente* → present, *el verano pasado* → preterite, *el próximo año* → immediate future.",
          "Also check the contraction *al campo*, no accent on *fui*, and the **a** in *voy a visitar*.",
        ],
        explanation:
          "**Normalmente voy** (present) + **fui al campo** (preterite, no accent on *fui*, contracted *al*) + **voy a visitar** (immediate future with **a**) is 100% accurate in every detail.",
      },
      {
        id: "holidays-activities-m2-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -car → -qué ONLY in yo, regular in él/ella",
        question:
          "Complete both gaps in the preterite using **buscar**: *En el aeropuerto yo ___ mi maleta y mi padre ___ un taxi.*",
        options: [
          "buscé … buscó",
          "busqué … busquó",
          "busco … buscó",
          "busqué … buscó",
        ],
        answerIndex: 3,
        hints: [
          "*Buscar* ends in **-car**, so *c* becomes **qu** before **-é** in the *yo* form.",
          "Does the **qu** spelling change carry over into the *él/ella* (**-ó**) form?",
        ],
        explanation:
          "The *-car → -qué* spelling shield applies ONLY before *-e* in the *yo* form (**busqué**). For *mi padre* (*él*), *c* before *o* is already hard, so **buscó** stays regular; writing *busquó* is an over-correction, and *buscé* changes the sound.",
      },
      {
        id: "holidays-activities-m2-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Use context to separate ir and ser preterite twins",
        question:
          "Read: *«El verano pasado mis primos fueron a Italia y sus vacaciones fueron increíbles.»* What do the two uses of **fueron** mean in order?",
        options: ["went … were", "were … went", "went … went", "were … were"],
        answerIndex: 0,
        hints: [
          "*Ir* and *ser* share the exact same preterite forms (*fui, fuiste, fue, fuimos, fuisteis, fueron*).",
          "Look at what follows each verb: a destination (*a Italia*) versus an adjective (*increíbles*).",
        ],
        explanation:
          "Followed by **a + destination** (*fueron a Italia*), **fueron** comes from *ir* (**went**). Followed by an **adjective** (*fueron increíbles*), it comes from *ser* (**were**). Treating both twins as the same verb is a common reading slip.",
      },
      {
        id: "holidays-activities-m2-q18",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Use estuvo nublado and hubo tormenta in the past",
        question:
          "Complete this past weather report: *El martes ___ nublado todo el día y por la tarde ___ tormenta en el puerto.*",
        options: [
          "está … hay",
          "hizo … hubo",
          "estuvo … hubo",
          "estuvo … hizo",
        ],
        answerIndex: 2,
        hints: [
          "Which verb pairs with the adjective *nublado* (*estar*), and which verb expresses *there was a storm* (*haber*)?",
          "*El martes* refers to a completed past day, so both weather verbs must be in the preterite.",
        ],
        explanation:
          "In the preterite, *it was cloudy* uses *estar* (**estuvo nublado**) and *there was a storm* uses *haber* (**hubo tormenta**). Using *hizo* with *nublado* or *tormenta* over-generalises the *hacer* weather frame, while *está / hay* stays in the present.",
      },
      {
        id: "holidays-activities-m2-q19",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Form tú simple future with infinitive + -ás",
        question:
          "Complete this question in the **simple future** (*tú*): *En Galicia, ¿___ la catedral y ___ platos típicos?* (visitar, probar)",
        options: [
          "visitará … probará",
          "visitarás … probarás",
          "visitaste … probaste",
          "visitaré … probaré",
        ],
        answerIndex: 1,
        hints: [
          "Simple future keeps the full infinitive (*visitar, probar*) and adds the **tú** ending.",
          "Compare the endings: *-é* (yo), **-ás** (tú), *-á* (él/ella).",
        ],
        explanation:
          "The *tú* simple future ending is **-ás** added to the entire infinitive: **visitarás** (you will visit) and **probarás** (you will try). Choosing *-á* (*visitará*) shifts the subject to *él/ella*, while *-aste* shifts the tense back to the preterite.",
      },
      {
        id: "holidays-activities-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Select an addition connective for matching positive ideas",
        question:
          "Which connective smoothly adds a second positive point here? *La isla fue muy tranquila; ___, la comida del pueblo fue deliciosa y barata.*",
        options: ["sin embargo", "aunque", "pero", "además"],
        answerIndex: 3,
        hints: [
          "Are the two clauses contrasting or reinforcing each other?",
          "Pick the Spanish connective meaning *furthermore / moreover*.",
        ],
        explanation:
          "Both clauses praise the trip (*quiet island* + *delicious, cheap food*), so **además** (*furthermore / moreover*) builds on the positive verdict. Using *sin embargo*, *aunque*, or *pero* falsely signals a contrast where none exists.",
      },
    ],
  },

  // =========================================================================
  // PAPER M3: Reading, Nuance & Multi-Tense Mastery
  // =========================================================================
  {
    id: "holidays-activities-m3",
    title: "MCQ Paper 3 — Reading Comprehension & Multi-Tense Mastery",
    questions: [
      {
        id: "holidays-activities-m3-q01",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Distinguish tú vs él/ella preterite",
        question:
          "You want to ask a friend *Did you visit the beach and did you swim in the sea?* Which question is accurate?",
        options: [
          "¿Visitaste la playa y nadaste en el mar?",
          "¿Visitó la playa y nadó en el mar?",
          "¿Visitastes la playa y nadastes en el mar?",
          "¿Visitas la playa y nadas en el mar?",
        ],
        answerIndex: 0,
        hints: [
          "The *tú* preterite ending for -AR verbs is **-aste** — NEVER add an extra *-s* at the end!",
          "Check that both verbs are in the preterite, not the present.",
        ],
        explanation:
          "The *tú* preterite ending for -AR verbs is **-aste** (**¿Visitaste… y nadaste…?**). Adding a final *-s* (*visitastes*) is a common error to avoid in formal Spanish.",
      },
      {
        id: "holidays-activities-m3-q02",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Conjugate reflexive verb in preterite",
        question:
          "How do you say *I relaxed on the island* using the reflexive verb **relajarse**?",
        options: [
          "Se relajé en la isla.",
          "Me relajé en la isla.",
          "Me relajo en la isla.",
          "Nos relajé en la isla.",
        ],
        answerIndex: 1,
        hints: [
          "Which reflexive pronoun goes with **yo** (*me, te, se, nos*)?",
          "Pair the *yo* pronoun with the *yo* preterite ending **-é**.",
        ],
        explanation:
          "For *yo*, the reflexive pronoun is **me** and the regular -AR preterite of *relajar* is **relajé** → **Me relajé en la isla**. *Me relajo* is present tense.",
      },
      {
        id: "holidays-activities-m3-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Read weather contrast across two time frames",
        question:
          "Read Diego's message: *«El invierno pasado nevó mucho en Andorra y esquié todos los días; sin embargo, este verano va a hacer mucho calor y voy a bucear en Menorca.»* Which activity is Diego planning for **this summer**?",
        options: [
          "Skiing in Andorra every day.",
          "Hiking in the Pyrenees with friends.",
          "Scuba diving or snorkelling in Menorca.",
          "Sailing around the Canary Islands.",
        ],
        answerIndex: 2,
        hints: [
          "Separate *el invierno pasado* (last winter) from *este verano* (this summer).",
          "Look at the verb after **voy a**.",
        ],
        explanation:
          "Last winter Diego skied in Andorra, whereas for this summer he writes **voy a bucear en Menorca** (*bucear* = to scuba dive / snorkel).",
      },
      {
        id: "holidays-activities-m3-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Check Spanish transport vocabulary carefully",
        question:
          "Which sentence translates *We missed the flight because we arrived late at the airport*?",
        options: [
          "Perdemos el vuelo porque llegamos tarde al puerto.",
          "Perdimos el billete porque llegamos temprano al aeropuerto.",
          "Perdí el vuelo porque llegué tarde a la estación.",
          "Perdimos el vuelo porque llegamos tarde al aeropuerto.",
        ],
        answerIndex: 3,
        hints: [
          "Check the subject (*we* = *nosotros*), the tense (*missed/arrived* = preterite), and the place (*airport*).",
          "*Perder* (nosotros) in preterite is **perdimos** (present is *perdemos*!).",
        ],
        explanation:
          "**Perdimos** (we missed, -ER preterite) + **el vuelo** (the flight) + **llegamos tarde al aeropuerto** (we arrived late at the airport) matches every word accurately.",
      },
      {
        id: "holidays-activities-m3-q05",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Choose exact adjective agreement with el viaje",
        question:
          "Complete accurately: *El viaje en autocar fue muy ___ y ___, pero el destino fue ___.*",
        options: [
          "largo … aburrido … precioso",
          "larga … aburrida … preciosa",
          "largos … aburridos … preciosos",
          "largo … aburrida … precioso",
        ],
        answerIndex: 0,
        hints: [
          "Check the gender and number of BOTH nouns: **el viaje** and **el destino**.",
          "Both nouns are masculine singular (*el*).",
        ],
        explanation:
          "Both *el viaje* and *el destino* are **masculine singular**, so all three adjectives end in **-o**: **largo, aburrido, precioso**.",
      },
      {
        id: "holidays-activities-m3-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Simple future of salir & ir",
        question:
          "Complete in the **simple future** (*yo*): *En Barcelona ___ con mis primos por la noche e ___ a la playa por la mañana.* (salir, ir)",
        options: [
          "saliré … iré",
          "saldré … iré",
          "salí … fui",
          "saldré … voy a ir",
        ],
        answerIndex: 1,
        hints: [
          "*Salir* has an irregular simple future stem (**saldr-**), whereas *ir* is regular (**ir-**).",
          "Both gaps ask specifically for the **simple future**.",
        ],
        explanation:
          "*Salir* uses the irregular stem **saldr-** → **saldré**, while *ir* simply adds **-é** → **iré**. (*Saliré* forgets the irregular stem, and *salí/fui* is preterite.)",
      },
      {
        id: "holidays-activities-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Spot the ONLY sentence with a grammar error",
        question:
          "Three of these past-tense holiday sentences are 100% accurate. Which ONE contains an error?",
        options: [
          "El sábado pasado practiqué vela en la costa.",
          "Ayer mis padres compraron recuerdos en el pueblo.",
          "El verano pasado tuvé un problema con mi maleta.",
          "En agosto fuimos al norte de España en tren.",
        ],
        answerIndex: 2,
        hints: [
          "Check accents carefully on irregular preterites (*tener*, *ir*) versus regular verbs.",
          "Remember: strong irregular preterites (*tuve, hice, fui*) NEVER take written accents!",
        ],
        explanation:
          "*Tener* in the *yo* preterite is **tuve** with **no accent** (*tuvé* is wrong). All three other sentences (*practiqué, compraron, fuimos al norte*) are spotless.",
      },
      {
        id: "holidays-activities-m3-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Read for opinion and contrast in a short blog",
        question:
          "Read Carla's blog: *«Lo peor de las vacaciones fue que hubo una tormenta enorme y perdimos el ferri. Por eso llegamos de noche. Sin embargo, al día siguiente hizo un sol radiante y lo pasamos genial.»* How did Carla feel overall after the next day?",
        options: [
          "She decided never to take a ferry again.",
          "She stayed unhappy because the storm lasted all week.",
          "She missed the sun because it stayed cloudy.",
          "She had a great time once the sun came out.",
        ],
        answerIndex: 3,
        hints: [
          "Follow the turning point introduced by **Sin embargo** (However).",
          "What does *hizo un sol radiante y lo pasamos genial* mean?",
        ],
        explanation:
          "Despite the storm and missed ferry at first, **al día siguiente hizo un sol radiante y lo pasamos genial** shows that the next day was bright and sunny and they **had a great time**.",
      },
      {
        id: "holidays-activities-m3-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Choose exact preposition for countries vs masculine regions",
        question:
          "Fill both gaps accurately: *El año pasado volamos ___ Grecia, pero este verano vamos ___ sur de Francia.*",
        options: [
          "a … al",
          "en … a el",
          "a la … al",
          "al … a",
        ],
        answerIndex: 0,
        hints: [
          "Countries like *Grecia* take bare **a** (no article).",
          "*El sur* is masculine singular, so *a + el* contracts.",
        ],
        explanation:
          "Use bare **a** before *Grecia* (**a Grecia**) and contract **a + el → al** before *sur* (**al sur de Francia**).",
      },
      {
        id: "holidays-activities-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Match -ER/-IR preterite subject endings",
        question:
          "Read: *«Mis amigos subieron a la montaña y bebieron agua fría, pero yo descansé en el lago.»* Who climbed the mountain?",
        options: [
          "The narrator alone.",
          "The narrator's friends.",
          "The narrator and the friends together.",
          "The narrator's sister.",
        ],
        answerIndex: 1,
        hints: [
          "Compare the verbs **subieron / bebieron** (*-ieron*) with **descansé** (*-é*).",
          "Notice the contrast word **pero yo…** (but I…).",
        ],
        explanation:
          "**Mis amigos subieron** (*ellos*, -ieron) shows that the friends climbed the mountain, while **pero yo descansé** confirms the narrator rested by the lake instead.",
      },
      {
        id: "holidays-activities-m3-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Recognise weather tense clues",
        question:
          "Which three weather phrases are in the order **Past → Present → Future**?",
        options: [
          "Hace viento → Hizo viento → Hará viento",
          "Hará viento → Hace viento → Hizo viento",
          "Hizo viento → Hace viento → Va a hacer viento",
          "Va a hacer viento → Hizo viento → Hace viento",
        ],
        answerIndex: 2,
        hints: [
          "Identify each tense of *hacer*: *hizo* (preterite), *hace* (present), *va a hacer / hará* (future).",
          "Check which option starts with the past (*hizo*) and finishes with the future (*va a hacer*).",
        ],
        explanation:
          "**Hizo viento** (it was windy — past) → **Hace viento** (it is windy — present) → **Va a hacer viento** (it is going to be windy — future) is the exact chronological order.",
      },
      {
        id: "holidays-activities-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Distinguish por eso (therefore) vs porque (because)",
        question:
          "Choose the connective that fits the cause-and-effect logic: *En agosto hace demasiado calor en la ciudad; ___ siempre vamos a la costa.*",
        options: ["aunque", "sin embargo", "porque", "por eso"],
        answerIndex: 3,
        hints: [
          "First comes the **cause** (it's too hot in the city); second comes the **result** (we always go to the coast).",
          "Which phrase means *therefore / that's why* rather than *because*?",
        ],
        explanation:
          "**Por eso** means *therefore / for that reason*, linking the cause (*it's too hot*) to the result (*we go to the coast*). *Porque* would reverse the logic.",
      },
      {
        id: "holidays-activities-m3-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Notice billete de ida y vuelta & pasaporte",
        question:
          "Before boarding an international flight, which pair of items do you definitely need at the airport?",
        options: [
          "El pasaporte y la tarjeta de embarque.",
          "La crema solar y el billete de autobús.",
          "Las gafas de sol y la bicicleta.",
          "El senderismo y los recuerdos típicos.",
        ],
        answerIndex: 0,
        hints: [
          "Focus on airport check-in vocabulary from the transport list.",
          "What are *el pasaporte* and *la tarjeta de embarque*?",
        ],
        explanation:
          "**El pasaporte** (passport) and **la tarjeta de embarque** (boarding pass) are required to board an international flight.",
      },
      {
        id: "holidays-activities-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Contrast immediate future and simple future in reading",
        question:
          "Read Mateo's plan: *«En Semana Santa voy a descansar en el pueblo con mis abuelos, pero en el futuro viajaré a Perú porque me gustaría hacer senderismo en los Andes.»* Which trip is a longer-term future ambition?",
        options: [
          "Resting in the village with his grandparents.",
          "Travelling to Peru to go hiking in the Andes.",
          "Skiing in the Spanish Pyrenees this Easter.",
          "Swimming on the Mediterranean coast with cousins.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *En Semana Santa voy a…* (this Easter) with *en el futuro viajaré…* (in the future I will…).",
          "Note the clue *me gustaría hacer senderismo*.",
        ],
        explanation:
          "Mateo's near plan for Easter is resting in the village (*voy a descansar*), whereas his longer-term ambition (*en el futuro viajaré…*) is **travelling to Peru to hike in the Andes**.",
      },
      {
        id: "holidays-activities-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Evaluate full Year 9 multi-tense accuracy",
        question:
          "Which short paragraph uses **present**, **preterite** and **simple future** accurately without a single agreement or spelling error?",
        options: [
          "Normalmente voy a Italia. El año pasado saqué fotos y las vacaciones fue geniales. El año que viene viajaré a Grecia.",
          "Normalmente voy a Italia. El año pasado sacé fotos y las vacaciones fueron geniales. El año que viene viajaré a Grecia.",
          "Normalmente voy a Italia. El año pasado saqué fotos y las vacaciones fueron geniales. El año que viene viajaré a Grecia.",
          "Normalmente voy a Italia. El año pasado saqué fotos y las vacaciones fueron geniales. El año que viene viajará a Grecia.",
        ],
        answerIndex: 2,
        hints: [
          "Audit four checkpoints in every option: *saqué* (-car → -qué), *las vacaciones fueron* (plural verb), *geniales* (plural adj.), and *viajaré* (yo simple future).",
          "Watch out for *viajará* (él/ella) vs *viajaré* (yo)!",
        ],
        explanation:
          "**Normalmente voy** (present), **saqué fotos** (-car → -qué), **las vacaciones fueron geniales** (plural verb & adjective), and **viajaré** (*yo* simple future) is error-free from start to finish.",
      },
      {
        id: "holidays-activities-m3-q16",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Contrast bare transport noun with specific vehicle",
        question:
          "Compare *«Voy en avión»* with *«Estoy en el avión»*. Why does the first sentence drop the article **el**?",
        options: [
          "Because avión is feminine and cannot take el",
          "Because ir never allows articles after any verb",
          "Because en avión refers to a specific parked plane",
          "Because en + bare noun states the mode of transport",
        ],
        answerIndex: 3,
        hints: [
          "Think about the difference between travelling *by plane* and sitting *inside the plane*.",
          "Check the guide rule for expressing means of transport with **en**.",
        ],
        explanation:
          "Spanish uses **en + bare transport noun** (**en avión, en tren, en barco**) to state the general mode of transport, whereas *en el avión* means physically inside that specific aircraft. Adding *el* when naming how you travel is a classic English-interference trap.",
      },
      {
        id: "holidays-activities-m3-q17",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Form tú -ER preterite without trailing -s",
        question:
          "You ask a friend about their trip to Seville: *«¿Qué ___ en Sevilla y a qué hora ___ al hotel?»* (comer, volver — **tú** preterite)",
        options: [
          "comistes … volvistes",
          "comiste … volviste",
          "comió … volvió",
          "comías … volvías",
        ],
        answerIndex: 1,
        hints: [
          "Both *comer* and *volver* are regular **-ER** verbs in the preterite.",
          "Does the **tú** preterite ending **-iste** ever take a final *-s*?",
        ],
        explanation:
          "The *tú* preterite ending for regular -ER and -IR verbs is **-iste** with NO accent and NO final *-s*: **comiste** and **volviste**. Writing *comistes / volvistes* is a widespread trap caused by other *tú* endings having *-s*, while *comió / volvió* shifts to *él/ella*.",
      },
      {
        id: "holidays-activities-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Remember simple future accents except -emos",
        question:
          "Which pair of **simple future** forms (*nosotros* and *vosotros* of *viajar*) has 100% accurate written accents?",
        options: [
          "viajaremos … viajaréis",
          "viajarémos … viajaréis",
          "viajaremos … viajareis",
          "viajarémos … viajareis",
        ],
        answerIndex: 0,
        hints: [
          "List all six simple future endings: *-é, -ás, -á, -emos, -éis, -án*.",
          "Exactly ONE of the six simple future endings has NO written accent.",
        ],
        explanation:
          "Every simple future ending carries a written accent EXCEPT **-emos**, so *nosotros* is **viajaremos** (no accent) and *vosotros* is **viajaréis** (accent on *é*). Putting an accent on *viajarémos* or dropping it from *viajareis* breaks the accent rule.",
      },
      {
        id: "holidays-activities-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Track cause and effect across three time frames",
        question:
          "Read Nuria's diary: *«Cada invierno vamos a los Pirineos en coche. Sin embargo, el diciembre pasado hubo mucha niebla y mi hermano se aburrió porque no pudimos esquiar el primer día. Por eso, en el futuro iremos a una estación más alta.»* Why does Nuria's family want a higher ski resort next time?",
        options: [
          "Because the car broke down halfway up the mountains",
          "Because there was too little snow on the slopes all week",
          "Because her brother prefers sunbathing on the coast",
          "Because heavy fog stopped them skiing on the first day",
        ],
        answerIndex: 3,
        hints: [
          "Find the past weather phrase *hubo mucha niebla* (*niebla* = fog).",
          "Trace the cause (*porque no pudimos esquiar…*) linked to the consequence (*Por eso, en el futuro…*).",
        ],
        explanation:
          "Nuria explains **hubo mucha niebla** (there was lots of fog) and **no pudimos esquiar el primer día** (we couldn't ski on the first day), followed by **por eso** (therefore) introducing the future plan. Confusing *niebla* (fog) with *nieve* (snow) is a classic false-pair trap.",
      },
      {
        id: "holidays-activities-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Understand lo + masculine singular adjective",
        question:
          "In the review *«Las vacaciones fueron fantásticas; lo bueno fue que el vuelo salió puntual»*, why is **bueno** masculine singular instead of *buenas*?",
        options: [
          "Because bueno agrees with the masculine noun vacaciones",
          "Because adjectives after fue never change for gender",
          "Because lo + masculine singular adjective forms an abstract idea",
          "Because bueno is an adverb modifying the verb salió",
        ],
        answerIndex: 2,
        hints: [
          "Look at the neutral article **lo** directly in front of *bueno*.",
          "Think about parallel phrases like *lo mejor* (the best thing) and *lo peor* (the worst thing).",
        ],
        explanation:
          "In Spanish, **lo + masculine singular adjective** (*lo bueno, lo mejor, lo peor*) turns an adjective into an abstract noun phrase (*the good thing*), independent of *las vacaciones*. Thinking *vacaciones* is masculine or treating *bueno* as an adverb are common misconceptions.",
      },
    ],
  },

  // =========================================================================
  // PAPER M4: Travel Logistics, Preterite Precision & Future Wishes
  // =========================================================================
  {
    id: "holidays-activities-m4",
    title: "MCQ Paper 4 — Travel Logistics, Preterite Precision & Future Wishes",
    questions: [
      {
        id: "holidays-activities-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Check lowercase months/seasons and bare prepositions before countries",
        question:
          "Which sentence translates *In July I go to Germany and in autumn I visit France* with 100% accurate capitalisation and prepositions?",
        options: [
          "En Julio voy en Alemania y en Otoño visito Francia.",
          "En julio voy al Alemania y en otoño visito Francia.",
          "En julio voy a Alemania y en otoño visito Francia.",
          "En Julio voy a Alemania y en otoño visito a Francia.",
        ],
        answerIndex: 2,
        hints: [
          "Months (*julio*) and seasons (*otoño*) start lowercase in Spanish, and countries take bare **a** after *ir* (and NO *a* after *visitar*).",
        ],
        explanation:
          "Months (**julio**) and seasons (**otoño**) stay lowercase mid-sentence, *ir* takes bare **a** before a country (**voy a Alemania**), and *visitar* takes a country directly (**visito Francia**). Capitalising *Julio / Otoño* or writing *voy en / visito a* are classic exam errors.",
      },
      {
        id: "holidays-activities-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Match al vs a la with masculine and feminine places",
        question:
          "Fill both gaps accurately: *Los fines de semana vamos ___ lago en bici, pero en agosto volamos ___ isla de Menorca.*",
        options: ["al … a la", "a el … a la", "al … al", "en el … a la"],
        answerIndex: 0,
        hints: [
          "Check the gender of *el lago* (masculine) versus *la isla* (feminine).",
          "Remember that *a + el* contracts obligatorily after movement verbs like *ir* and *volar*.",
        ],
        explanation:
          "*El lago* is masculine singular (**a + el → al lago**), while *la isla* is feminine singular (**a la isla**). Leaving *a el* uncontracted or using *en el* for movement toward a place breaks the destination rule.",
      },
      {
        id: "holidays-activities-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Decode key station and ticket vocabulary",
        question:
          "At a Spanish train station you hear: *«Quiero un billete de ida y vuelta para Sevilla, por favor.»* What is the passenger asking for?",
        options: [
          "A single one-way coach ticket to Seville",
          "A boarding pass for an evening flight to Seville",
          "A luggage locker near the Seville train platform",
          "A return ticket to Seville and back",
        ],
        answerIndex: 3,
        hints: [
          "Break down the expression **ida y vuelta**: *ida* (going out) + *vuelta* (coming back).",
          "Note that *un billete* at a station is a ticket, not a boarding pass.",
        ],
        explanation:
          "**Un billete de ida y vuelta** literally means a ticket of *going and returning* — a **return ticket**. Confusing it with a one-way ticket (*billete de ida*) or a boarding pass (*tarjeta de embarque*) is a common vocab trap.",
      },
      {
        id: "holidays-activities-m4-q04",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holiday-activities-preterite",
        strategy: "Match nosotros subject to regular -AR preterite",
        question:
          "Complete the past sentence accurately: *El domingo pasado mi hermana y yo ___ junto al río.* (descansar)",
        options: ["descansaron", "descansamos", "descansé", "descansó"],
        answerIndex: 1,
        hints: [
          "Which subject pronoun replaces *mi hermana y yo*?",
          "Add the regular -AR *nosotros* preterite ending to *descans-*.",
        ],
        explanation:
          "*Mi hermana y yo* = **nosotros/as**, so the regular -AR preterite is **descansamos** (we rested). Choosing *descansaron* (*they*) ignores *y yo*, while *descansé* only includes *I*.",
      },
      {
        id: "holidays-activities-m4-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Match gender of el equipaje and la maleta",
        question:
          "Choose the accurate pair of nouns for the sentence: *Mi ___ es demasiado pesado, así que prefiero llevar solo una ___ pequeña.*",
        options: [
          "equipaje … maleta",
          "maleta … equipaje",
          "equipaje … vuelo",
          "retraso … pasaporte",
        ],
        answerIndex: 0,
        hints: [
          "Look closely at the adjective endings: **pesado** (masculine singular) and **una … pequeña** (feminine singular).",
          "Check the gender of *el equipaje* (luggage) versus *la maleta* (suitcase).",
        ],
        explanation:
          "**El equipaje** is masculine singular (matching *pesado*), and **la maleta** is feminine singular (matching *una … pequeña*). Assuming *equipaje* is feminine because it ends in *-e* or swapping the two nouns breaks gender agreement.",
      },
      {
        id: "holidays-activities-m4-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Match mi vs mis to singular and plural companions",
        question:
          "Complete both gaps accurately: *En primavera voy al pueblo con ___ mejor amigo, pero en verano viajo con ___ padres.*",
        options: ["mis … mi", "mi … mi", "mi … mis", "mis … mis"],
        answerIndex: 2,
        hints: [
          "Possessives agree with the **noun that follows**, not with the speaker.",
          "Count how many people are in *mejor amigo* (singular) versus *padres* (plural).",
        ],
        explanation:
          "*Mejor amigo* is singular (**con mi mejor amigo**) whereas *padres* is plural (**con mis padres**). Using singular *mi* before plural *padres* (*con mi padres*) is one of the top Year 9 agreement slips.",
      },
      {
        id: "holidays-activities-m4-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -zar → -cé spelling shield in yo preterite",
        question:
          "Complete the **yo** preterite of *empezar*: *El primer día de las vacaciones ___ un curso de vela en la costa.*",
        options: ["empezé", "empecé", "empiezé", "empezó"],
        answerIndex: 1,
        hints: [
          "*Empezar* ends in **-zar**, and Spanish never places *z* directly before *e*.",
          "Also check whether the present *e→ie* boot change (*empiezo*) stays in the preterite.",
        ],
        explanation:
          "Verbs ending in **-zar** switch **z → c** before **-é** in the *yo* preterite, and *-ar* verbs never stem-change in the preterite: **empecé** (I started). Writing *empezé* breaks Spanish spelling, and *empiezé* wrongly imports the present stem.",
      },
      {
        id: "holidays-activities-m4-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Limit -zar → -cé shield strictly to yo",
        question:
          "Complete both preterite forms of **organizar**: *El mes pasado yo ___ la ruta por el norte y mis padres ___ los vuelos.*",
        options: [
          "organizé … organizaron",
          "organicé … organicaron",
          "organizó … organizaron",
          "organicé … organizaron",
        ],
        answerIndex: 3,
        hints: [
          "In the *yo* form before *-é*, **-zar** changes to **-cé**.",
          "In the *ellos* form before *-aron*, does *z* need to change to *c*?",
        ],
        explanation:
          "Because the *-zar → -cé* change only happens before *-e*, *yo* is **organicé**, while *mis padres* (*ellos*) keeps the regular *z* before *-a*: **organizaron**. Writing *organicaron* mistakenly over-applies the *yo* spelling shield.",
      },
      {
        id: "holidays-activities-m4-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Keep -AR/-ER stem-changing verbs regular in preterite",
        question:
          "Put **probar** and **perder** into the **yo** preterite: *En Granada ___ tapas increíbles, pero casi ___ el último autocar.*",
        options: [
          "pruebé … pierdí",
          "probó … perdió",
          "probé … perdí",
          "pruebo … pierdo",
        ],
        answerIndex: 2,
        hints: [
          "*Probar* (*pruebo*) and *perder* (*pierdo*) stem-change in the present tense — do -AR/-ER verbs stem-change in the preterite?",
          "Use the infinitive stems *prob-* and *perd-* with regular *yo* preterite endings.",
        ],
        explanation:
          "Present-tense boot changes (*o→ue, e→ie*) disappear in regular -AR and -ER preterites, giving **probé** (I tried) and **perdí** (I missed). Writing *pruebé* or *pierdí* is a very tempting false transfer from the present tense.",
      },
      {
        id: "holidays-activities-m4-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Use monosyllabic preterite vio with zero accent",
        question:
          "Complete with the accurate preterite of **ver**: *Desde el barco, mi abuelo ___ tres delfines cerca de la costa.*",
        options: ["vio", "vió", "vi", "veía"],
        answerIndex: 0,
        hints: [
          "The subject is *mi abuelo* (*él*), not *yo*.",
          "Remember the spelling rule for one-syllable preterites (*vi, vio, fui, fue*).",
        ],
        explanation:
          "The *él/ella* preterite of *ver* is **vio** with **no written accent**, because it is a single syllable. Adding a false accent (*vió*) is an extremely common slip, while *vi* means *I saw* rather than *he saw*.",
      },
      {
        id: "holidays-activities-m4-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Use irregular stem tuv- for tener in preterite",
        question:
          "Complete the preterite of **tener** (*we had*): *Por culpa de la tormenta, ___ que esperar tres horas en el puerto.*",
        options: ["tenimos", "tuvimos", "tuvo", "tenemos"],
        answerIndex: 1,
        hints: [
          "*Tener* uses the irregular preterite stem **tuv-** across all six persons.",
          "Attach the *nosotros* irregular preterite ending **-imos**.",
        ],
        explanation:
          "*Tener* builds its entire preterite on **tuv-**, so *we had* is **tuvimos**. Writing *tenimos* treats *tener* as a regular -ER verb, and *tenemos* leaves the sentence in the present tense.",
      },
      {
        id: "holidays-activities-m4-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Form vosotros immediate future with vais a + infinitive",
        question:
          "Complete the question for **vosotros**: *Chicos, ¿dónde ___ recuerdos para vuestra familia?* (comprar)",
        options: [
          "vais comprar",
          "van a comprar",
          "vais a compráis",
          "vais a comprar",
        ],
        answerIndex: 3,
        hints: [
          "Notice *Chicos* and *vuestra familia*: this is Spain-standard **vosotros** (you all).",
          "Combine **vais** + **a** + the unconjugated infinitive.",
        ],
        explanation:
          "For *vosotros*, the immediate future is **vais a comprar** (*vais* + **a** + infinitive **comprar**). Dropping *a* (*vais comprar*) or double-conjugating (*vais a compráis*) breaks the three-brick immediate future rule.",
      },
      {
        id: "holidays-activities-m4-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Form él/ella simple future with infinitive + -á",
        question:
          "Complete both verbs in the **simple future** (*ella*): *El próximo julio mi prima ___ Mallorca y ___ en el mar cada mañana.* (visitar, nadar)",
        options: [
          "visitará … nadará",
          "visitaré … nadaré",
          "visitó … nadó",
          "visitarán … nadarán",
        ],
        answerIndex: 0,
        hints: [
          "*Mi prima* is **ella** (third-person singular).",
          "Attach the accented *él/ella* simple future ending **-á** to each full infinitive.",
        ],
        explanation:
          "Simple future for *él/ella* attaches **-á** to the full infinitive: **visitará** (she will visit) and **nadará** (she will swim). Choosing *-é* changes the subject to *I*, while *visitó / nadó* switches the tense to the past.",
      },
      {
        id: "holidays-activities-m4-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Contrast past hubo with present hay for weather",
        question:
          "Complete this two-day weather contrast accurately: *Anoche ___ tormenta en la montaña, pero hoy ___ mucha niebla en el lago.*",
        options: ["hay … hubo", "hizo … hace", "hubo … hace", "hubo … hay"],
        answerIndex: 3,
        hints: [
          "Both *tormenta* (storm) and *niebla* (fog) use the verb **haber** (*there is / there was*), not *hacer*.",
          "Match *anoche* (last night) to the preterite and *hoy* (today) to the present.",
        ],
        explanation:
          "Storms and fog pair with *haber*: **hubo tormenta** (past — *there was a storm*) and **hay mucha niebla** (present — *there is lots of fog*). Swapping in *hizo / hace* overuses the *hacer* weather pattern.",
      },
      {
        id: "holidays-activities-m4-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Agree adjectives with feminine singular and masculine plural nouns",
        question:
          "Complete both adjectives accurately: *La isla fue muy ___ y los monumentos fueron ___.*",
        options: [
          "tranquilo … impresionante",
          "tranquilas … impresionantes",
          "tranquila … impresionantes",
          "tranquila … impresionante",
        ],
        answerIndex: 2,
        hints: [
          "Check the article and number on BOTH nouns: **la isla** (fem. sg.) and **los monumentos** (masc. pl.).",
          "Adjectives ending in *-e* (*impresionante*) add **-s** in the plural.",
        ],
        explanation:
          "*La isla* is feminine singular (**tranquila**) and *los monumentos* is plural (**impresionantes**). Leaving *impresionante* singular or putting *tranquilo* in masculine breaks adjective agreement.",
      },
      {
        id: "holidays-activities-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Form Spain-standard vosotros preterite (-asteis / -isteis)",
        question:
          "Complete the Spain-standard **vosotros** preterite question: *Amigos, ¿___ muchas fotos y ___ zumo de naranja en Valencia?* (sacar, beber)",
        options: [
          "saquéis … bebisteis",
          "sacasteis … bebisteis",
          "sacasteis … bebasteis",
          "sacaron … bebieron",
        ],
        answerIndex: 1,
        hints: [
          "Regular *vosotros* preterite endings are **-asteis** (-AR) and **-isteis** (-ER/-IR).",
          "Does the *-car → -qué* spelling change happen in *vosotros* or ONLY in *yo*?",
        ],
        explanation:
          "*Sacar* (-AR) takes **-asteis** (**sacasteis**, with no *qu* change outside *yo*) and *beber* (-ER) takes **-isteis** (**bebisteis**). Applying *-asteis* to an -ER verb (*bebasteis*) or importing *qu* into *vosotros* are classic slips.",
      },
      {
        id: "holidays-activities-m4-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Fix double-conjugated immediate future of ir",
        question:
          "A student tries to say *I am going to go abroad* and writes *«Voy a voy al extranjero»*. What is the mistake, and what is the accurate fix?",
        options: [
          "Drop the preposition a to write Voy voy al extranjero.",
          "Change al to a el to write Voy a voy a el extranjero.",
          "Put the first verb in past tense to write Fui a voy al extranjero.",
          "Use the infinitive ir after voy a to write Voy a ir al extranjero.",
        ],
        answerIndex: 3,
        hints: [
          "Count how many conjugated verbs appear in *voy a voy*.",
          "After **voy a**, what form must the second verb ALWAYS take, even when that verb is *ir* itself?",
        ],
        explanation:
          "In the immediate future (**ir + a + infinitive**), the second verb MUST remain in the unconjugated infinitive — even when the verb is *ir* itself: **Voy a ir al extranjero**. Conjugating both verbs (*voy a voy*) is a frequent Year 9 exam error.",
      },
      {
        id: "holidays-activities-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Weigh concessive clause against overall holiday verdict",
        question:
          "Read Javier's review: *«El otoño pasado fui a Alemania con el colegio en autocar. Aunque el viaje duró catorce horas y estuvo nublado casi toda la semana, diría que lo pasé fenomenal porque visitamos museos fascinantes y probamos comida tradicional.»* Which statement accurately summarises Javier's trip?",
        options: [
          "He regretted going because the coach ride was too tiring.",
          "He enjoyed bright sunshine every day while exploring Germany.",
          "Despite the long ride and cloudy skies, he had a great time.",
          "He travelled alone by train to visit his German relatives.",
        ],
        answerIndex: 2,
        hints: [
          "Notice how **Aunque** (*Although*) introduces the negatives before the main verdict.",
          "Read what follows **diría que lo pasé fenomenal porque…**.",
        ],
        explanation:
          "Javier concedes the 14-hour coach trip and cloudy weather with **Aunque**, then delivers a clear positive verdict: **diría que lo pasé fenomenal** because of the fascinating museums and traditional food. Focusing only on the *aunque* clause misses the overall opinion.",
      },
      {
        id: "holidays-activities-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "destinations-transport",
        strategy: "Omit a after visitar before a country or city",
        question:
          "Which future travel sentence uses prepositions before countries and cities with 100% accuracy?",
        options: [
          "El próximo verano vamos a visitar Portugal y vamos a ir a Lisboa en tren.",
          "El próximo verano vamos a visitar a Portugal y vamos a ir Lisboa en tren.",
          "El próximo verano vamos visitar Portugal y vamos a ir en Lisboa en tren.",
          "El próximo verano vamos a visitar a Portugal y vamos a ir a Lisboa a tren.",
        ],
        answerIndex: 0,
        hints: [
          "Compare *visitar* (takes a country/city directly, NO *a*!) with *ir* (ALWAYS needs **a** + destination).",
          "Also check the transport preposition before *tren* and the **a** in *vamos a*.",
        ],
        explanation:
          "**Visitar** takes a place directly with NO *a* (**vamos a visitar Portugal**), whereas **ir** always requires **a** before a destination (**vamos a ir a Lisboa**), and vehicles take **en** (**en tren**). Adding *a* after *visitar* before a country is a common confusion with the personal *a*.",
      },
      {
        id: "holidays-activities-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Audit accents, contractions, weather and connectives together",
        question:
          "Which past holiday sentence contains ZERO spelling, accent, contraction or grammar errors?",
        options: [
          "En Otoño fuí al oeste de España; hizo mal tiempo, sin embargo lo pase genial.",
          "En otoño fui al oeste de España; hizo mal tiempo, sin embargo lo pasé genial.",
          "En otoño fui a el oeste de España; hace mal tiempo, sin embargo lo pasé genial.",
          "En otoño fui al oeste de España; hizo muy mal tiempo, porque lo pasé genial.",
        ],
        answerIndex: 1,
        hints: [
          "Check five checkpoints: lowercase *otoño*, no accent on *fui*, contracted *al oeste*, past weather *hizo*, and accented *pasé*.",
          "Also verify the logic of the connective between *bad weather* and *had a great time*.",
        ],
        explanation:
          "**En otoño** (lowercase season), **fui** (no accent), **al oeste** (contracted *a + el*), **hizo mal tiempo** (past weather), **sin embargo** (contrast), and **lo pasé genial** (accented *-é*) is 100% spotless. Adding an accent to *fuí* or dropping it on *pasé* are the classic mark-losing slips.",
      },
    ],
  },

  // =========================================================================
  // PAPER M5: Weather Frames, Future Plans & Authentic Reading
  // =========================================================================
  {
    id: "holidays-activities-m5",
    title: "MCQ Paper 5 — Weather Frames, Future Plans & Authentic Reading",
    questions: [
      {
        id: "holidays-activities-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Match holiday question words to the right slot",
        question:
          "Someone asks you: *«¿Con quién vas de vacaciones normalmente?»* Which reply directly answers the question?",
        options: [
          "Normalmente voy en agosto porque hace buen tiempo.",
          "Normalmente voy con mi familia y mi mejor amiga.",
          "Normalmente voy a Grecia en avión desde Madrid.",
          "Normalmente voy en tren porque es más ecológico.",
        ],
        answerIndex: 1,
        hints: [
          "Look at the two-word question opener **¿Con quién?** (*With whom?*).",
        ],
        explanation:
          "**¿Con quién?** asks about your **travel companions**, so **Normalmente voy con mi familia y mi mejor amiga** answers directly. Answering with a month (*¿Cuándo?*), place (*¿Adónde?*), or vehicle (*¿Cómo?*) responds to the wrong question word.",
      },
      {
        id: "holidays-activities-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "future-holiday-plans",
        strategy: "Pair sunny holiday weather with practical beach items",
        question:
          "Complete this packing plan logically: *Mañana va a hacer mucho sol en la playa, así que voy a llevar ___ y ___.*",
        options: [
          "la lluvia … la nieve",
          "el retraso … el puerto",
          "el autocar … la frontera",
          "la crema solar … las gafas de sol",
        ],
        answerIndex: 3,
        hints: [
          "Check the forecast: *va a hacer mucho sol* (it is going to be very sunny).",
        ],
        explanation:
          "For a very sunny day on the beach, you pack **la crema solar** (sun cream) and **las gafas de sol** (sunglasses). Remember *las gafas de sol* is always plural in Spanish, just like *sunglasses* in English.",
      },
      {
        id: "holidays-activities-m5-q03",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holiday-opinions-narratives",
        strategy: "Translate high-value opinion openers accurately",
        question:
          "Which Spanish sentence accurately translates *I would say that the trip was relaxing*?",
        options: [
          "Diría que el viaje fue relajante.",
          "Creo que el viaje fue emocionante.",
          "En mi opinión el viaje fue largo.",
          "Me gustaría que el viaje sea caro.",
        ],
        answerIndex: 0,
        hints: [
          "Look up the opinion starter meaning *I would say that…* (**diría que**) and the adjective *relaxing*.",
        ],
        explanation:
          "**Diría que** means *I would say that* and **relajante** means *relaxing*, giving **Diría que el viaje fue relajante**. Confusing *diría que* with *creo que* (*I think that*) or *en mi opinión* misses the conditional nuance.",
      },
      {
        id: "holidays-activities-m5-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Contract a + el before compass directions",
        question:
          "Complete the sentence accurately: *Todos los años viajamos ___ este de España en coche y descansamos cerca del mar.*",
        options: ["a el", "a la", "al", "en el"],
        answerIndex: 2,
        hints: [
          "All four compass directions (*el norte, el sur, el este, el oeste*) are masculine singular.",
          "After movement verb *viajar*, what happens to *a + el*?",
        ],
        explanation:
          "Compass points are masculine singular (*el este*), so *viajar a + el este* contracts obligatorily to **al este de España**. Writing *a el* uncontracted or using *en el* for movement toward a region is incorrect.",
      },
      {
        id: "holidays-activities-m5-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Extract departure time, place and document from a notice",
        question:
          "Read the departure notice: *«Ferri a Palma de Mallorca — Puerto Norte — Salida: 09:30 — Embarque con pasaporte.»* What must passengers do?",
        options: [
          "Go to the train station at 09:30 with a return ticket.",
          "Arrive at the airport before 09:30 to check their luggage.",
          "Catch the coach from the south harbour without documents.",
          "Board the ferry at the North Port at 09:30 with a passport.",
        ],
        answerIndex: 3,
        hints: [
          "Check the key travel nouns: *ferri*, *Puerto Norte*, *salida*, and *pasaporte*.",
          "Does the notice mention an airport, a train station, or a port?",
        ],
        explanation:
          "**Ferri** (ferry), **Puerto Norte** (North Port), **Salida: 09:30** (departure 9:30), and **con pasaporte** (with passport) tell passengers to board at the North Port at 9:30 with their passport. Confusing *puerto* (port) with *aeropuerto* (airport) is a classic reading trap.",
      },
      {
        id: "holidays-activities-m5-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Identify él/ella preterite via final accented -ó",
        question:
          "In the sentence *«Anoche Lucía bailó en la plaza y compró helados»*, what proves that Lucía (not *I*) performed completed past actions?",
        options: [
          "The final -o without an accent always marks third-person past.",
          "The accented -ó endings paired with the past time marker anoche.",
          "The words plaza and helados can only follow preterite verbs.",
          "Spanish verbs always describe past events when a name comes first.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *bailo / compro* (no accent) with *bailó / compró* (accented **-ó**).",
          "Also check the opening time clue **anoche** (*last night*).",
        ],
        explanation:
          "The written accent on **-ó** (**bailó, compró**) signals *él/ella* preterite, confirmed by **anoche** (*last night*). Without that accent, *bailo* and *compro* flip completely to *yo* present tense (*I dance / I buy*).",
      },
      {
        id: "holidays-activities-m5-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Apply -gar → -gué and -car → -qué together in yo",
        question:
          "Complete both **yo** preterite verbs (*pagar*, *sacar*): *En el mercado ___ los recuerdos en efectivo y luego ___ fotos de la plaza.*",
        options: [
          "pagué … saqué",
          "pagé … sacé",
          "pagó … sacó",
          "pago … saco",
        ],
        answerIndex: 0,
        hints: [
          "*Pagar* ends in **-gar** and *sacar* ends in **-car**.",
          "Before *-é* in the *yo* preterite, keep both hard consonant sounds alive.",
        ],
        explanation:
          "To preserve the hard /g/ and /k/ sounds before *-é*, **pagar → pagué** (*-gar → -gué*) and **sacar → saqué** (*-car → -qué*). Writing *pagé / sacé* changes the pronunciation, while *pagó / sacó* shifts the subject to *él/ella*.",
      },
      {
        id: "holidays-activities-m5-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Conjugate irregular hacer for nosotros and ellos",
        question:
          "Complete both preterite forms of **hacer**: *El verano pasado nosotros ___ vela por la tarde y mis primos ___ senderismo.*",
        options: [
          "hacimos … hacieron",
          "hizo … hicieron",
          "hicimos … hicieron",
          "hacemos … hacen",
        ],
        answerIndex: 2,
        hints: [
          "*Hacer* uses the irregular preterite stem **hic-** (changing to *hiz-* only in *él/ella*).",
          "Attach the irregular endings **-imos** (*nosotros*) and **-ieron** (*ellos*).",
        ],
        explanation:
          "In the preterite, *hacer* takes **hicimos** (*nosotros*) and **hicieron** (*ellos*), with no written accents. Writing *hacimos / hacieron* wrongly treats *hacer* as a regular -ER verb, and *hacemos / hacen* stays in the present tense.",
      },
      {
        id: "holidays-activities-m5-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Use irregular él/ella preterite tuvo without accent",
        question:
          "Complete the sentence in the preterite using **tener**: *Nuestro vuelo a Italia ___ un retraso de una hora por el viento.*",
        options: ["tuvo", "tuvó", "tenió", "tuve"],
        answerIndex: 0,
        hints: [
          "The subject is *nuestro vuelo* (*it*, third-person singular).",
          "Remember that strong irregular preterites (*tuve, tuvo, hice, hizo*) NEVER take accents.",
        ],
        explanation:
          "The *él/ella/it* preterite of *tener* is **tuvo**, with **no written accent**. Writing *tuvó* adds a false regular accent, *tenió* ignores the irregular stem *tuv-*, and *tuve* means *I had*.",
      },
      {
        id: "holidays-activities-m5-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Combine immediate future voy a ir with al campo and en bici",
        question:
          "How do you translate *This spring I am going to go to the countryside by bike* accurately?",
        options: [
          "Esta primavera voy ir al campo en bicicleta.",
          "Esta primavera voy a ir a el campo a bicicleta.",
          "Esta Primavera voy a voy al campo en bicicleta.",
          "Esta primavera voy a ir al campo en bicicleta.",
        ],
        answerIndex: 3,
        hints: [
          "Check four details: lowercase *primavera*, **voy a ir**, contracted **al campo**, and **en bicicleta**.",
          "Never drop **a** in the immediate future or double-conjugate *ir*.",
        ],
        explanation:
          "**Esta primavera voy a ir al campo en bicicleta** nails every rule: lowercase season, three-part immediate future (**voy a ir**), contraction (**al campo**), and **en** + bare vehicle (**en bicicleta**). Dropping *a* or writing *a el campo* loses accuracy marks.",
      },
      {
        id: "holidays-activities-m5-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Use irregular simple future stem tendr- for yo and ellos",
        question:
          "Complete both verbs in the **simple future** (*tener*): *En el futuro yo ___ más tiempo para viajar y mis amigos ___ dinero para ir a Japón.*",
        options: [
          "teneré … tenerán",
          "tendrá … tendrán",
          "tendré … tendrán",
          "tuve … tuvieron",
        ],
        answerIndex: 2,
        hints: [
          "*Tener* uses the irregular simple future stem **tendr-**.",
          "Attach **-é** for *yo* and **-án** for *ellos* (*mis amigos*).",
        ],
        explanation:
          "Adding the simple future endings to the irregular stem **tendr-** gives **tendré** (*I will have*) and **tendrán** (*they will have*). Writing *teneré / tenerán* forgets the irregular stem, while *tendrá* mismatches *yo*.",
      },
      {
        id: "holidays-activities-m5-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Convert immediate future weather to simple future",
        question:
          "Rewrite *«Mañana va a hacer buen tiempo en Valencia»* using the **simple future** (*will be*).",
        options: [
          "Mañana hacerá buen tiempo en Valencia.",
          "Mañana hará buen tiempo en Valencia.",
          "Mañana hizo buen tiempo en Valencia.",
          "Mañana haré buen tiempo en Valencia.",
        ],
        answerIndex: 1,
        hints: [
          "*Hacer* has the shortened irregular simple future stem **har-**.",
          "Weather always uses the **third-person singular** ending (**-á**), not *yo* (*-é*).",
        ],
        explanation:
          "The third-person singular simple future of *hacer* is **hará** (**Mañana hará buen tiempo**). Using *hacerá* forgets the irregular stem, *hizo* shifts to the past, and *haré* wrongly means *I will do*.",
      },
      {
        id: "holidays-activities-m5-q13",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Sequence past, present and future weather expressions",
        question:
          "Which forecast accurately translates *Yesterday it was cloudy, today it is raining, and tomorrow it is going to be sunny*?",
        options: [
          "Ayer está nublado, hoy llovió y mañana va a hacer sol.",
          "Ayer hizo nublado, hoy llueve y mañana va hacer sol.",
          "Ayer estuvo nublado, hoy llover y mañana hace sol.",
          "Ayer estuvo nublado, hoy llueve y mañana va a hacer sol.",
        ],
        answerIndex: 3,
        hints: [
          "Check each weather verb for its time marker: *ayer* (past), *hoy* (present), *mañana* (immediate future).",
          "Remember *nublado* uses *estar* (**estuvo**), and immediate future needs **va a hacer**.",
        ],
        explanation:
          "**Ayer estuvo nublado** (past *estar*) + **hoy llueve** (present *llover*) + **mañana va a hacer sol** (immediate future *hacer*) matches all three time frames cleanly. Using *hizo nublado* or dropping *a* in *va hacer* breaks core grammar rules.",
      },
      {
        id: "holidays-activities-m5-q14",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Use así que to introduce a logical consequence",
        question:
          "Choose the connective that fits the result clause: *El vuelo era demasiado caro, ___ decidimos viajar en autocar.*",
        options: ["así que", "porque", "aunque", "sin embargo"],
        answerIndex: 0,
        hints: [
          "Clause 1 gives the reason (the flight was too expensive); Clause 2 gives the **consequence** (we decided to go by coach).",
          "Which Spanish phrase means *so / therefore*?",
        ],
        explanation:
          "**Así que** means *so / therefore* and links a cause to its logical result. Using *porque* (*because*) would reverse the cause and effect, while *aunque* and *sin embargo* introduce contrast rather than consequence.",
      },
      {
        id: "holidays-activities-m5-q15",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Agree both -e and -o/-a adjectives with las vacaciones",
        question:
          "Complete both adjectives to agree with *las vacaciones*: *En mi opinión, las vacaciones en Costa Rica fueron ___ y muy ___.*",
        options: [
          "emocionante … estupendas",
          "emocionantes … estupendas",
          "emocionantes … estupendos",
          "emocionantas … estupendas",
        ],
        answerIndex: 1,
        hints: [
          "*Las vacaciones* is **feminine plural**.",
          "How do adjectives ending in *-e* (*emocionante*) versus *-o* (*estupendo*) form the feminine plural?",
        ],
        explanation:
          "Adjectives ending in *-e* only add **-s** for plural (**emocionantes** — NEVER *-as*!), while *-o* adjectives switch to **-as** for feminine plural (**estupendas**). Writing *emocionantas* or masculine *estupendos* breaks agreement rules.",
      },
      {
        id: "holidays-activities-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Understand why simple future keeps the whole infinitive",
        question:
          "Why do regular Spanish **simple future** verbs like *viajaré* and *comeremos* keep the full infinitive instead of chopping off *-ar / -er / -ir*?",
        options: [
          "Because Spanish drops endings only when talking about plural subjects.",
          "Because simple future verbs are actually adjectives glued to a noun.",
          "Because the tense evolved by attaching haber endings onto the full infinitive.",
          "Because keeping -ar/-er/-ir prevents any verb from ever being irregular.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the guide's *Why it works* explanation of how *viajar + he* fused historically.",
          "Compare the future endings (*-é, -ás, -á, -emos, -éis, -án*) with the present tense of *haber* (*he, has, ha, hemos, habéis, han*).",
        ],
        explanation:
          "Historically, the Spanish simple future formed by attaching the present of **haber** onto the **entire infinitive** (*viajar + he → viajaré*), which is why regular verbs keep *-ar/-er/-ir* intact and why the endings mirror *he, has, ha, hemos, habéis, han*. Note that irregular stems like *har-* still exist, so keeping the infinitive doesn't eliminate all irregulars.",
      },
      {
        id: "holidays-activities-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Separate two people's past holiday activities in reading",
        question:
          "Read carefully: *«El año pasado yo fui al norte de España con el colegio, donde hice senderismo y crucé un puente antiguo. Mi hermano, en cambio, fue a Mallorca con sus amigos, tomó el sol y practicó deportes acuáticos.»* Which activities did the **narrator** do?",
        options: [
          "Went hiking and crossed an old bridge in northern Spain.",
          "Sunbathed and did water sports on the island of Mallorca.",
          "Travelled to Mallorca with school friends to go sailing.",
          "Visited an old bridge in Mallorca after playing volleyball.",
        ],
        answerIndex: 0,
        hints: [
          "Track the subject pronouns and verb endings: **yo fui / hice / crucé** versus **mi hermano fue / tomó / practicó**.",
          "Notice the contrast phrase **en cambio** (*on the other hand*).",
        ],
        explanation:
          "The narrator's *yo* verbs (**fui al norte de España, hice senderismo, crucé un puente antiguo**) confirm they went hiking and crossed an old bridge in northern Spain. Sunbathing and water sports in Mallorca belong to *mi hermano* (*tomó, practicó*).",
      },
      {
        id: "holidays-activities-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Interpret a multi-day simple future Spanish weather forecast",
        question:
          "Read the weekend forecast: *«Viernes: estará nublado y hará viento en la costa. Sábado: lloverá por la mañana, pero hará sol por la tarde. Domingo: hará mucho calor y buen tiempo todo el día.»* Which day is best for sunbathing **all day**?",
        options: [
          "Friday, because the coast will be sunny and calm.",
          "Sunday, because it will be very hot with good weather.",
          "Saturday, because it will stay dry from morning to night.",
          "Friday and Saturday equally, because neither day has rain.",
        ],
        answerIndex: 1,
        hints: [
          "Scan all three days for negative weather words (*nublado, viento, lloverá*).",
          "Check which day promises good weather **todo el día** (*all day*).",
        ],
        explanation:
          "**Domingo: hará mucho calor y buen tiempo todo el día** means Sunday will be very hot with good weather all day. Friday is cloudy and windy (*nublado y viento*), and Saturday rains in the morning (*lloverá por la mañana*) before clearing up later.",
      },
      {
        id: "holidays-activities-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Switch y to e before words starting with i- or hi-",
        question:
          "In Spanish, *y* (*and*) changes to **e** before words starting with the /i/ sound (*i-* or *hi-*). Which holiday sentence applies this rule accurately?",
        options: [
          "Fui a Italia y hice mucho turismo en Roma.",
          "Visité Madrid e saqué muchísimas fotos allí.",
          "Voy a España e voy a nadar en el mar.",
          "Fui a la costa en agosto e hizo mucho sol.",
        ],
        answerIndex: 3,
        hints: [
          "Remember that Spanish **h** is silent, so *hizo* and *hice* begin with the /i/ sound.",
          "You only switch *y → e* directly before *i-* or *hi-*, NOT before consonants like *s* or *v*.",
        ],
        explanation:
          "Because **h** is silent in Spanish, *hizo* starts with the /i/ sound, so *y hizo* becomes **e hizo** (**Fui a la costa en agosto e hizo mucho sol**). Writing *y hice* misses the sound clash, while using *e* before *saqué* or *voy* over-applies the rule.",
      },
      {
        id: "holidays-activities-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Spot a subtle verb-form error when proofreading four sentences",
        question:
          "A classmate asks you to proofread four sentences for a Spanish holiday brochure. Which sentence contains a verb-form mistake that needs fixing?",
        options: [
          "Normalmente vamos al extranjero en avión porque es muy rápido.",
          "El año pasado probé platos típicos en Valencia y lo pasé bomba.",
          "En el futuro me gustaría visito Costa Rica porque hay playas preciosas.",
          "El próximo verano haremos senderismo en los Pirineos con mis primos.",
        ],
        answerIndex: 2,
        hints: [
          "Audit every verb pair across all four sentences — especially verbs following *me gustaría*.",
          "Remember: *me gustaría* MUST be followed by an unconjugated infinitive.",
        ],
        explanation:
          "**Me gustaría visito** is wrong because *me gustaría* must be followed directly by the **infinitive** (**me gustaría visitar**). All three other sentences use accurate contractions (*al extranjero*), preterite forms (*probé, lo pasé*), and irregular simple future (*haremos*).",
      },
    ],
  },

  // =========================================================================
  // PAPER M6: Exam-Style Reading, Error Spotting & 4-Tense Mastery
  // =========================================================================
  {
    id: "holidays-activities-m6",
    title: "MCQ Paper 6 — Exam-Style Reading, Error Spotting & 4-Tense Mastery",
    questions: [
      {
        id: "holidays-activities-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "destinations-transport",
        strategy: "Match plural masculine a los vs feminine singular a la",
        question:
          "Complete both destinations accurately: *En invierno vamos ___ Pirineos para esquiar, pero en verano preferimos ir ___ playa.*",
        options: ["al … a la", "a las … a la", "a los … al", "a los … a la"],
        answerIndex: 3,
        hints: [
          "Check the number and gender of *los Pirineos* (masculine plural) and *la playa* (feminine singular).",
        ],
        explanation:
          "*Los Pirineos* is masculine plural (**a los Pirineos**) and *la playa* is feminine singular (**a la playa**). Using *al* makes the plural mountain range singular, while *a las* mismatches the masculine gender.",
      },
      {
        id: "holidays-activities-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        guideRef: "holiday-activities-preterite",
        strategy: "Combine nosotros pasarlo idiom with singular ser reaction",
        question:
          "Complete this negative holiday review accurately: *Perdimos el pasaporte, llovió toda la semana y ___ fatal: el viaje ___ un desastre.*",
        options: [
          "lo pasé … fueron",
          "lo pasamos … fue",
          "lo pasaron … fui",
          "lo pasamos … fueron",
        ],
        answerIndex: 1,
        hints: [
          "Look at *Perdimos* (*we lost*) to identify the subject of *pasarlo*, and look at *el viaje* (singular!) for *ser*.",
        ],
        explanation:
          "To match *perdimos* (*nosotros*), use **lo pasamos fatal** (*we had an awful time*), and because *el viaje* is masculine singular, use **fue un desastre** (*it was a disaster*). Mixing in *fueron* wrongly uses the plural verb with singular *el viaje*.",
      },
      {
        id: "holidays-activities-m6-q03",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Use en + bare transport noun for metro and bici",
        question:
          "Complete both urban transport phrases accurately: *Cuando visito Madrid me muevo ___ metro, pero en mi pueblo siempre voy ___ bici.*",
        options: ["a … en", "en el … a la", "en … en", "con … en"],
        answerIndex: 2,
        hints: [
          "Are *metro* and *bici* vehicles or on-foot exceptions?",
          "Check whether Spanish includes *el / la* after *en* for general means of transport.",
        ],
        explanation:
          "Both *metro* and *bici* (short for *bicicleta*) are vehicles, so both take **en** with no article: **en metro** and **en bici**. Putting *a* before a vehicle or inserting *el/la* (*en el metro*) breaks the bare-transport rule.",
      },
      {
        id: "holidays-activities-m6-q04",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Match irregular preterite of ir to tú and ellos",
        question:
          "Complete both questions in the preterite using **ir**: *¿Adónde ___ tú el verano pasado y cómo ___ tus padres?*",
        options: [
          "fuiste … fueron",
          "fuistes … fueron",
          "fue … fuiste",
          "fuiste … fuimos",
        ],
        answerIndex: 0,
        hints: [
          "Recall the six forms of *ir/ser* in the preterite: *fui, fuiste, fue, fuimos, fuisteis, fueron*.",
          "Never add an extra *-s* to *fuiste*, and match *tus padres* to **ellos**.",
        ],
        explanation:
          "For *tú*, *ir* in the preterite is **fuiste** (never *fuistes*), and for *tus padres* (*ellos*), it is **fueron**. Writing *fuistes* adds a non-standard *-s*, while *fuimos* wrongly means *we went*.",
      },
      {
        id: "holidays-activities-m6-q05",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Conjugate ver in preterite for nosotros and ellos",
        question:
          "Complete both preterite forms of **ver**: *En Sevilla nosotros ___ monumentos antiguos y mis amigos ___ un espectáculo de baile.*",
        options: [
          "vemos … vieron",
          "vimos … vieron",
          "vimos … veron",
          "vi … vieron",
        ],
        answerIndex: 1,
        hints: [
          "*Ver* uses the short stem **v-** + regular -ER/-IR preterite endings, with no written accents.",
          "Match *nosotros* (**-imos**) and *mis amigos* (**-ieron**).",
        ],
        explanation:
          "In the preterite, *ver* gives **vimos** (*we saw*) and **vieron** (*they saw*). Choosing *vemos* slips back into present tense, and *veron* drops the required *i* from *-ieron*.",
      },
      {
        id: "holidays-activities-m6-q06",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-activities-preterite",
        strategy: "Distinguish -ER present (-emos) from preterite (-imos)",
        question:
          "Complete the past contrast accurately (**nosotros**): *Todos los días comemos fruta en casa, pero ayer en Málaga ___ pescado fresco y ___ limonada.*",
        options: [
          "comemos … bebemos",
          "comamos … bebamos",
          "comieron … bebieron",
          "comimos … bebimos",
        ],
        answerIndex: 3,
        hints: [
          "Unlike -AR and -IR verbs, **-ER** verbs DO change spelling between present (*-emos*) and preterite (*-imos*) in *nosotros*!",
          "Use the time clue *ayer* (yesterday) to pick the preterite pair.",
        ],
        explanation:
          "Regular -ER verbs switch from present *-emos* (*comemos*) to preterite **-imos** for *nosotros*: **comimos** (we ate) and **bebimos** (we drank). Keeping *comemos / bebemos* leaves the completed yesterday actions in the present tense.",
      },
      {
        id: "holidays-activities-m6-q07",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Pair immediate future él/ella with me gustaría + infinitive",
        question:
          "Complete both future clauses accurately: *El próximo fin de semana mi madre ___ en el lago, pero a mí me gustaría ___ vela en el mar.* (descansar, hacer)",
        options: [
          "va descansar … hacer",
          "va a descansar … hago",
          "va a descansar … hacer",
          "van a descansar … hacer",
        ],
        answerIndex: 2,
        hints: [
          "*Mi madre* is singular (*ella* → **va a + infinitive**).",
          "Check what verb form always follows *me gustaría*.",
        ],
        explanation:
          "For *mi madre*, use **va a descansar** (keeping **a** and infinitive *descansar*), and after *me gustaría*, keep the infinitive **hacer**. Dropping *a* (*va descansar*) or conjugating *hago* after *me gustaría* are classic exam errors.",
      },
      {
        id: "holidays-activities-m6-q08",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Use irregular simple future stem saldr- for nosotros and ellos",
        question:
          "Complete both verbs in the **simple future** (*salir*): *El sábado que viene nosotros ___ temprano del hotel y mis primos ___ a cenar tapas.*",
        options: [
          "saldremos … saldrán",
          "saliremos … saldrán",
          "saldrémos … saldrán",
          "salimos … salieron",
        ],
        answerIndex: 0,
        hints: [
          "*Salir* uses the irregular simple future stem **saldr-**.",
          "Remember that **-emos** has NO written accent, whereas **-án** DOES carry an accent.",
        ],
        explanation:
          "Using the irregular stem **saldr-** gives **saldremos** (no accent on *-emos*) and **saldrán** (accent on *-án*). Writing *saliremos* forgets the irregular stem, and *saldrémos* adds an incorrect accent.",
      },
      {
        id: "holidays-activities-m6-q09",
        kind: "mcq",
        difficulty: "core",
        guideRef: "future-holiday-plans",
        strategy: "Use va a estar nublado and va a haber tormenta",
        question:
          "Complete the weather forecast in the **immediate future**: *Según el pronóstico, mañana ___ nublado por la mañana y ___ tormenta por la noche.*",
        options: [
          "va a hacer … va a hacer",
          "va a está … va a hay",
          "va a ser … va a tener",
          "va a estar … va a haber",
        ],
        answerIndex: 3,
        hints: [
          "Which infinitives lie behind *está nublado* and *hay tormenta*?",
          "After **va a**, you MUST use those infinitives — never conjugated *está* or *hay*!",
        ],
        explanation:
          "The infinitives behind *está nublado* and *hay tormenta* are **estar** and **haber**, giving **va a estar nublado** and **va a haber tormenta**. Writing *va a está / va a hay* wrongly puts conjugated verbs after *va a*, while *hacer* doesn't fit *nublado* or *tormenta*.",
      },
      {
        id: "holidays-activities-m6-q10",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Open a balanced concession with Aunque",
        question:
          "Choose the best connective to open this balanced review: *___ hizo mucho frío en Alemania, disfrutamos del viaje porque la ciudad fue preciosa.*",
        options: ["Por eso", "Además", "Aunque", "Porque"],
        answerIndex: 2,
        hints: [
          "Clause 1 is negative (*it was very cold*), while Clause 2 is positive (*we enjoyed the trip*).",
          "Which connective means *Although* and can open a sentence smoothly?",
        ],
        explanation:
          "**Aunque** (*Although*) opens the concessive clause cleanly before the positive verdict (*we enjoyed the trip*). Using *Por eso* (*Therefore*) or *Porque* (*Because*) would absurdly claim that freezing cold caused them to enjoy the trip.",
      },
      {
        id: "holidays-activities-m6-q11",
        kind: "mcq",
        difficulty: "core",
        guideRef: "holiday-opinions-narratives",
        strategy: "Match adjective gender to la ciudad vs el pueblo",
        question:
          "Complete both adjectives accurately: *La ciudad fue demasiado ___, así que preferimos el pueblo porque fue más ___.*",
        options: [
          "ruidosa … tranquilo",
          "ruidoso … tranquila",
          "ruidosa … tranquila",
          "ruidosas … tranquilos",
        ],
        answerIndex: 0,
        hints: [
          "Check the article of BOTH nouns: **la ciudad** (feminine singular) versus **el pueblo** (masculine singular).",
          "Match *-a* to feminine singular and *-o* to masculine singular.",
        ],
        explanation:
          "*La ciudad* is feminine singular (**ruidosa**) and *el pueblo* is masculine singular (**tranquilo**). Keeping both adjectives the same gender (*ruidosa … tranquila*) or making them plural (*ruidosas … tranquilos*) breaks noun-adjective agreement.",
      },
      {
        id: "holidays-activities-m6-q12",
        kind: "mcq",
        difficulty: "core",
        guideRef: "destinations-transport",
        strategy: "Match travel hubs (aeropuerto, puerto, estación) to vehicles",
        question:
          "Complete both travel hubs accurately: *Facturamos las maletas y mostramos la tarjeta de embarque en ___, pero tomamos el ferri en ___.*",
        options: [
          "el puerto … el aeropuerto",
          "el aeropuerto … el puerto",
          "la estación de tren … el campo",
          "el aeropuerto … la frontera",
        ],
        answerIndex: 1,
        hints: [
          "Where do you check suitcases and show a **tarjeta de embarque** (boarding pass)?",
          "Where do boats and ferries (**el ferri**) depart from?",
        ],
        explanation:
          "You check bags and show your boarding pass at **el aeropuerto** (the airport), and you board a ferry at **el puerto** (the port / harbour). Swapping *puerto* and *aeropuerto* reverses the two hubs.",
      },
      {
        id: "holidays-activities-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Explain how dropping an accent flips tense and person",
        question:
          "A learner means to write *«Mi amiga nadó en el lago»* (*My friend swam in the lake*), but drops the accent and writes *«Mi amiga nado en el lago»*. What grammar error does that create?",
        options: [
          "Nado becomes simple future, turning the sentence into next summer.",
          "Nado becomes plural, making it disagree with singular mi amiga.",
          "Nado becomes present-tense I swim, mismatching both tense and subject.",
          "Nado becomes an infinitive, leaving the sentence with no main verb.",
        ],
        answerIndex: 2,
        hints: [
          "Identify the exact person and tense of **nado** (no accent) versus **nadó** (accented *-ó*).",
          "Does *nado* match the subject *mi amiga* (*ella*) or the past time frame?",
        ],
        explanation:
          "Without the written accent, **nado** is *yo* present tense (*I swim*), so *Mi amiga nado* clashes with both the subject (*ella*) and the past tense. Keeping the accent on **-ó** (**nadó**) is essential for meaning, not decoration.",
      },
      {
        id: "holidays-activities-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-activities-preterite",
        strategy: "Audit four preterite verbs for accents and spelling shields",
        question:
          "Which sentence conjugates ALL FOUR past holiday verbs accurately with zero accent or spelling mistakes?",
        options: [
          "Ayer fuí al parque, hice deporte, saqué fotos y jugué al tenis.",
          "Ayer fui al parque, hice deporte, saqué fotos y jugué al tenis.",
          "Ayer fui al parque, hicé deporte, sacé fotos y jugué al tenis.",
          "Ayer fui al parque, hice deporte, saqué fotos y juegué al tenis.",
        ],
        answerIndex: 1,
        hints: [
          "Check every verb: irregulars *fui* and *hice* (NO accents!), *-car* verb *saqué*, and *-gar* verb *jugué* (NO *ue*!).",
          "Eliminate any version with *fuí*, *hicé*, *sacé*, or *juegué*.",
        ],
        explanation:
          "**Fui** and **hice** take zero accents, **saqué** applies *-car → -qué*, and **jugué** applies *-gar → -gué* without the present *ue* change. Every distractor slips on one of those four classic Year 9 traps (*fuí, hicé, sacé, juegué*).",
      },
      {
        id: "holidays-activities-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Contrast immediate future voy a ir with simple future iré",
        question:
          "Which sentence accurately translates *Next year I am going to go to France, and in the future I will go to Japan*?",
        options: [
          "El próximo año voy a ir a Francia y en el futuro iré a Japón.",
          "El próximo año voy ir a Francia y en el futuro iré a Japón.",
          "El próximo año voy a voy a Francia y en el futuro irá a Japón.",
          "El próximo año iré a Francia y en el futuro voy a ir en Japón.",
        ],
        answerIndex: 0,
        hints: [
          "Match *am going to go* to the immediate future (**voy a ir**) and *will go* to the simple future (**iré**).",
          "Check the preposition before *Japón* (*a*, not *en*) and the *yo* ending (*-é*, not *-á*).",
        ],
        explanation:
          "**Voy a ir a Francia** accurately renders *I am going to go to France* (keeping **a** + infinitive **ir**), and **iré a Japón** accurately renders *I will go to Japan* (*ir + -é*). Dropping *a*, writing *voy a voy*, or using *irá* (*he/she will go*) all break accuracy.",
      },
      {
        id: "holidays-activities-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Locate specific lowlight detail in a 3-tense holiday blog",
        question:
          "Read Alba's blog: *«Normalmente en Semana Santa vamos al campo con mis abuelos en coche. El año pasado, sin embargo, fuimos a Tenerife en avión. Lo mejor fue que buceamos en el mar e hizo un tiempo estupendo; lo peor fue que nuestro vuelo de vuelta tuvo un retraso de tres horas. El año que viene iremos a Grecia porque me gustaría visitar islas nuevas.»* What was the lowlight of Alba's trip to Tenerife?",
        options: [
          "They could not dive in the sea because of a storm.",
          "They had to stay in the countryside instead of an island.",
          "Her grandparents refused to travel on an aeroplane.",
          "Their return flight was delayed by three hours.",
        ],
        answerIndex: 3,
        hints: [
          "Locate the exact phrase **lo peor fue que…** (*the worst thing was that…*).",
          "Decode *vuelo de vuelta*, *tuvo un retraso*, and *tres horas*.",
        ],
        explanation:
          "Alba writes **lo peor fue que nuestro vuelo de vuelta tuvo un retraso de tres horas** (*the worst thing was that our return flight had a three-hour delay*). The weather was actually great (*hizo un tiempo estupendo*), and the countryside is her usual Easter routine.",
      },
      {
        id: "holidays-activities-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Compare two speakers' opposing holiday preferences",
        question:
          "Read the forum exchange: *Tomás: «Prefiero ir a la montaña en invierno para esquiar porque odio el calor.» Paula: «A mí no me gusta el frío; prefiero viajar a la costa en agosto para tomar el sol y hacer vela.»* Why does Tomás choose winter mountain holidays?",
        options: [
          "Because he enjoys sailing and warm August weather.",
          "Because he wants to ski and dislikes hot weather.",
          "Because mountain trips are always cheaper than coastal ones.",
          "Because Paula refuses to travel with him in summer.",
        ],
        answerIndex: 1,
        hints: [
          "Focus strictly on Tomás's words, not Paula's reply.",
          "Translate *para esquiar porque odio el calor* carefully.",
        ],
        explanation:
          "Tomás states **para esquiar porque odio el calor** (in order to ski because I hate the heat). Sailing and sunbathing in August belong to Paula, so mixing up the two speakers is the key reading trap.",
      },
      {
        id: "holidays-activities-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "destinations-transport",
        strategy: "Audit contraction, transport, season case and plural possessive",
        question:
          "You are editing four drafts for a travel guide about winter trips to southern Spain. Which version gets the season, contraction, transport, possessive and walking phrase completely right?",
        options: [
          "Todos los años en invierno vamos al sur de España en tren con mis padres y exploramos el centro a pie.",
          "Todos los años en Invierno vamos al sur de España en el tren con mis padres y exploramos el centro a pie.",
          "Todos los años en invierno vamos a el sur de España en tren con mis padres y exploramos el centro a pie.",
          "Todos los años en invierno vamos al sur de España en tren con mi padres y exploramos el centro en pie.",
        ],
        answerIndex: 0,
        hints: [
          "Check five targets in every sentence: lowercase *invierno*, contracted *al sur*, bare *en tren*, plural *mis padres*, and *a pie*.",
          "Eliminate any sentence with capital *Invierno* / *en el tren*, uncontracted *a el*, singular *mi padres*, or *en pie*.",
        ],
        explanation:
          "Lowercase **en invierno**, contracted **al sur**, bare vehicle **en tren**, plural possessive **con mis padres**, and **a pie** (*on foot*) are all 100% accurate. Each distractor breaks those headline destination-and-transport rules (*Invierno / en el tren*, *a el sur*, or *mi padres / en pie*).",
      },
      {
        id: "holidays-activities-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "future-holiday-plans",
        strategy: "Audit immediate future, simple future irregulars and weather",
        question:
          "Only ONE of these Pyrenees ski plans uses the immediate future, weather modifier and irregular simple future stems accurately. Which version should you submit?",
        options: [
          "El próximo invierno vamos esquiar en los Pirineos; aunque hará mucho frío, tendremos unas vacaciones inolvidables.",
          "El próximo invierno vamos a esquiar en los Pirineos; aunque hará muy frío, tendremos unas vacaciones inolvidables.",
          "El próximo invierno vamos a esquiar en los Pirineos; aunque hará mucho frío, tendremos unas vacaciones inolvidables.",
          "El próximo invierno vamos a esquiar en los Pirineos; aunque hacerá mucho frío, teneremos unas vacaciones inolvidables.",
        ],
        answerIndex: 2,
        hints: [
          "Audit four checkpoints: **vamos a esquiar** (keep *a*!), **hará** (irregular *har-*), **mucho frío** (not *muy*!), and **tendremos** (irregular *tendr-*).",
          "Only ONE version clears all four checkpoints cleanly.",
        ],
        explanation:
          "**Vamos a esquiar** (keeps *a*), **hará mucho frío** (irregular *har-* + noun modifier *mucho*), and **tendremos** (irregular *tendr-* with no accent on *-emos*) is spotless. Dropping *a*, writing *muy frío*, or writing regularised *hacerá / teneremos* are classic future-tense traps.",
      },
      {
        id: "holidays-activities-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        guideRef: "holiday-opinions-narratives",
        strategy: "Recognise all four Year 9 tenses in sequence",
        question:
          "Read Lucía's four holiday notes:\n1. *En primavera visito a mis abuelos en el pueblo.*\n2. *Ayer saqué fotos en el puerto.*\n3. *Mañana vamos a bucear en la isla.*\n4. *En el futuro haré senderismo en los Andes.*\n\nWhich sequence names the four tenses used in sentences 1 to 4?",
        options: [
          "Preterite → Present → Simple future → Immediate future",
          "Present → Immediate future → Preterite → Simple future",
          "Present → Preterite → Simple future → Immediate future",
          "Present → Preterite → Immediate future → Simple future",
        ],
        answerIndex: 3,
        hints: [
          "Inspect the four main verbs: *visito*, *saqué*, *vamos a bucear*, and *haré*.",
          "Distinguish *ir + a + infinitive* (**immediate future**) from *stem + -é* (**simple future**).",
        ],
        explanation:
          "**Visito** = Present, **saqué** = Preterite, **vamos a bucear** (*ir + a + infinitive*) = Immediate future, and **haré** (irregular future stem + *-é*) = Simple future. Swapping the two future tenses is the most common exam-labelling error.",
      },
    ],
  },
];
